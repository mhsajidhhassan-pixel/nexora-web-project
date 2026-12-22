
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),nav=$('nav');
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('light')}catch(e){}
$('#theme').onclick=()=>save('theme',document.documentElement.classList.toggle('light')?'light':'dark');
$('#menu').onclick=()=>nav.classList.toggle('open');all('nav a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
const spin=$('#spin');if(spin)addEventListener('scroll',()=>spin.style.transform=`rotateY(${scrollY*.45-20}deg)`,{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,n=+el.dataset.n;let i=0;const t=setInterval(()=>{el.textContent=Math.round(n*++i/30);if(i>=30)clearInterval(t)},30)}));
all('b[data-n]').forEach(b=>io.observe(b));
all('.hz').forEach((b,i)=>b.onclick=()=>{all('.hz').forEach(x=>x.classList.toggle('on',x===b));$('#dot').classList.toggle('std',i===0)});
const form=$('#form');let color='Obsidian black';
function summary(){if(form)$('#sum').textContent=`X1 Ultra, ${color}, ${$('#storage').selectedOptions[0].text}: $${$('#storage').value}`}
function pick(n,c){color=n;document.documentElement.style.setProperty('--c',c);all('.cname').forEach(p=>p.textContent=n);all('.sw').forEach(s=>s.classList.toggle('on',s.dataset.n===n));summary()}
all('.sw').forEach(s=>s.onclick=()=>pick(s.dataset.n,s.dataset.c));
if(form){pick(color,'#17181c');$('#storage').onchange=summary;
form.onsubmit=e=>{e.preventDefault();const n=$('#name'),m=$('#email');let ok=true;
[[n,n.value.trim().length>1,'Enter your name.'],[m,/^\S+@\S+\.\S+$/.test(m.value),'Enter an email like name@example.com.']].forEach(([f,v,msg])=>{f.nextElementSibling.textContent=v?'':msg;if(!v)ok=false});
if(!ok)return;const d=$('#done');form.hidden=true;d.hidden=false;d.innerHTML='<div class="loader"></div><p>Placing your pre-order</p>';
setTimeout(()=>{d.innerHTML='<h3>Pre-order confirmed</h3><p></p><p>Demo only: nothing was charged or sent.</p>';d.querySelector('p').textContent=n.value.trim()+', '+$('#sum').textContent},1500)}}
$('#range').oninput=e=>$('.cmp').style.setProperty('--p',e.target.value+'%');
const slides=all('.slide');let at=0,timer;
const go=i=>{at=(i+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle('on',k===at))};
const run=on=>{clearInterval(timer);timer=on?setInterval(()=>go(at+1),4000):0;$('#play').textContent=on?'Pause':'Play'};
$('#prev').onclick=()=>go(at-1);$('#next').onclick=()=>go(at+1);$('#play').onclick=()=>run(!timer);
run(!matchMedia('(prefers-reduced-motion: reduce)').matches);
all('.add').forEach(b=>b.onclick=()=>{b.classList.toggle('in');b.textContent=b.classList.contains('in')?'Remove':'Add to bag';const l=[...all('.add.in')];$('#bag').textContent=l.length?`${l.length} in your bag: $${l.reduce((t,x)=>t+ +x.dataset.p,0)} (demo)`:'Your bag is empty.'});
setTimeout(()=>$('#intro')?.classList.add('gone'),2200);
if(matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches)all('.btn').forEach(b=>{
b.onpointermove=e=>{const r=b.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;b.style.setProperty('--x',x+'px');b.style.setProperty('--y',y+'px');b.style.translate=`${(x-r.width/2)*.15}px ${(y-r.height/2)*.3}px`};
b.onpointerleave=()=>b.style.translate=''});