let i=0, category=0;
const clips={}, $=id=>document.getElementById(id);
const music=$('music');
music.volume=.1;
function theme(dark){
  document.documentElement.classList.toggle('dark',dark);
  $('theme').textContent=dark?'☀ Claro':'☾ Oscuro';
}
try {theme(localStorage.getItem('sofram.theme')==='dark')} catch {theme(false)}
$('theme').onclick=()=>{
  theme(!document.documentElement.classList.contains('dark'));
  try {localStorage.setItem('sofram.theme',document.documentElement.classList.contains('dark')?'dark':'light')} catch {}
};
$('jump').innerHTML=slides.map((s,n)=>`<option value="${n}">${n+1} · ${n===12?'Cierre':s.title}</option>`).join('');
$('jump').onchange=e=>{go(+e.target.value);e.target.blur()};
$('home').onclick=()=>go(0);
const icons=['M3 21V7l9-5 9 5v14H3M9 21v-7h6v7M9 9h6','M12 21S2 14 2 8a5 5 0 0 1 10 0 5 5 0 0 1 10 0c0 6-10 13-10 13Z','M3 4h18v16H3ZM7 9h10M7 14h6'];
function render(){
  const s=slides[i], demo=!!s.file, main=$('slide');
  $('player')?.pause();
  main.className=s.center?'center':demo?'demo':i===2?'problem':'';
  main.innerHTML=`
    ${demo?'<div class="tools"><button id="reset">↺ Reiniciar</button><select id="rate" aria-label="Velocidad">'+[0.5,0.75,1,1.25,1.5,2].map(v=>'<option value="'+v+'" '+(v===1?'selected':'')+'>'+v+'×</option>').join('')+'</select><button id="zoom">⛶ Ampliar</button></div>':'<small>Defensa final &nbsp; / &nbsp; '+String(i+1).padStart(2,'0')+'</small>'}
    <h1>${s.title}</h1>
    ${s.sub?'<h2>'+s.sub+'</h2>':''}
    ${s.center?'<div class="rule"></div>':''}
    ${s.body?'<p>'+s.body+'</p>':''}
    ${s.cards?'<div class="cards">'+s.cards.map(([title,desc],j)=>`<article class="tile"><div class="symbol"><svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="${i===2?'M12 2 22 21H2ZM12 9v5m0 2v2':i===3?'M3 12l6 6L21 5':icons[j]}"/></svg></div><strong>${title}</strong><span>${desc}</span></article>`).join('')+'</div>':''}
    ${s.extra?'<p class="gold">'+s.extra+'</p>':''}
    ${demo?`<div class="videoLayout">
      <div class="screen"><div class="placeholder" id="pending">Cargando video…</div></div>
      <aside class="side">${s.points?s.points.map(([a,b])=>`<p><b>${a}</b>${b}</p>`).join(''):reports.map(([a,b],j)=>`<button data-category="${j}" aria-pressed="${category===j}"><b>${a}</b>${b}</button>`).join('')}
      <button id="choose">Seleccionar video</button><input type="file" accept="video/*" id="clip"></aside></div>`:''}`;
  if(demo) setupVideo(s);
  main.scrollTop=0;
  $('jump').value=i;
  $('count').textContent=(i+1)+' / '+slides.length;
  $('progress').value=i+1;
  $('prev').disabled=i===0;
  $('next').disabled=i===slides.length-1;
  $('noteText').textContent=s.note;
}
function setupVideo(s){
  const key=s.file, file=s.file;
  const pending=$('pending'), rate=$('rate'), reset=$('reset'), zoom=$('zoom');
  reset.disabled=rate.disabled=true;

  document.querySelectorAll('[data-category]').forEach(btn=>btn.onclick=()=>{category=+btn.dataset.category; document.querySelectorAll("[data-category]").forEach(item=>item.setAttribute("aria-pressed",item===btn))});
  zoom.onclick=()=>zoom.textContent=$('slide').classList.toggle('wide')?'↙ Restaurar':'⛶ Ampliar';
  $('choose').onclick=()=>$('clip').click();
  $('clip').onchange=e=>{
    const chosen=e.target.files[0];
    if(!chosen)return;
    if(clips[key])URL.revokeObjectURL(clips[key]);
    clips[key]=URL.createObjectURL(chosen);
    render();
  };
  if(!file&&!clips[key])return;
  const player=document.createElement('video');
  player.id='player';
  player.controls=player.playsInline=player.defaultMuted=player.muted=true;
  player.preload='metadata';
  player.hidden=true;
  pending.after(player);
  player.onloadedmetadata=()=>{
    pending.hidden=true;
    player.hidden=rate.disabled=reset.disabled=false;
  };
  player.onerror=()=>{
    player.hidden=rate.disabled=reset.disabled=true;
    pending.hidden=false;
    pending.textContent='Video no disponible · '+(clips[key]?'Revisá el formato':file);
  };
  reset.onclick=()=>{player.pause();player.currentTime=0};
  rate.onchange=()=>{player.playbackRate=+rate.value;rate.blur()};
  player.onratechange=()=>rate.value=player.playbackRate;
  player.src=clips[key]||'assets/videos/'+file;
}
function go(n){if(n>=0&&n<slides.length){i=n;render()}}
$('prev').onclick=()=>go(i-1);
$('next').onclick=()=>go(i+1);
document.addEventListener('keydown',e=>{
  if($('dialog').open||e.target.matches?.('input,video,select')||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowRight')go(i+1);
  if(e.key==='ArrowLeft')go(i-1);
  if(e.key==='Home')go(0);
});
$('mute').onclick=()=>{music.muted=!music.muted;$('mute').textContent=music.muted?'Activar sonido':'Silenciar'};
document.onfullscreenchange=()=>$('full').textContent=document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa';

$('notes').onclick=()=>$('dialog').showModal();$('close').onclick=()=>$('dialog').close();$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch(e){$('status').textContent='Usá F11 en el navegador'}};
let musicURL;$('musicFile').onchange=e=>{if(!e.target.files[0])return;if(musicURL)URL.revokeObjectURL(musicURL);musicURL=URL.createObjectURL(e.target.files[0]);music.src=musicURL;$('musicBtn').textContent='▶ Música';$('status').textContent='Música cargada'};
$('musicBtn').onclick=async()=>{if(!musicURL){$('musicFile').click();return}if(music.paused){try{await music.play();$('musicBtn').textContent='Ⅱ Música'}catch(e){$('status').textContent='No se pudo reproducir el audio'}}else{music.pause();$('musicBtn').textContent='▶ Música'}};
$('volume').oninput=e=>music.volume=e.target.value/100;render();
