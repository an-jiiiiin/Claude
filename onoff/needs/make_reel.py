#!/usr/bin/env python3
"""니즈 릴스 자동 편집: 컷 구성 → 1080x1920 30fps → 오버레이(3초 후킹 타이틀, 섹션 칩) → 60초.
사용: python3 make_reel.py <영상폴더> <오버레이폴더> <출력.mp4>"""
import subprocess, sys, os, json, tempfile
SRC, OVL, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
SCREEN = 'ScreenRecording_12-01-2026 19-02-44_1.mp4'
# (섹션, 파일, 시작, 길이, 속도배율(>1 빠르게, <1 느리게), 오디오 사용)
SEG = [
 ('hook', 'IMG_7625.MOV', 3.0, 2.2, 0.7333, True),
 ('c1', 'IMG_7583.MOV', 0, 5.2, 1, True), ('c1', 'IMG_7585.MOV', 0, 2.8, 1, True),
 ('c1', 'IMG_7606.MOV', 0, 6.8, 1, True), ('c1', 'IMG_7615.MOV', 0, 2.6, 1, True),
 ('c2', SCREEN, 6, 31.0, 3, False),
 ('c3', 'IMG_7631.MOV', 0, 5.7, 1, True), ('c3', 'IMG_7630.MOV', 0, 3.5, 1, True),
 ('c3', 'IMG_7628.MOV', 0, 6.5, 1, True), ('c3', 'IMG_7624.MOV', 0, 2.4, 0.5, False),
 ('c4', 'IMG_7625.MOV', 0, 3.0, 1, True),
 ('c5', 'IMG_7647.MOV', 0, 2.3, 1, True), ('c5', 'IMG_7650.MOV', 0, 3.5, 1, True),
]
TARGET = 60.0
tmp = tempfile.mkdtemp(prefix='reel_')
parts, times, t = [], {}, 0.0
for i, (sec, f, ss, dur, sp, aud) in enumerate(SEG):
    out = os.path.join(tmp, f'{i:02d}.mp4')
    vf = f"scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,setpts=PTS/{sp},fps=30,format=yuv420p"
    outdur = dur / sp
    cmd = ['ffmpeg', '-v', 'error', '-y', '-ss', str(ss), '-t', str(dur), '-i', os.path.join(SRC, f)]
    if aud and 0.5 <= sp <= 2:
        cmd += ['-filter_complex', f"[0:v]{vf}[v];[0:a]atempo={sp},aresample=44100,aformat=channel_layouts=stereo[a]", '-map', '[v]', '-map', '[a]']
    else:
        cmd += ['-f', 'lavfi', '-t', f'{outdur:.3f}', '-i', 'anullsrc=r=44100:cl=stereo', '-filter_complex', f"[0:v]{vf}[v]", '-map', '[v]', '-map', '1:a']
    cmd += ['-t', f'{outdur:.3f}', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-c:a', 'aac', '-ar', '44100', '-ac', '2', out]
    subprocess.run(cmd, check=True)
    parts.append(out)
    times.setdefault(sec, [t, t]); t += outdur; times[sec][1] = t
print('총 길이', round(t, 2), json.dumps({k: [round(a, 2), round(b, 2)] for k, (a, b) in times.items()}, ensure_ascii=False))
lst = os.path.join(tmp, 'list.txt')
open(lst, 'w').write(''.join(f"file '{p}'\n" for p in parts))
base = os.path.join(tmp, 'base.mp4')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', base], check=True)
# 오버레이: 후킹 타이틀(0~3s, 끝 0.4s 페이드) + 섹션 칩
inputs = ['-i', base, '-loop', '1', '-i', os.path.join(OVL, 'overlay_hook.png')]
chips = [('c1', 1), ('c2', 2), ('c3', 3), ('c4', 4), ('c5', 5)]
for _, n in chips:
    inputs += ['-loop', '1', '-i', os.path.join(OVL, f'overlay_chip{n}.png')]
hk_end = times['hook'][1]
fc = f"[1:v]format=rgba,fade=t=out:st={hk_end-0.4:.2f}:d=0.4:alpha=1[hk];[0:v][hk]overlay=0:0:enable='lte(t,{hk_end:.2f})'[v0]"
prev = 'v0'
for k, (sec, n) in enumerate(chips):
    a, b = times[sec]
    fc += f";[{prev}][{k+2}:v]overlay=0:0:enable='between(t,{a:.2f},{b:.2f})'[v{k+1}]"
    prev = f'v{k+1}'
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + inputs + ['-filter_complex', fc, '-map', f'[{prev}]', '-map', '0:a',
    '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-t', str(TARGET), '-c:v', 'libx264', '-preset', 'medium', '-crf', '21',
    '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', OUT], check=True)
print('완료', OUT)
