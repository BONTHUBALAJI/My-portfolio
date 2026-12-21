<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Balaji Bonthu, student developer</title>
<meta name="description" content="Balaji Bonthu, student developer at Newton School of Technology.">
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#f6f3eb;--card:#fffdf7;--ink:#1f2a37;--red:#b3262e;--green:#2f6b4f;box-sizing:border-box;padding:env(safe-area-inset-top,0) 0 env(safe-area-inset-bottom,0)}
@media(prefers-color-scheme:dark){:root{--bg:#17201c;--card:#222e28;--ink:#eef0e8;--red:#ff7b7b;--green:#8fd0ad;color-scheme:dark}}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:70px}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 'Space Grotesk',system-ui,sans-serif;overflow-x:hidden}
header{position:sticky;top:env(safe-area-inset-top,0);background:var(--bg);display:flex;flex-wrap:wrap;gap:14px;align-items:center;padding:12px 5vw;z-index:5}
header b{margin-right:auto}a{color:inherit}
button,.btn{font:inherit;background:var(--card);color:var(--ink);border:1.5px solid var(--ink);padding:6px 14px;cursor:pointer;text-decoration:none}
section{max-width:1000px;margin:auto;padding:70px 5vw}
h1{font-size:clamp(3rem,11vw,7rem);line-height:.95;margin:0}h2{font-size:2rem}
.hand,.note{font:600 1.5rem/1.3 Caveat,cursive}
.hero{display:flex;flex-wrap:wrap;gap:40px;align-items:center}.hero>div{flex:1 1 320px}
figure{background:var(--card);padding:10px;margin:auto;width:min(260px,100%);rotate:3deg;box-shadow:0 12px 30px #0003}figure img{width:100%;display:block}
.pitch{display:block;width:100%;height:150px;cursor:pointer}
.say p{font-size:clamp(2rem,6vw,3.5rem);font-weight:700;margin:30px 0;opacity:.12;transition:.5s}.say p.on{opacity:1}
.sheets{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:24px}
.sheet{background:var(--card);padding:22px;text-decoration:none;border-top:6px solid var(--green);box-shadow:0 6px 18px #0002;transition:.25s}
.sheet:hover,.sheet:focus-visible{transform:translateY(-6px) rotate(-1deg)}.sheet h3{margin:0 0 8px}
.desk{display:flex;flex-wrap:wrap;gap:24px}.note{background:var(--card);padding:20px;width:240px;box-shadow:0 6px 18px #0002;cursor:grab;touch-action:none;position:relative}
form{background:var(--card);padding:24px;display:grid;gap:12px;border:6px dashed var(--red)}
input,textarea{font:inherit;width:100%;padding:8px;background:var(--bg);color:var(--ink);border:1px solid var(--ink)}
footer{border-top:2px solid var(--ink);padding:24px 5vw}
.flat .say p{opacity:1}.flat .pitch{display:none}.flat *{transition:none!important;rotate:none!important}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
</style></head><body>
<header><b>Balaji Bonthu</b><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a><span id="clock"></span><button id="flat">Lay it flat (F)</button></header>
<main>
<section class="hero"><div><div class="hand">hi, I’m</div><h1>Balaji<br>Bonthu</h1><p>Learning by building, one project at a time.</p><a class="btn" href="#work">See my work</a></div>
<div><figure><img src="https://raw.githubusercontent.com/BONTHUBALAJI/My-portfolio/main/photo.jpg" alt="Balaji Bonthu"><figcaption class="hand">Bengaluru, 2026</figcaption></figure></div></section>
<svg class="pitch" id="pitch" viewBox="0 0 800 150" role="img" aria-label="A bat hits a cricket ball. Tap to replay.">
<path d="M0 140H800" stroke="currentColor" stroke-width="2"/><path d="M40 140V80M55 140V80M70 140V80M37 80H73" stroke="currentColor" stroke-width="4" fill="none"/>
<g id="bat"><path d="M120 45V75" stroke="currentColor" stroke-width="8"/><rect x="110" y="72" width="20" height="64" rx="5" fill="#c89b5b"/></g>
<g id="ball"><circle r="11" fill="#b3262e"/><path d="M-4-10Q4 0-4 10" stroke="#fff" fill="none"/></g></svg>
<section class="say"><p>every innings starts at zero.</p><p>take guard.</p><p>play each ball.</p></section>
<section id="work"><h2>Work</h2><p>Five pull requests to a shared Python mini project. All are open and awaiting review.</p><div class="sheets" id="sheets"></div></section>
<section id="about"><h2>About me</h2><p>I’m Balaji, a student at Newton School of Technology (S-VYASA) in Bengaluru, originally from Amalapuram. I’m learning Python, HTML5 and CSS.</p><p class="hand">pick things up and move them around</p>
<div class="desk"><div class="note">Studying at Newton School of Technology</div><div class="note">From Amalapuram, living in Bengaluru</div><div class="note">Learning now: Python, HTML5, CSS</div><div class="note">Off the screen: cricket, volleyball, kabaddi</div></div></section>
<section id="contact"><h2>Write me a letter</h2>
<form id="letter"><label>Your message<textarea id="msg" rows="4" required></textarea></label><label>From<input id="from" required></label><button>Bowl it</button><small>Opens your mail app with this letter inside.</small></form>
<p><a href="mailto:balajibonthu32@gmail.com">balajibonthu32@gmail.com</a> <button id="copy">Copy address</button> <a href="https://github.com/BONTHUBALAJI" target="_blank" rel="noopener">GitHub</a></p></section>
</main>
<footer>Portfolio of Balaji Bonthu, Bengaluru, 2026. <a href="#">Back to the top</a></footer>
<script>
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
[[33,'F1','Pygame-Chess Readme explained','A summary of the game’s Readme, with supporting quotes.'],[43,'F2','Service-worker path check','Verifies that precached file paths exist.'],[42,'F3','Round 3 task evidence','Evidence added for task F3-0207.'],[44,'F4','Safer number input','Rejects nan and inf in get_float.'],[45,'F5','Armstrong checker example','A worked example in the intro.']].forEach(([n,t,h,d])=>$('#sheets').insertAdjacentHTML('beforeend',`<a class="sheet" target="_blank" rel="noopener" href="https://github.com/nst-org/steam-bell-92-python-mini-project/pull/${n}"><small>Task ${t}, pull request #${n}</small><h3>${h}</h3><p>${d}</p></a>`));
const ball=$('#ball'),bat=$('#bat');let run;
function play(){cancelAnimationFrame(run);let s;const f=now=>{s??=now;const t=Math.min((now-s)/2200,1);let x,y;
if(t<.35){const k=t/.35;x=780-640*k;y=40+75*k}else{const k=(t-.35)/.65;x=140+640*k;y=115-260*k+200*k*k}
ball.setAttribute('transform',`translate(${x} ${y}) rotate(${t*900})`);
bat.setAttribute('transform',`rotate(${t<.25?35:t<.45?35-(t-.25)*450:-55} 120 48)`);
if(t<1)run=requestAnimationFrame(f)};run=requestAnimationFrame(f)}
$('#pitch').onclick=play;
if(matchMedia('(prefers-reduced-motion:reduce)').matches){ball.setAttribute('transform','translate(160 120)');all('.say p').forEach(p=>p.classList.add('on'))}
else{new IntersectionObserver(e=>e[0].isIntersecting&&play(),{threshold:.6}).observe($('#pitch'));
const io=new IntersectionObserver(e=>e.forEach(i=>i.isIntersecting&&i.target.classList.add('on')),{rootMargin:'0px 0px -25% 0px'});all('.say p').forEach(p=>io.observe(p))}
all('.note').forEach(n=>{let x=0,y=0,px,py;n.onpointerdown=e=>{n.setPointerCapture(e.pointerId);px=e.clientX-x;py=e.clientY-y};n.onpointermove=e=>{if(n.hasPointerCapture(e.pointerId)){x=e.clientX-px;y=e.clientY-py;n.style.translate=`${x}px ${y}px`}}});
const flat=()=>{$('#flat').textContent=(document.body.classList.toggle('flat')?'Fold it back':'Lay it flat')+' (F)'};
$('#flat').onclick=flat;addEventListener('keydown',e=>{if(e.key.toLowerCase()==='f'&&!e.ctrlKey&&!e.metaKey&&!e.target.matches('input,textarea'))flat()});
const tick=()=>$('#clock').textContent='Bengaluru '+new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});tick();setInterval(tick,30000);
$('#letter').onsubmit=e=>{e.preventDefault();play();location.href='mailto:balajibonthu32@gmail.com?subject='+encodeURIComponent('Hello from '+$('#from').value)+'&body='+encodeURIComponent($('#msg').value+'\n\nfrom '+$('#from').value)};
$('#copy').onclick=async e=>{try{await navigator.clipboard.writeText('balajibonthu32@gmail.com');e.target.textContent='Copied'}catch{e.target.textContent='Copy failed, select the address'}};