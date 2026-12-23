// Entrada de capítulos con transiciones suaves.
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target)}}),{threshold:.13});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

// Indicador de recorrido.
const bar=document.getElementById('progressBar');
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+'%'}
addEventListener('scroll',updateProgress,{passive:true});updateProgress();

// Partículas lentas: nieve y destellos. Respeta ahorro de movimiento.
const canvas=document.getElementById('particles'),ctx=canvas.getContext('2d');
let w=0,h=0,flakes=[];
function resize(){w=canvas.width=innerWidth;h=canvas.height=innerHeight;flakes=Array.from({length:Math.min(90,Math.floor(w/8))},()=>({x:Math.random()*w,y:Math.random()*h,r:.5+Math.random()*2.1,v:.25+Math.random()*.75,dr:(Math.random()-.5)*.45,a:.25+Math.random()*.65}));}
function draw(){ctx.clearRect(0,0,w,h);for(const f of flakes){ctx.beginPath();ctx.fillStyle=`rgba(255,255,255,${f.a})`;ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();f.y+=f.v;f.x+=f.dr;if(f.y>h+5){f.y=-5;f.x=Math.random()*w}if(f.x>w+5)f.x=-5;if(f.x< -5)f.x=w}requestAnimationFrame(draw)}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){resize();addEventListener('resize',resize);draw()}else{canvas.style.display='none'}

// Resplandor suave siguiendo el cursor en equipos con ratón.
const glow=document.querySelector('.pointer-glow');
if(matchMedia('(pointer:fine)').matches){addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'})}else{glow.style.display='none'}

// Desenlace interactivo.
document.getElementById('finalButton').addEventListener('click',e=>{
 const secret=document.getElementById('finalSecret');secret.classList.toggle('show');
 e.currentTarget.innerHTML=secret.classList.contains('show')?'Un recuerdo para siempre ♡':'Abrir mi último secreto <span>♡</span>';
 if(secret.classList.contains('show')){
  for(let i=0;i<26;i++){const p=document.createElement('span');p.textContent=Math.random()>.45?'♡':'✦';p.style.cssText=`position:fixed;left:${Math.random()*100}vw;bottom:-25px;z-index:70;color:#f1b7c9;font-size:${13+Math.random()*19}px;pointer-events:none;animation:heartFloat ${2.8+Math.random()*2}s ease-out forwards`;document.body.appendChild(p);setTimeout(()=>p.remove(),5200)}
 }
});
const style=document.createElement('style');style.textContent='@keyframes heartFloat{to{transform:translateY(-110vh) rotate(300deg);opacity:0}}';document.head.appendChild(style);

// Entrada cinematográfica para las nuevas escenas.
const vowScene=document.getElementById('vowScene');
if(vowScene){
 const vowObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){vowScene.classList.add('scene-awake');vowObserver.disconnect();}
  });
 },{threshold:.25});
 vowObserver.observe(vowScene);
}



// Música de fondo: se intenta iniciar al abrir la página.
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = musicToggle.querySelector('.music-label');

function updateMusicButton(playing) {
  musicToggle.classList.toggle('is-playing', playing);
  musicToggle.setAttribute('aria-pressed', String(playing));
  musicToggle.setAttribute('aria-label', playing ? 'Pausar música' : 'Reproducir música');
  musicLabel.textContent = playing ? 'PAUSAR MÚSICA' : 'REPRODUCIR MÚSICA';
}

async function startBackgroundMusic() {
  try {
    backgroundMusic.volume = 0.30;
    await backgroundMusic.play();
    updateMusicButton(true);
    return true;
  } catch (error) {
    updateMusicButton(false);
    return false;
  }
}

musicToggle.addEventListener('click', async () => {
  if (backgroundMusic.paused) {
    await startBackgroundMusic();
  } else {
    backgroundMusic.pause();
    updateMusicButton(false);
  }
});

backgroundMusic.addEventListener('play', () => updateMusicButton(true));
backgroundMusic.addEventListener('pause', () => updateMusicButton(false));

// Se reintenta al cargar; algunos teléfonos exigen el primer toque del usuario.
window.addEventListener('load', startBackgroundMusic);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && backgroundMusic.paused) {
    startBackgroundMusic();
  }
});
