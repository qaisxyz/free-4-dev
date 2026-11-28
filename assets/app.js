'use strict';
window.LO=i=>{if(i.naturalWidth>16||i.dataset.f)i.parentNode.classList.add('ok');else LE(i)};
window.LE=i=>{const f=i.dataset.f||'0',h=i.dataset.h;if(f==='0'){i.dataset.f='1';i.src='https://icons.duckduckgo.com/ip3/'+h+'.ico'}else if(f==='1'){i.dataset.f='2';i.src='https://'+h+'/favicon.ico'}else i.remove()};

const D=window.F4D,C=D.c,E=D.e,$=s=>document.querySelector(s);
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const S=C.map(slug),cnt=C.map((_,i)=>E.filter(e=>e[4]===i).length);
let saved=new Set();try{saved=new Set(JSON.parse(localStorage.getItem('f4d-saved')||'[]'))}catch(e){}
const st={q:'',cat:-1,sv:false};let res=[],shown=0;
const hue=n=>{let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;return h};
const logo=(e,i)=>`<div class="lg" style="--h:${hue(e[0])}"><span>${esc(e[0].trim()[0]||'?').toUpperCase()}</span><img loading="lazy" alt="" referrerpolicy="no-referrer" data-h="${esc(e[2])}" src="https://www.google.com/s2/favicons?domain=${esc(e[2])}&sz=128" onload="LO(this)" onerror="LE(this)"></div>`;
const bm='<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg>';
function card(i){const e=E[i];return `<article class="it" data-i="${i}">${logo(e,i)}<div><h3><a href="${esc(e[1])}" target="_blank" rel="noopener noreferrer">${esc(e[0])}</a>${e[5]?`<span class="gb">${esc(e[5])}</span>`:''}</h3>${e[3]?`<p>${e[3]}</p>`:''}<div class="mt mono">${esc(C[e[4]])} · ${esc(e[2])}</div><div class="ac"><a class="b" href="${esc(e[1])}" target="_blank" rel="noopener noreferrer">Visit</a><button class="b" data-share>Share</button></div></div><button class="sv" data-save aria-pressed="${saved.has(i)}">${bm}<span>${saved.has(i)?'Saved':'Save'}</span></button></article>`}
function render(){
 const q=st.q.trim().toLowerCase();
 res=[];E.forEach((e,i)=>{if(st.cat>=0&&e[4]!==st.cat)return;if(st.sv&&!saved.has(i))return;if(q&&!(e[0]+' '+e[2]+' '+e[5]+' '+C[e[4]]+' '+e[3].replace(/<[^>]+>/g,'')).toLowerCase().includes(q))return;res.push(i)});
 const f=st.cat<0&&!q&&!st.sv;$('#pop').hidden=!f;
 document.title=(st.sv?'Saved · ':st.cat>=0?C[st.cat]+' · ':'')+'free 4 dev: free tiers for developers';
 $('#ph').innerHTML=`<h2>${st.sv?'Saved':st.cat>=0?esc(C[st.cat]):'All services'}</h2><span class="mono">${res.length} ${res.length===1?'service':'services'}</span>`;
 $('#c-all').className='chip'+(!st.sv?' on':'');$('#c-sv').className='chip'+(st.sv?' on':'');
 $('#c-all').textContent='All '+E.length;$('#c-sv').textContent='Saved '+saved.size;
 document.querySelectorAll('#nav a').forEach((a,k)=>a.classList.toggle('on',k-1===st.cat&&!st.sv));
 $('#list').innerHTML=res.length?'':`<div class="empty">${st.sv?'Nothing saved yet. Tap Save on any service.':'No services match “'+esc(st.q)+'”. Try a shorter term.'}</div>`;
 shown=0;more()}
function more(){if(shown>=res.length)return;$('#list').insertAdjacentHTML('beforeend',res.slice(shown,shown+40).map(card).join(''));shown+=40}
new IntersectionObserver(en=>{if(en[0].isIntersecting)more()},{rootMargin:'600px'}).observe($('#more'));
function route(){const h=decodeURIComponent(location.hash.slice(1));st.sv=h==='saved';st.cat=st.sv?-1:S.indexOf(h);render()}
$('#nav').innerHTML=`<a href="#"><span>All services</span><span>${E.length}</span></a>`+C.map((c,i)=>`<a href="#${S[i]}"><span>${esc(c)}</span><span class="mono">${cnt[i]}</span></a>`).join('');
$('#foot').innerHTML=`${E.length} services · ${C.length} categories · updated ${D.u}<br>Data derived from <a href="https://github.com/ripienaar/free-for-dev" target="_blank" rel="noopener noreferrer">free-for.dev</a>. Logos load from public favicon services.<br>Built by <a href="https://x.com/qaisdotai" target="_blank" rel="noopener noreferrer">@qaisdotai</a> on X`;
const m=[...'abcdef'].flatMap((_,r)=>[...'abcdef'].map((_,c)=>{const on=Math.abs(r-c)<=1,t=(r+c)/10,col=t<.5?`hsl(${200+t*80} 90% 62%)`:`hsl(${240+(t-.5)*240} 85% 66%)`;return `<i style="${on?'background:'+col:''}"></i>`}));$('#mark').innerHTML=m.join('');
const pops=['GitHub','Vercel','Supabase','Netlify','MongoDB Atlas','Neon','Postman'].map(n=>E.findIndex(e=>e[0]===n)).filter(i=>i>=0).slice(0,6);
$('#pg').innerHTML=pops.map(i=>{const e=E[i];return `<a class="pc" href="${esc(e[1])}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">${logo(e,i)}<h3>${esc(e[0])}</h3><p>${e[3].replace(/<[^>]+>/g,'')}</p></a>`}).join('');
$('#list').addEventListener('click',ev=>{const a=ev.target.closest('article');if(!a)return;const i=+a.dataset.i;
 if(ev.target.closest('[data-save]')){saved.has(i)?saved.delete(i):saved.add(i);try{localStorage.setItem('f4d-saved',JSON.stringify([...saved]))}catch(e){}
  if(st.sv){render()}else{const b=a.querySelector('[data-save]');b.setAttribute('aria-pressed',saved.has(i));b.lastChild.textContent=saved.has(i)?'Saved':'Save';$('#c-sv').textContent='Saved '+saved.size}}
 if(ev.target.closest('[data-share]')){const b=ev.target.closest('[data-share]');(navigator.clipboard?navigator.clipboard.writeText(E[i][1]):Promise.reject()).then(()=>{b.textContent='Copied'},()=>{b.textContent='Copy failed'});setTimeout(()=>b.textContent='Share',1500)}});
$('#c-all').onclick=()=>{st.sv=false;if(location.hash==='#saved')location.hash='';render()};$('#c-sv').onclick=()=>{location.hash='saved'};
let tm;$('#q').addEventListener('input',e=>{clearTimeout(tm);tm=setTimeout(()=>{st.q=e.target.value;render()},120)});
$('#kb').textContent=/Mac|iPhone|iPad/.test(navigator.platform)?'⌘K':'Ctrl K';
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#q').focus()}});
const root=document.documentElement,tc=document.querySelector('meta[name=theme-color]');
const meta=()=>tc&&tc.setAttribute('content',getComputedStyle(root).getPropertyValue('--bg').trim());
$('#theme').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('f4d-theme',t)}catch(e){}meta()};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',e=>{try{if(localStorage.getItem('f4d-theme'))return}catch(_){}root.dataset.theme=e.matches?'dark':'light';meta()});
$('#ct').onclick=()=>{const o=$('aside').classList.toggle('open');$('#ct').setAttribute('aria-expanded',o)};
$('#nav').addEventListener('click',e=>{if(e.target.closest('a')){$('aside').classList.remove('open');$('#ct').setAttribute('aria-expanded','false')}});meta();
addEventListener('hashchange',route);route();
