import { chromium } from 'playwright';
import fs from 'fs';
const names=fs.readdirSync('thumbs').filter(f=>/^[A-F]_/.test(f)&&f.endsWith('.png'));
const html=`<meta charset=utf-8><style>body{margin:0;padding:30px;background:#f4f1ec;display:grid;grid-template-columns:repeat(6,1fr);gap:18px;font-family:sans-serif}img{width:100%;border-radius:12px;display:block}figcaption{font-size:20px;text-align:center;margin-top:8px}figure{margin:0}</style>${names.map(n=>`<figure><img src="${n}"><figcaption>${n.replace('.png','').replace(/_/g,' ')}</figcaption></figure>`).join('')}`;
fs.writeFileSync('thumbs/_sheet.html',html);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1800,height:1250}});
await p.goto('file://'+process.cwd()+'/thumbs/_sheet.html');await p.waitForTimeout(500);
await p.screenshot({path:'thumbs/_sheet.png',fullPage:true});await b.close();
