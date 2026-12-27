from gtts import gTTS
import subprocess
L=["홍진경 두유 아시나요?",
"관리의 신 홍진경님이 매일 드신다는, 곡물도감 21곡 서리태 콩물두유예요.",
"한 팩씩이라 출근길 가방에 쏙.",
"국산 서리태에 국산 21가지 곡물까지 담았대요.",
"따라 보면 주르륵이 아니라, 이렇게 꾸덕해요.",
"무가당인데 고소함이 가득. 21곡은 진짜 맛있어요."]
for i,t in enumerate(L):
    gTTS(t,lang='ko').save(f"vo{i}_raw.mp3")
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"vo{i}_raw.mp3","-af","silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=1.22,loudnorm=I=-14:TP=-1.5","-ar","44100",f"vo{i}.wav"],check=True)
    d=subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f"vo{i}.wav"],capture_output=True,text=True).stdout.strip()
    print(i,d)
