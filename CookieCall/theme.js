(function boot(){
 if(document.querySelector('#cc-desk'))return;
 const P=window.Spicetify?.Player;
 if(!document.body||!P?.togglePlay)return setTimeout(boot,600);
 const box=document.createElement('div');box.id='cc-desk';
 box.innerHTML=`<button class="call" aria-expanded="false"><i class="bun"></i>Cookie Call ✧</button>
 <section class="phone" hidden><div class="speaker"></div><div class="lcd"><small>▂▃▅ &nbsp; BUNNY FM &nbsp; ♡ 100%</small><div class="disc"></div><b></b><span></span></div>
 <div class="hinge"></div><div class="keys"><button aria-label="Shuffle" title="Shuffle"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h2c6 0 8 14 14 14h2m-4-4 4 4-4 4M3 19h2q2 0 4-3M14 8q2-3 5-3h2m-4-4 4 4-4 4"/></svg></button><button aria-label="Previous track">◀◀</button><button aria-label="Play or pause">▶</button><button aria-label="Next track">▶▶</button><button aria-label="Repeat" title="Repeat"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11V9q0-4 4-4h13l-3-3m0 6 3-3M21 13v2q0 4-4 4H4l3 3m0-6-3 3"/></svg><sup></sup></button></div>
 <button class="bake">🍪 Open a fortune cookie</button><div class="note" role="status">One sweet message per tap.</div>
 <div class="switches"><select aria-label="App colors"><option value="denim">Denim</option><option value="berry">Berry</option><option value="mint">Mint</option></select><label><input type="checkbox"> Still</label><button class="close">Close</button></div></section>`;
 document.body.append(box);
 const q=s=>box.querySelector(s),call=q('.call'),phone=q('.phone'),keys=box.querySelectorAll('.keys button');
 function open(on){phone.hidden=!on;call.setAttribute('aria-expanded',String(on));if(!on)call.focus()}
 call.onclick=()=>open(phone.hidden);q('.close').onclick=()=>open(false);
 box.onkeydown=e=>{if(e.key==='Escape')open(false);e.stopPropagation()};
 const opts=q('select'),still=q('input');
 opts.value=localStorage.getItem('cookie.finish')||'denim';still.checked=localStorage.getItem('cookie.still')==='1';
 function style(){document.documentElement.dataset.call=opts.value;box.classList.toggle('still',still.checked)}
 opts.onchange=still.onchange=()=>{style();localStorage.setItem('cookie.finish',opts.value);localStorage.setItem('cookie.still',still.checked?'1':'0')};style();
 const notes=['Your next favorite is one skip away.','Save a song for your future self.','A tiny dance break is overdue.','Send your best friend track three.','Take the long way home today.'];
 let i=0;q('.bake').onclick=()=>{q('.note').textContent=notes[i++%notes.length]};
 ['toggleShuffle','back','togglePlay','next','toggleRepeat'].forEach((fn,j)=>{
  keys[j].disabled=typeof P[fn]!=='function';
  keys[j].onclick=()=>{P[fn]();sync()};
 });
 function sync(){
  if(!box.isConnected){clearInterval(timer);return}
  const bar=document.querySelector('[data-testid="now-playing-bar"]')?.getBoundingClientRect();
  if(bar?.height)box.style.bottom=Math.max(14,innerHeight-bar.top+10)+'px';
  const lyrics=document.querySelector('.Ii0P5lvVrAzHgsutQTVz')||document.querySelector('[data-testid="lyrics-container"]')||document.querySelector('.Root__lyrics-cinema')||document.querySelector('.J4_kkGYm5hjbZlztykxr,.lyrics-line--active')?.closest('.Root__cinema-view');
  const last=document.querySelector('[data-cc-lyrics]');
  if(last!==lyrics){last?.removeAttribute('data-cc-lyrics');lyrics?.setAttribute('data-cc-lyrics','')}
  const song=P.data?.item;
  q('.lcd b').textContent=song?.name||'Cookie Call';
  q('.lcd span').textContent=song?.artists?.map(a=>a.name).join(', ')||'Pick a track';
  const on=!!P.isPlaying?.();box.classList.toggle('playing',on);const repeat=P.getRepeat?.()||0;
  keys[0].setAttribute('aria-pressed',String(!!P.getShuffle?.()));
  keys[4].setAttribute('aria-pressed',String(!!repeat));
  keys[4].title=['Repeat off','Repeat all','Repeat one'][repeat]||'Repeat';
  keys[4].setAttribute('aria-label',keys[4].title);
  q('sup').textContent=repeat===2?'1':'';
  keys[2].textContent=on?'Ⅱ':'▶'
 }
 const timer=setInterval(sync,900);sync();
})();
