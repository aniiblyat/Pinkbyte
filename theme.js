(function boot(){
 if(document.querySelector('pinkbyte-ui'))return;
 const S=window.Spicetify,P=S?.Player;
 if(!document.body||!P?.getProgress||!P?.togglePlay)return setTimeout(boot,500);
 const host=document.createElement('pinkbyte-ui'),root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>:host{position:fixed;inset:0;pointer-events:none;z-index:1001;color:#573e50;font:16px var(--pb-face)}
*{box-sizing:border-box}button,select,input{font:inherit;color:inherit;cursor:pointer;accent-color:#c24b80}button{padding:0;border:0;background:none}button:hover{color:#bc3476;filter:brightness(.96)}button:active{translate:0 1px}button:focus-visible{outline:2px solid #c45594}button:disabled,input:disabled{opacity:.5;cursor:default}
[hidden]{display:none!important}
#dock{position:absolute;pointer-events:auto;display:grid;place-items:center}
#player{width:100%;height:100%;position:absolute;padding:5px 9px 5px 6px;display:flex;align-items:center;gap:9px;border-radius:100px;background:linear-gradient(#dddce0,#fafafa 18%,#e6e6e8 48%,#c7c6c9 70%,#aaa9ac);border:1px solid #aaa7ae;box-shadow:inset 0 2px 3px white,inset 0 -3px 5px #87858b77,0 4px 8px #7a486739}
.wheel{height:100%;aspect-ratio:1;border-radius:50%;background:linear-gradient(135deg,#fff,#e6e5e8);box-shadow:0 -2px 2px #999,0 2px 2px #fff9,inset 2px 3px 9px #aaa5;display:grid;grid-template-columns:28% 44% 28%;grid-template-rows:28% 44% 28%;color:#746d79}
.wheel button{font:bold 14px Arial}.wheel .skip{font-size:9px;letter-spacing:-2px}#play{border-radius:50%;box-shadow:0 -1px 2px #aaa,0 2px 2px white;background:linear-gradient(#f7f7f8,#dad9dd)}
.lcd{flex:1;min-width:0;height:100%;border-radius:100px;box-shadow:inset 0 2px 6px #a7859b,inset 0 -4px 9px #ffd3ea,0 1px white;background:linear-gradient(#ffe4f3,#fff6fc 42%,#fff1f8 49%,#ffdeef);display:grid;align-content:center;justify-items:center;gap:3px;color:#704761}
#track{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:78%;font-size:15px}#time{font-size:12px}#seek{width:76%;appearance:none;height:5px;border-radius:8px;margin:2px}#seek::-webkit-slider-thumb{appearance:none;background:white;border:1px solid #ce92b4;width:11px;height:11px;border-radius:50%}
#pet{position:absolute;width:56px;bottom:calc(100% - 3px);right:11%;pointer-events:none;filter:drop-shadow(0 3px 2px #82466c33)}
#pet img{display:block;width:100%;clip-path:none;transform-origin:50% 85%}
#pet.follow{position:fixed;bottom:auto;right:auto;width:58px;transition:left .21s ease-out,top .21s ease-out}
@media(prefers-reduced-motion:no-preference){#pet.dance img{animation:hop 1.5s infinite} @keyframes hop{0%,50%,100%{transform:none}12%,62%{transform:scale(1.035,.96)}27%{transform:translateY(-6px) rotate(-3deg)}40%,90%{transform:scale(1.025,.975)}77%{transform:translateY(-6px) rotate(3deg)}}}
#bubble{position:absolute;bottom:calc(100% + 76px);width:min(380px,90vw);text-align:center;padding:23px 30px 17px;font-size:17px;line-height:1.3;pointer-events:none;filter:drop-shadow(0 4px 0 #a889a640)}
svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
#artist{position:absolute;top:-9px;left:14%;background:linear-gradient(white,#ffe2ef);border:2px solid #f1abc9;box-shadow:inset 0 -3px #ffd0e4;border-radius:28px;padding:2px 18px;color:#7b3f69;max-width:75%}
#bubble div,#artist{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#bubble #active{font-weight:bold;color:#bb346e;white-space:normal;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}
#gear,#panel{position:absolute;pointer-events:auto;right:16px;border:1px solid #c998b2;background:linear-gradient(white,#ffe0ef);box-shadow:0 4px 10px #94567829,inset 0 1px white;border-radius:12px}
#gear{padding:3px 12px;font-size:15px}
#panel{width:min(330px,96vw);background:#fff9fc;overflow:auto;padding:0 15px 12px;font:14px "Segoe UI",sans-serif}
header{background:linear-gradient(white,#ffd0e7,#ffe3f1);margin:0 -15px 8px;padding:9px 16px;font:18px var(--pb-face);border-bottom:1px solid #e4bbcf}
#close{float:right}label{display:flex;align-items:center;justify-content:space-between;gap:5px;min-height:33px}select,#panel button:not(#close){background:white;border:1px solid #dfb1ca;border-radius:6px;padding:4px 9px}small{display:block;color:#835f73;margin:6px 0 10px}input[type=checkbox]{width:17px;height:17px}
#stage{position:fixed;pointer-events:none;overflow:hidden;container-type:size;isolation:isolate}
#bubble,#past{position:absolute;left:50%;top:50%;bottom:auto;transform:translate(-50%,-50%);width:min(63cqw,890px);text-align:center;padding:1.25em 2em 1em;font-size:clamp(24px,min(3.1cqw,6cqh),48px);line-height:1.24;filter:drop-shadow(0 5px 0 #af749541);overflow-wrap:anywhere}
#bubble #active,#past span{white-space:normal;display:block;overflow:visible;color:#ae3469;font-weight:600}
#artist{font-size:.62em;top:-.55em;padding:.18em 1.15em}
#past{opacity:.56;transform:translate(-50%,calc(-100% - var(--lift,100px))) scale(.85);transform-origin:bottom center}
#past span{color:#79536b}
.dancer{position:absolute;top:50%;width:min(20cqw,255px,40cqh);aspect-ratio:1;transform:translateY(-50%);filter:drop-shadow(0 5px 3px #91476626)}
#left{left:0}#right{right:0}
.dancer img{width:100%;height:100%;object-fit:contain;transform-origin:50% 84%}
.dancer img.default{clip-path:none}
#left img.default{scale:-1 1}
@media(prefers-reduced-motion:no-preference){
#stage.live #left img.default{animation:sway 1.35s ease-in-out infinite}
#stage.live #right img.default{animation:skip 1.35s ease-in-out infinite}
@keyframes sway{0%,100%{transform:rotate(-9deg)}25%,75%{transform:translateY(3%) scale(1.03,.96)}50%{transform:rotate(9deg)}}
@keyframes skip{0%,50%,100%{transform:scale(1.03,.96)}22%{transform:translateY(-11%) rotate(6deg)}74%{transform:translateY(-7%) rotate(-6deg)}}
}
@container (width < 640px){#bubble,#past{width:94cqw;font-size:clamp(17px,4.5cqw,26px)}.dancer{top:81%;width:min(23cqw,26cqh)}}
@container (height < 380px){#past,.dancer{display:none}#bubble{width:94cqw}}
#picks{display:flex;gap:5px;flex-wrap:wrap;margin:6px 0}
#pet img.thinking{clip-path:none;transform:none}
#moods{margin:8px 0;padding:8px 10px;background:linear-gradient(#ffecf5,#fff);border:1px solid #e8bfd2;border-radius:10px}
#pair{display:flex;align-items:center;justify-content:space-between;gap:5px;margin:6px 0;text-align:center}
#pair img{width:54px;height:54px;object-fit:contain;border-radius:10px}
#pair>div{flex:1;min-width:0}#match{font:16px var(--pb-face);color:#993663}
#songLabel{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:3px 0}
#actions{display:flex;flex-wrap:wrap;gap:5px;justify-content:center}
#panel #actions button{font-size:13px;padding:4px 7px}
.dancer img:not(.default){width:84%;height:84%;margin:8%;border-radius:22%;object-fit:contain}
@media (prefers-reduced-motion:reduce){#pet img{animation:none}}

.dancer canvas{width:84%;height:84%;margin:8%;object-fit:contain}
#pair canvas{width:54px;height:54px;object-fit:contain}
#pet img{max-height:62px;object-fit:contain}
#pet img[src*="tenor.com/"],#pet img{image-rendering:auto}
</style>
 <div id="dock" hidden><div id="player">
 <div class="wheel"><i></i><button id="up" title="Volume up">+</button><i></i><button class="skip" id="prev" title="Previous track">◀◀</button><button id="play" title="Play">▶</button><button class="skip" id="next" title="Next track">▶▶</button><i></i><button id="down" title="Volume down">−</button></div>
 <div class="lcd"><b id="track"></b><input id="seek" type="range" min="0" step="1000" aria-label="Seek"><span id="time"></span></div></div>
 <div id="pet"><img alt=""></div>
 </div>
 <div id="stage" hidden><div id="past" hidden><span id="previous" dir="auto"></span></div>
 <div id="bubble" hidden><svg class=cloud viewBox="0 0 450 165" preserveAspectRatio=none><path d="M30 90C-6 60 34 12 121 8Q310 -3 384 19Q455 40 423 84Q469 139 372 154Q218 166 78 155Q-9 141 30 90Z" fill="white" stroke="#e4dfe7" stroke-width="6"/></svg><b id="artist" dir="auto"></b><div id="active" dir="auto"></div></div>
 <div class="dancer" id="left"><img alt=""></div><div class="dancer" id="right"><img alt=""></div></div>
 <button id="gear" aria-expanded="false">♡ Pinkbyte</button>
 <section id="panel" hidden><header>Pinkbyte.exe <button id="close" title="Close">×</button></header>
 <label>Character set<select id="pack"><option value="Chiikawa">Chiikawa</option><option value="Pixel">Sanrio / Pixel Art</option></select></label>
 <label>Companion<select id="buddy"><option>Perched</option><option>Following</option><option>Hidden</option></select></label>
 <label>Wallpaper<select id="paper"><option>Polka dots</option><option>Blush</option><option>Lavender</option><option>Custom</option></select></label>
 <input id="file" type="file" accept="image/png,image/jpeg,image/webp" hidden>
 <button id="choose">Choose picture…</button> <button id="forget">Remove picture</button>
 <div id="moods"><label>Music mood<select id="mood"></select></label>
 <div id="pair"><img id="leftThumb" alt=""><div><b id="match"></b><small id="songLabel"></small></div><img id="rightThumb" alt=""></div>
 <div id="actions"><button id="reroll">Shuffle</button><button id="lockPair">Lock pair</button><button id="saveMood">Save for song</button><button id="clearMood">Forget mood</button></div>
 <small>Auto checks genre first, then song details and artist hints. Mix is the fallback.</small></div><div id="options"></div><div id="picks"><button id="leftPick">Left GIF</button><button id="rightPick">Right GIF</button><button id="originals">Clear uploads</button></div><input hidden type="file" id="leftFile" accept="image/gif,image/png,image/webp"><input hidden type="file" id="rightFile" accept="image/gif,image/png,image/webp"><label>Effect volume<input id="level" type="range" min="0" max="100"></label>
 <small id="info">Open Lyrics for synced messages. GIFs up to 1.5 MB per side. Reduced motion hides dancers.</small>
 <small>Optional · Send a random installation ID once to Lulu’s site. Only its hash is saved for counting. No account or listening data.</small><button id="countMe">Count my installation</button><button id="reset">Reset preferences</button></section>`;
 document.body.append(host);
 const $=id=>root.getElementById(id),key='pinkbyte.v1',defaults={pack:'Chiikawa',mood:'Auto',thinking:true,buddy:'Perched',paper:'Polka dots',pixel:true,bounce:true,dancers:true,bubbleOn:true,custom:true,tones:false,clicks:false,level:25};
 const countKey='pinkbyte.activation.v1',countButton=$('countMe');
 if(localStorage.getItem(countKey+'.sent'))countButton.hidden=true;
 countButton.onclick=async()=>{
  countButton.disabled=true;
  try{
   const id=localStorage.getItem(countKey)||crypto.randomUUID();
   localStorage.setItem(countKey,id);
   const r=await fetch('https://luuuwuly.luushelf.workers.dev/theme-count',{method:'POST',body:'pinkbyte:'+id,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
   if(r.status!==204)throw Error();
   localStorage.setItem(countKey+'.sent','1');countButton.textContent='Counted · thank you!';
  }catch{countButton.disabled=false;countButton.textContent='Could not send · retry'}
 };

 let cfg={...defaults},hiddenControl,playing,audio,drag=false,wall='',lastX=80,lastY=80;
 try{Object.assign(cfg,JSON.parse(localStorage.getItem(key)));wall=localStorage.getItem(key+'.wall')||''}catch{}
 if(cfg.pack!=='Pixel')cfg.pack='Chiikawa';
 const flags={thinking:'Thinking when paused',custom:'Silver mini player',pixel:'Pixel font',bounce:'Bounce during playback',bubbleOn:'Lyric messages',dancers:'Dancing companions',tones:'Play and pause chimes',clicks:'Button clicks'};
 for(const [id,name] of Object.entries(flags))$('options').insertAdjacentHTML('beforeend','<label>'+name+'<input type="checkbox" id="'+id+'"></label>');
 if(!localStorage.getItem(key)?.includes('"mood"')&&(localStorage.getItem(key+'.left')||localStorage.getItem(key+'.right')))cfg.mood='Custom';
 const html=document.documentElement;
 function prefs(){ dancers();
 for(const id in defaults){if(id in flags)$(id).checked=cfg[id];else $(id).value=cfg[id]}
 html.toggleAttribute('data-pb-plain',!cfg.pixel);
 html.style.setProperty('--pb-face',cfg.pixel?'Pinkbyte,"Segoe UI",sans-serif':'"Segoe UI",sans-serif');
 const paper={Blush:'linear-gradient(#fff8fb,#ffdae9)',Lavender:'linear-gradient(#fdf8ff,#ded4fc)',Custom:wall.startsWith('data:image/')?'url("'+wall+'") center/cover no-repeat fixed':''};
 html.style.setProperty('--pb-paper',paper[cfg.paper]||'');
 try{localStorage.setItem(key,JSON.stringify(cfg))}catch{$('info').textContent='Preferences could not be saved.'}
 tick()
 }
 for(const id in defaults)$(id).onchange=()=>{if(id==='paper'&&$('paper').value==='Custom'&&!wall){$('paper').value=cfg.paper;$('file').click();return}cfg[id]=id in flags?$(id).checked:$(id).value;prefs();if(cfg[id]===true&&['tones','clicks'].includes(id))tone(id==='clicks'?'click':'play')};
 $('choose').onclick=()=>$('file').click();
 $('file').onchange=async()=>{
 const f=$('file').files[0];if(!f)return;
 try{const bitmap=await createImageBitmap(f),c=document.createElement('canvas'),scale=Math.min(1,1920/Math.max(bitmap.width,bitmap.height));c.width=bitmap.width*scale;c.height=bitmap.height*scale;c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);bitmap.close();
 const data=c.toDataURL('image/jpeg',.8);localStorage.setItem(key+'.wall',data);wall=data;cfg.paper='Custom';prefs()}catch{$('info').textContent='Could not save this picture. Try a smaller JPG.'}$('file').value=''
 };
 $('forget').onclick=()=>{localStorage.removeItem(key+'.wall');wall='';cfg.paper=defaults.paper;prefs()};
 $('reset').onclick=()=>{memory={};localStorage.removeItem(key+'.moods');cfg={...defaults};$("originals").click();$('forget').click()};
 function panel(open){$('panel').hidden=!open;$('gear').setAttribute('aria-expanded',String(open));dancers()}
 $('gear').onclick=()=>panel($('panel').hidden);$('close').onclick=()=>panel(false);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')panel(false)});
 document.addEventListener('pointerdown',e=>{if(e.target!==host)panel(false)},true);
 function tone(type){
 if(!+cfg.level)return;
 try{audio??=new AudioContext();audio.resume().catch(()=>{});
 const click=type==='click',notes=click?[1300]:type==='play'?[659,988]:[784,523];
 notes.forEach((freq,i)=>{const t=audio.currentTime+i*.065,o=audio.createOscillator(),v=audio.createGain();o.type='triangle';o.frequency.value=freq;v.gain.setValueAtTime(.00001,t);v.gain.exponentialRampToValueAtTime(.0012*cfg.level,t+.004);v.gain.exponentialRampToValueAtTime(.00001,t+(click?.04:.18));o.connect(v).connect(audio.destination);o.start(t);o.stop(t+.2)})}catch{}
 }
 document.addEventListener('click',e=>{if(!e.isTrusted)return;const b=e.composedPath().find(el=>el.matches?.('button,a,[role="button"]'));if(b&&cfg.clicks&&!(cfg.tones&&b.matches('#play,[data-testid="control-button-playpause"]')))tone('click')},true);
 function restore(){if(hiddenControl){hiddenControl.removeAttribute('data-pb-replaced');hiddenControl.inert=false;hiddenControl=null}$('dock').hidden=true}
 function fallback(){restore();cfg.custom=false;$('info').textContent='Player unavailable. Spotify controls restored.'}
 for(const [id,fn] of Object.entries({play:()=>P.togglePlay(),prev:()=>P.back(),next:()=>P.next(),up:()=>P.setVolume(Math.min(1,P.getVolume()+.05)),down:()=>P.setVolume(Math.max(0,P.getVolume()-.05))})){
 $(id).onclick=async()=>{try{await fn();tick()}catch{fallback()}}
 }
 $('track').onclick=e=>{if(e.shiftKey){cfg.custom=false;prefs()}};
 $('seek').oninput=()=>{drag=true};$('seek').onpointercancel=()=>drag=false;
 $('seek').onchange=async()=>{try{await P.seek(+$('seek').value)}catch{fallback()}finally{drag=false}};
 function follow(){if(cfg.buddy==='Following'){const s=$('pet').style;s.left=Math.min(innerWidth-60,lastX+14)+'px';s.top=Math.max(0,lastY-62)+'px'}}
 document.addEventListener('pointermove',e=>{lastX=e.clientX;lastY=e.clientY;follow()},{passive:true});
 const fmt=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');
 function put(id,v){if($(id).textContent!==v)$(id).textContent=v}
 const stage=$('stage'),bubble=$('bubble'),past=$('past');
 past.prepend(bubble.querySelector('svg').cloneNode(true));
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const library={
 "1": "https://media.tenor.com/VNW5nJcvkhcAAAAM/usagi-chiikawa.gif",
 "2": "https://media.tenor.com/b_o-d2Ci3EgAAAAm/dance.webp",
 "3": "https://media.tenor.com/1rGcK4C_QfcAAAAM/%EC%B9%98%EC%9D%B4%EC%B9%B4%EC%99%80-%EC%9A%B8%EB%B3%B4-%EC%B9%98%EC%9D%B4%EC%B9%B4%EC%99%80-%EC%9A%B8%EB%A8%B9.gif",
 "4": "https://media.tenor.com/hNq3a-QLgW0AAAAM/chiikawa-meow14.gif",
 "5": "https://media.tenor.com/ikVET2URXmAAAAAM/hachiware-chiikawa.gif",
 "6": "https://media.tenor.com/7ua6MYMaxSAAAAAm/somsom1012.webp",
 "7": "https://media.tenor.com/UqzewtVGih4AAAAm/hachi-ware-w%C3%A4re-usagi.webp",
 "8": "https://media.tenor.com/XCCmibOyaCwAAAAM/chiikawa-sweating.gif",
 "10": "https://media.tenor.com/bVqbY_vrCpsAAAAM/playing-games-computer.gif",
 "11": "https://media.tenor.com/biy9btxtkxcAAAAM/hachiware-chiikawa.gif",
 "13": "https://media.tenor.com/QKMaR6gJXjsAAAAM/chiikawa-chiikawa-dance.gif",
 "14": "https://media.tenor.com/_2GRnq3yXjcAAAAm/chiikawa.webp",
 "15": "https://media.tenor.com/5r48hJwOQscAAAAm/clapping-clap.webp",
 "16": "https://media.tenor.com/UQL7DcXBrtwAAAAm/chiikawa-thinking.webp",
 "17": "https://media.tenor.com/IRRYNi2jsG4AAAAm/chiikawa.webp",
 "18": "https://media.tenor.com/kuffjdmiJ-8AAAAm/usagi-chiikawa.webp",
 "19": "https://media.tenor.com/GuVKY-g7Q4sAAAAm/chiikawa-love-gif.webp",
 "22": "https://media.tenor.com/0PElcJS_y64AAAAm/%EC%B9%98%EC%9D%B4%EC%B9%B4%EC%99%80-chiikawa.webp",
 "23": "https://media.tenor.com/UppD_ZvPaNkAAAAm/hachiware-bouncing-hachiware-jumping.webp",
 "24": "https://media.tenor.com/yvxCd--KbMoAAAAM/funny-silly.gif",
 "27": "https://media.tenor.com/-IftKx6q-BQAAAAm/chiikawa.webp",
 "28": "https://media.tenor.com/imxSp2fzkKoAAAAM/scarseven.gif",
 "29": "https://media.tenor.com/482t4b9sM1YAAAAm/usagi-chiikawa.webp",
 "32": "https://media.tenor.com/jsil1krqM8IAAAAM/chiikawa-crying.gif",
 "33": "https://media.tenor.com/d6QdTdFYlfwAAAAm/chiikawa-scuba.webp",
 "35": "https://media.tenor.com/8WwpH5qh8S4AAAAm/kuromi-cute-kuromi.webp",
 "36": "https://media.tenor.com/U3Oamif-kFEAAAAm/chococat-sanrio.webp",
 "37": "https://media.tenor.com/Y-8w8YET5rsAAAAm/cinnamoroll-wink.webp",
 "38": "https://media.tenor.com/6j-zytsOcQ8AAAAm/mocha-sanrio.webp",
 "39": "https://media.tenor.com/QGZFAYaf-rwAAAAm/nekomimiyu-mii.webp",
 "40": "https://media.tenor.com/-K7XeThvnWwAAAAm/charmmy-kitty-sanrio.webp",
 "41": "https://media.tenor.com/pzGGY-FTGi0AAAAm/nekomimiyu-mii.webp",
 "42": "https://media.tenor.com/nXKvN6Li40wAAAAm/nekomimiyu-mii.webp",
 "43": "https://media.tenor.com/msLXH6K7V0MAAAAm/nekomimiyu-mii.webp",
 "44": "https://media.tenor.com/4VrvN1Af_U0AAAAM/nekomimiyu-mii.gif",
 "45": "https://media.tenor.com/mVoN2FFW1awAAAAM/nekomimiyu-mii.gif"
};
const cutoutIDs=new Set([1,3,4,5,8,9,10,11,12,13,20,21,24,25,26,28,30,31,32,44,45]);
function transparentFrame(frame,id){
 const w=frame.displayWidth,h=frame.displayHeight,N=w*h;
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(frame,0,0);
 const pic=ctx.getImageData(0,0,w,h),d=pic.data,mask=new Uint8Array(N),q=new Int32Array(N);
 if(id===44||id===45||id===13||id===26){
 let tail=0;
 function clear(i){
 const k=i*4;
 if(mask[i]||Math.abs(d[k]-d[0])+Math.abs(d[k+1]-d[1])+Math.abs(d[k+2]-d[2])> (id===26?18:10))return;
 mask[i]=1;d[k+3]=0;q[tail++]=i
 }
 for(let x=0;x<w;x++){clear(x);clear(N-w+x)}
 for(let y=0;y<N;y+=w){clear(y);clear(y+w-1)}
 for(let j=0;j<tail;j++){const i=q[j];if(i%w)clear(i-1);if(i%w<w-1)clear(i+1);if(i>=w)clear(i-w);if(i<N-w)clear(i+w)}
 }else if(id===12||id===30){
 for(let i=0;i<N;i++){
 const x=i%w/w,y=Math.floor(i/w)/h;
 const radius=id===12?Math.hypot((x-.5)/.424,(y-.549)/.484):Math.hypot((x-.49)/.438,(y-.535)/.484);
 d[4*i+3]=Math.max(0,Math.min(255,(1-radius)*7000))
 }
 }else{
 const threshold=({1:148,4:125,10:125,12:101,24:159,30:158,21:119,28:168,31:152})[id]||135;
 for(let i=0;i<N;i++){
 const k=i*4;
 mask[i]=d[k+3]>120&&(d[k]*.35+d[k+1]*.45+d[k+2]*.2)<threshold?1:0;
 }
 for(let i=0;i<N;i++){const x=i%w/w,y=i/w/h;if((id===12 && (x<.094||x>.91||y<.063))||(id===24&&y<.14)||(id===31&&y<.17)||(id===30&&y<.045)||(id===21&&(y<.25||x<.26||x>.74)))mask[i]=0} const r=({1:2,10:4,12:4,24:4,28:3,30:4,31:3})[id]||2;
function spread(src,rev){
 const dst=new Uint8Array(N);
 for(let p=0;p<N;p++)dst[p]=rev?+(src[p]&&src[p-1]&&src[p+1]&&src[p-w]&&src[p+w]||0):+(src[p]||src[p-1]||src[p+1]||src[p-w]||src[p+w]||0);
 return dst;
}
for(let j=0;j<r;j++)mask.set(spread(mask,false));

let tail=0;
 function seed(i){if(!mask[i]){mask[i]=2;q[tail++]=i}}
 for(let x=0;x<w;x++){seed(x);seed(N-w+x)}
 for(let y=0;y<N;y+=w){seed(y);seed(y+w-1)}
 for(let j=0;j<tail;j++){let i=q[j];if(i%w)seed(i-1);if(i%w<w-1)seed(i+1);if(i>=w)seed(i-w);if(i<N-w)seed(i+w)}
 // Keep the connected silhouette surrounding the largest enclosed region.
 let best=0,keep=[],start=0;
 for(let i=0;i<N;i++){
 if(mask[i]>1)continue;
 tail=1;q[0]=i;mask[i]=3;let score=0;
 for(let j=0;j<tail;j++){
 let p=q[j],x=p%w,y=Math.floor(p/w);
 score+=Math.max(.05,1-1.7*((x/w-.5)**2+(y/h-.5)**2));
 for(const z of [p-1,p+1,p-w,p+w])if(mask[z]<2&&Math.abs(z%w-x)<2){q[tail++]=z;mask[z]=3}
 }
 if(score>best){best=score;keep=q.slice(0,tail)}
 }
 const a=new Uint8Array(N);
 for(const i of keep)a[i]=1;
 for(let j=0;j<r;j++)a.set(spread(a,true));
 for(let i=0;i<N;i++)a[i]*=255;
 for(let p=w+1;p<N-w-1;p++)if(!a[p]&&(a[p-1]===255||a[p+1]===255||a[p-w]===255||a[p+w]===255)){
 const k=p*4;a[p]=Math.min(210,Math.max(0,(222-d[k+1])*1.6))}
 for(let i=0;i<N;i++)d[i*4+3]=Math.min(d[i*4+3],a[i]);
 }
 let count=0;for(let i=3;i<d.length;i+=4)if(d[i]>100)count++;
 c.coverage=count/N;
 ctx.putImageData(pic,0,0);
 return c
}
async function readAnimation(id,url){
 const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer'});
 if(!response.ok)throw Error('unavailable');
 const data=new Uint8Array(await response.arrayBuffer());
 const decoder=new ImageDecoder({data,type:data[0]===71?'image/gif':'image/webp'});
 try{
 await decoder.tracks.ready;
 const frames=[];let total=0;
 for(let i=0;i<decoder.tracks.selectedTrack.frameCount;i++){
 const {image}=await decoder.decode({frameIndex:i});
 try{
 total+=Math.max(20,(image.duration||100000)/1000);
 const canvas=transparentFrame(image,id);
 frames.push({canvas,end:total});
 }finally{image.close()}
 if(i%6===5)await new Promise(resolve=>setTimeout(resolve,0))
 }
 const coverage=frames.map(f=>f.canvas.coverage).sort((a,b)=>a-b);
 const median=coverage[Math.floor(coverage.length/2)];
 for(const [i,f] of frames.entries())if(f.canvas.coverage<median*.57){
 const nearest=frames.slice(i+1).find(a=>a.canvas.coverage>=median*.7)||frames[i-1];
 if(nearest)f.canvas=nearest.canvas
 }
 return {frames,total}
 }finally{decoder.close()}
}

 const sets={
   Chiikawa:{
    Happy:[1,2,5,6,11,14,15,17,18,23,29],
    Pop:[1,2,5,8,14,15,19,23,28,33],
    'K-pop':[2,4,5,6,15,18,19,23,33],
    Dance:[1,2,4,5,13,15,18,23,24,28,33],
    'Hip-hop':[1,2,10,13,15,18,22,24,29],
    'R&B':[6,7,8,14,16,19,22,28],
    Romantic:[4,6,8,14,17,19,22,24],
    Chill:[6,7,8,11,14,16,17,22,29],
    Sad:[3,16,17,22,27,32],
    Emo:[3,10,16,22,27,32],
    Rock:[1,2,10,13,15,18,23,24],
    Dark:[3,10,16,22,27,32],
    Chaotic:[1,2,4,10,13,18,23,24,27,29]
   },
   Pixel:{
    Happy:[37,38,39,41,42,43,44],Pop:[35,37,38,39,40,43,44],
    'K-pop':[35,37,39,40,43,44],Dance:[35,36,37,38,39,43],
    'Hip-hop':[35,36,38,40,43],'R&B':[35,37,40,41,42,45],
    Romantic:[37,39,40,41,42,44,45],Chill:[36,37,38,40,42,44,45],
    Sad:[35,36,40,42,44,45],Emo:[35,36,40,43,45],
    Rock:[35,36,38,39,43],Dark:[35,36,40,43],Chaotic:[35,36,37,38,39,43]
   }
 };
 for(const group of Object.values(sets))group.Mix=[...new Set(Object.values(group).flat())];
 const pools=sets.Chiikawa;
 const cache=new Map(),motions=new Map();
 function stopClip(node){
  const clip=motions.get(node);
  if(clip){clearTimeout(clip.timer);clip.canvas.remove();motions.delete(node)}
  node.style.display='';
 }
 function showClip(node,id,src,fallback){
  stopClip(node);
  node.dataset.asset=id||'custom';
  node.referrerPolicy='no-referrer';
  node.onerror=()=>{node.onerror=null;node.src=fallback};
  if(!cutoutIDs.has(id)){node.src=src;return}
  node.src=fallback;
  if(!window.ImageDecoder)return;
  if(!cache.has(id)){
   if(cache.size>=4)cache.delete(cache.keys().next().value);
   cache.set(id,readAnimation(id,src))
  }
  const ticket=node.dataset.rev;
  cache.get(id).then(({frames})=>{
   if(node.dataset.rev!==ticket||!node.hasAttribute('src')||!host.isConnected)return;
   stopClip(node);
   const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
   canvas.width=frames[0].canvas.width;canvas.height=frames[0].canvas.height;
   node.after(canvas);node.style.display='none';
   const clip={canvas,timer:0};motions.set(node,clip);let i=0;
   function step(){
    if(!host.isConnected||!canvas.isConnected){stopClip(node);return}
    ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(frames[i].canvas,0,0);
    const delay=frames[i].end-(frames[i-1]?.end||0);i=(i+1)%frames.length;
    clip.timer=setTimeout(step,delay)
   }
   step()
  }).catch(()=>cache.delete(id))
 }
 const genreHints=[
 ['K-pop',/\b(k[ -]?pop|korean pop|k[ -]?idol)\b|케이팝/i],
 ['Emo',/\b(emo(?:core)?|pop[ -]?punk|post[ -]?hardcore|scene|screamo)\b/i],
 ['Dark',/\b(goth\w*|dark(?:wave|[ -](?:pop|trap|ambient|wave|electro))|black metal|death\w* metal|horror\w*|witch house|industrial|vampire\w*|nightmare\w*)\b|رعب/i],
 ['Hip-hop',/\b(hip[ -]?hop|rap|trap|drill|grime|freestyle|boom bap)\b|راب/i],
 ['R&B',/\b(r\s*(?:&|and|n)\s*b|neo[ -]?soul|soul|rhythm and blues)\b/i],
 ['Rock',/\b(rock|metal\w*|punk|hardcore|grunge|metalcore|thrash|nu metal|alternative rock|alt rock)\b|روك/i],
 ['Dance',/\b(dance[ -]?pop|electronic|electro|electropop|dubstep|drum and bass|dnb|afrobeat\w*|reggaeton|eurodance)\b/i],
 ['Pop',/\b(pop|bubblegum|y2k|synthpop|j[ -]?pop|diva|girly|brat|glam|sassy|slay|it girl|princess|baddie)\b|بوب/i]
 ];
 const artistHints=[
 ['K-pop',/^(blackpink|jennie|lisa|rosé|jisoo|twice|bts|aespa|newjeans|le sserafim|ive|itzy|stray kids|illit|red velvet|enhypen|bigbang|2ne1|girls' generation|katseye)$/i],
 ['Emo',/^(tokio hotel|my chemical romance|paramore|pierce the veil|fall out boy|panic! at the disco|sleeping with sirens|evanescence)$/i],
 ['Rock',/^(linkin park|nirvana|deftones|metallica|green day|the police|arctic monkeys|muse|queen)$/i],
 ['Dark',/^(crystal castles|pastel ghost|sidewalks and skeletons|she wants revenge|the sisters of mercy)$/i],
 ['Pop',/^(ariana grande|sabrina carpenter|britney spears|lady gaga|taylor swift|charli xcx|chappell roan|madison beer|dua lipa|katy perry|olivia rodrigo|nancy ajram|haifa wehbe)$/i],
 ['R&B',/^(sza|the weeknd|rihanna|frank ocean|brent faiyaz|summer walker|aaliyah|beyoncé|usher)$/i],
 ['Hip-hop',/^(nicki minaj|doja cat|kendrick lamar|cardi b|megan thee stallion|drake|travis scott|eminem)$/i],
 ['Dance',/^(avicii|calvin harris|david guetta|skrillex|martin garrix|zedd|marshmello)$/i],
 ['Chill',/^(lana del rey|cigarettes after sex|laufey|men i trust|beabadoobee)$/i]
 ];
 const clues=[
 ['Sad',/\b(sad|tears?|cry\w*|lonely|loss|miss you|heartbr\w*|broken|breakup|grief|goodbye|depress\w*|hurt|pain|melanchol\w*|sorry|alone|lost|without you|emo|regret|bleed\w*)\b|حزين|دموع|فراق|وجع|بكاء|غياب|悲しい|슬픈/i],
 ['Dance',/\b(danc\w*|edm|club|rave|party|remix|techno|trance|house|disco|funk|dj|dancehall|sped up|eurobeat|beat|groove|hyperpop)\b|رقص|حفلة|ريمكس|댄스/i],
 ['Chill',/\b(chill\w*|lo[ -]?fi|sleep\w*|calm|slow\w*|midnight|night|dream\w*|rain\w*|ambient|acoustic|piano|jazz|lullaby|relax\w*|study|sunset|moon\w*|soft)\b|هدوء|نوم|مطر|ليلي|هادي/i],
 ['Romantic',/\b(love\w*|romanc\w*|kiss\w*|crush|darling|sweetheart|wedding|valentine|heart|amor|amour|baby|forever)\b|حب|حبيب|عشق|غرام|بحبك|사랑|恋/i],
 ['Chaotic',/\b(rock|metal\w*|punk|rage|chaos|scream\w*|angry|hardcore|phonk|trap|industrial|grunge|metalcore|thrash)\b|غضب/i],
 ['Happy',/\b(happy|happiness|smil\w*|summer|sun\w*|joy\w*|pop|cheer\w*|bright|fun|cute|sweet|upbeat|good day|good time|celebrat\w*)\b|فرح|سعيد|ضحك|بهجة/i]
 ];
 const modes=['Auto',...Object.keys(pools),'Custom'];
 for(const m of modes)$('mood').add(new Option(m,m));
 let memory={};try{memory=JSON.parse(localStorage.getItem(key+'.moods')||'{}')||{}}catch{}
 let trackID='',chosen=[],pool='',reason='',detected='',held=false,revision=0,painted='',trackName='';
 $('pack').addEventListener('change',()=>{
 held=false;cfg.pack=$('pack').value;if(cfg.mood==='Custom')cfg.mood='Auto';
 trackMood(P.data?.item,true);prefs()
 });
 function shufflePair(){
 const group=sets[cfg.pack],ids=group[pool]||group.Mix;
 const fresh=ids.filter(id=>!chosen.includes(id));
 const take=()=>fresh.splice(Math.floor(Math.random()*fresh.length),1)[0];
 chosen=[take(),take()];revision++;
 }
 function detect(item,title){
 const meta=item?.metadata||{},ctx=P.data?.context?.metadata||{};
 const genre=[item?.genre,item?.genres,item?.album?.genres,item?.artists?.[0]?.genres,meta.genre,meta.genres,meta.artist_genre,ctx.genre].filter(Boolean).join(' ');
 const artist=(item?.artists?.[0]?.name||meta.artist_name||document.querySelector('.main-nowPlayingWidget-trackInfo a[href*="/artist/"],[data-testid="context-item-info-artist"]')?.textContent||'').trim();
 const tests=[...genreHints,...clues];
 for(const [source,value,patterns] of [['genre',genre,tests],['title',title,tests],['playlist',ctx.name||ctx.context_description,tests],['artist',artist,artistHints],['album',item?.album?.name||meta.album_title,tests]]){
 const hit=value&&patterns.find(([,regex])=>regex.test(value));
 if(hit)return [hit[0],source]
 }
 return ['Mix','no match']
 }
 function trackMood(item,force=false){
 const link=document.querySelector('.main-nowPlayingWidget-trackInfo a[href*="/track/"],[data-testid="context-item-link"]');
 const title=item?.name||item?.metadata?.title||link?.textContent||'';
 const id=item?.uri||link?.getAttribute('href')||title;
 if(!id&&!force)return;
 if(!force&&id===trackID)return;
 trackID=id;trackName=title;
 [detected,reason]=detect(item,title);
 if(!held){
 pool=cfg.mood==='Auto'?memory[id]||detected:cfg.mood;
 if(pool!=='Custom')shufflePair();else revision++
 }
 dancers()
 }
 function dancers(){
 const paused=!!cfg.thinking&&!playing&&!reduce.matches;
 const pet=$('pet').firstElementChild;
 const pixel=cfg.pack==='Pixel',petID=pixel?(paused?36:37):(paused?16:6);
 const originalPet=library[pixel?37:6];
 if(pet.dataset.asset!==String(petID)){
 pet.classList.toggle('thinking',paused);pet.dataset.asset=petID;pet.referrerPolicy='no-referrer';pet.src=library[petID]
 }
 const state=[cfg.pack,revision,cfg.dancers,reduce.matches,stage.hidden,$('panel').hidden].join('/');
 if(painted===state)return;painted=state;
 const enabled=cfg.dancers&&!reduce.matches;
 for(const [i,side] of ['left','right'].entries()){
 const img=$(side).firstElementChild,thumb=$(side+'Thumb');
 let src=library[chosen[i]];
 if(pool==='Custom'){try{src=localStorage.getItem(key+'.'+side)||''}catch{src=''}}
 img.classList.toggle('default',!src);
 $(side).hidden=!enabled;thumb.hidden=!enabled;
 for(const node of [img,thumb]){
 const visible=enabled&&(node===img?!stage.hidden:!$('panel').hidden);
 if(!visible){stopClip(node);node.removeAttribute('src');node.dataset.rev='';continue}
 if(node.dataset.rev!==String(revision)||!node.hasAttribute('src')){
 node.dataset.rev=String(revision);showClip(node,pool==='Custom'?0:chosen[i],src||originalPet,library[pixel?(i?40:39):(i?23:2)]);
 if(!reduce.matches)node.animate([{opacity:0,translate:'0 7px'},{opacity:1,translate:'0 0'}],{duration:300})
 }
 }
 }
 put('match',pool+' · '+(held?'locked':cfg.mood!=='Auto'?'manual':memory[trackID]?'saved for song':reason));
 put('songLabel',trackName||'Choose a song');
 $('reroll').disabled=held||pool==='Custom';
 $('lockPair').textContent=held?'Unlock':'Lock pair';
 $('saveMood').disabled=!trackID||pool==='Custom';
 $('clearMood').hidden=!memory[trackID];
 }
 $('reroll').onclick=()=>{shufflePair();dancers()};
 $('lockPair').onclick=()=>{held=!held;if(!held)trackMood(P.data?.item,true);else{painted='';dancers()}};
 function remember(clear){
 if(clear)delete memory[trackID];else memory[trackID]=pool;
 try{localStorage.setItem(key+'.moods',JSON.stringify(memory))}catch{$('info').textContent='Cannot save this choice. Local storage is full.';return}
 held=false;cfg.mood='Auto';if(clear)trackMood(P.data?.item,true);else painted='';prefs()
 }
 $('saveMood').onclick=()=>remember(false);$('clearMood').onclick=()=>remember(true);
 $('mood').addEventListener('change',()=>{held=false;cfg.mood=$('mood').value;trackMood(P.data?.item,true)});
 for(const side of ['left','right']){
 const input=$(side+'File');$(side+'Pick').onclick=()=>input.click();
 input.onchange=()=>{const f=input.files[0];if(!f)return;input.value='';
 if(!['image/gif','image/webp','image/png'].includes(f.type)||f.size>1500000){$('info').textContent='Choose a GIF, WebP or PNG under 1.5 MB.';return}
 const reader=new FileReader();reader.onload=()=>{try{localStorage.setItem(key+'.'+side,reader.result);cfg.dancers=true;held=false;cfg.mood='Custom';trackMood(P.data?.item,true);prefs();$('info').textContent='Dancer saved locally.'}catch{$('info').textContent='Storage full. Try a smaller GIF.'}};reader.readAsDataURL(f)}
 }
 $('originals').onclick=()=>{for(const id of ['left','right'])localStorage.removeItem(key+'.'+id);held=false;cfg.mood='Auto';trackMood(P.data?.item,true);prefs()};
 reduce.addEventListener('change',dancers);
 let lastLine=null,lastText='',lastSong='';
 function lyrics(item){
 const line=cfg.bubbleOn&&document.querySelector('.lyrics-line--active,.lyrics-lyricsContent-active,.SOT5gG00YqnGQ4uR7PwQ,[data-testid="lyrics-container"] [aria-current="true"]');
 const text=line?.textContent.trim();
 const area=line?.closest('.Root__lyrics-cinema,.Root__cinema-view,[data-testid="lyrics-container"]');
 const rect=area?.getBoundingClientRect();
 const ok=!!(text&&rect&&rect.width>280&&rect.height>160&&line.getClientRects().length&&!document.querySelector('[aria-modal="true"]')?.getClientRects().length);
 html.toggleAttribute('data-pb-chat',ok);stage.hidden=bubble.hidden=!ok;
 if(!ok){lastLine=null;return}
 const top=Math.max(0,rect.top),bottom=Math.min(innerHeight-72,rect.bottom);
 Object.assign(stage.style,{left:rect.left+'px',top:top+'px',width:rect.width+'px',height:Math.max(150,bottom-top)+'px'});
 stage.classList.toggle('live',playing);
 const song=item?.uri||document.querySelector('[data-testid="context-item-link"]')?.textContent||'';
 put('artist',item?.artists?.[0]?.name||item?.metadata?.artist_name||document.querySelector('.main-nowPlayingWidget-trackInfo a[href*="/artist/"],[data-testid="context-item-info-artist"]')?.textContent||'Lyrics');
 if(lastLine!==line||lastText!==text||lastSong!==song){
 const prior=line.previousElementSibling?.textContent.trim()||'';
 put('previous',prior);past.hidden=!prior;put('active',text);
 bubble.style.fontSize='';
 let size=parseFloat(getComputedStyle(bubble).fontSize);
 while(size>16&&bubble.offsetHeight>stage.clientHeight*.52){size-=2;bubble.style.fontSize=size+'px'}
 if(!reduce.matches){
 bubble.animate([{opacity:0,translate:'0 38px',scale:.88},{opacity:1,translate:'0 -3px',scale:1.025,offset:.78},{opacity:1,translate:'0 0',scale:1}],{duration:360,easing:'ease-out'});
 if(prior&&lastLine&&lastSong===song)past.animate([{opacity:1,transform:'translate(-50%,-50%) scale(1)'},{opacity:.56,transform:'translate(-50%,calc(-100% - var(--lift))) scale(.85)'}],{duration:360,easing:'ease-out'});
 }
 lastLine=line;lastSong=song;lastText=text
 }
 stage.style.setProperty('--lift',bubble.offsetHeight/2+34+'px')
 }
 function tick(){
 try{
 html.toggleAttribute('data-pb-liked',(S.Platform?.History?.location?.pathname||location.pathname)==='/collection/tracks');
 const control=document.querySelector('.main-nowPlayingBar-center')||document.querySelector('[data-testid="player-controls"]'),rect=control?.getBoundingClientRect(),bar=document.querySelector('[data-testid="now-playing-bar"]')?.getBoundingClientRect();
 const bottom=Math.max(12,innerHeight-(bar?.top||innerHeight-84)+5);
 $('gear').style.bottom=bottom+'px';$('panel').style.bottom=bottom+36+'px';$('panel').style.maxHeight=Math.max(120,innerHeight-bottom-50)+'px';
 const active=!!P.isPlaying();if(playing!==undefined&&playing!==active&&cfg.tones)tone(active?'play':'pause');playing=active;trackMood(P.data?.item);lyrics(P.data?.item);dancers();
 if(!cfg.custom||!rect||rect.width<240||rect.height<25||rect.bottom<innerHeight-150||document.fullscreenElement||document.querySelector('[aria-modal="true"]')?.getClientRects().length)return restore();
 if(hiddenControl!==control)restore();
 const w=Math.min(360,rect.width),h=Math.min(88,Math.max(70,rect.height+8));
 Object.assign($('dock').style,{left:rect.left+(rect.width-w)/2+'px',top:Math.min(innerHeight-h-2,rect.top+(rect.height-h)/2)+'px',width:w+'px',height:h+'px'});
 const item=P.data?.item,d=Math.max(0,Number(P.getDuration())||0),t=drag?+$('seek').value:Math.max(0,Number(P.getProgress())||0);
 put('track',item?.name||item?.metadata?.title||document.querySelector('.main-nowPlayingWidget-trackInfo a[href*="/track/"],[data-testid="context-item-link"]')?.textContent||'Pinkbyte ♡');$('track').title=$('track').textContent;
 put('play',active?'Ⅱ':'▶');$('play').title=active?'Pause':'Play';put('time',fmt(t)+' / '+fmt(d));
 $('seek').disabled=!d;$('seek').max=d;if(!drag)$('seek').value=t;
 $('seek').style.background='linear-gradient(to right,#df83b0 '+(d?100*t/d:0)+'%,#ebcadd 0)';
 $('pet').hidden=cfg.buddy==='Hidden';$('pet').classList.toggle('dance',cfg.bounce&&active);
 $('pet').classList.toggle('follow',cfg.buddy==='Following');if(cfg.buddy!=='Following')$('pet').removeAttribute('style');else follow();
 $('dock').hidden=false;hiddenControl=control;control.inert=true;control.setAttribute('data-pb-replaced','')
 }catch{restore()}
 }
 trackMood(P.data?.item,true);prefs();window.addEventListener('resize',tick);setInterval(tick,200);
})();


