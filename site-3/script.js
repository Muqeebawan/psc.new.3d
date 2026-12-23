{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const m=$('#menu'),n=$('nav');
m.onclick=()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'};
addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){m.click();m.focus()}});

// Open/closed status, always in Peshawar time. data-h: day digits (0=Sun) | from-to | label ; ...
const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
const day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(parts.weekday),now=+parts.hour*60+ +parts.minute;
const min=t=>{const[h,i]=t.split(':');return h*60+ +i};
for(const e of $$('[data-h]')){
  const hit=e.dataset.h.split(';').map(x=>x.split('|')).find(([d,t])=>{const[a,b]=t.split('-');return d.includes(day)&&now>=min(a)&&now<min(b)});
  e.textContent=hit?'Open now'+(hit[2]?', '+hit[2]:''):'Closed now';e.classList.toggle('on',!!hit);
}
// Halls: match by guest count
const g=$('#guests');
if(g){const f=()=>{const v=+g.value||0;let c=0;for(const h of $$('[data-cap]')){const ok=+h.dataset.cap>=v;h.classList.toggle('dim',!ok);c+=ok}
  $('#fit').textContent=v?(c?`${c} of 6 halls can seat ${v} guests.`:'No single hall seats that many. Call 0341-9777711 to discuss options.'):''};g.oninput=f}
// Menu: tabs and search
const q=$('#dish');
if(q){const L=$$('[data-menu]'),B=$$('.tabs button');let cur=B[0].value;
  const draw=()=>{const s=q.value.trim().toLowerCase();let c=0;
    for(const l of L){let k=0;for(const i of $$('li',l)){const ok=!s||i.textContent.toLowerCase().includes(s);i.hidden=!ok;k+=ok}l.hidden=s?!k:l.dataset.menu!==cur;c+=k}
    for(const b of B)b.setAttribute('aria-pressed',!s&&b.value===cur);$('#none').hidden=!!c};
  for(const b of B)b.onclick=()=>{cur=b.value;q.value='';draw()};q.oninput=draw;draw()}
// Affiliated clubs search
const cq=$('#club');
if(cq)cq.oninput=()=>{const s=cq.value.trim().toLowerCase();let c=0;for(const d of $$('.clubs>div')){d.hidden=!d.textContent.toLowerCase().includes(s);c+=!d.hidden}$('#none').hidden=!!c};
// Contact form opens the visitor's email app
const f=$('#msg');
if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
  location.href='mailto:info@peshawarservicesclub.com?subject='+encodeURIComponent(d.get('topic')+' from '+d.get('name'))+'&body='+encodeURIComponent(d.get('message')+'\n\n'+d.get('name')+'\n'+d.get('phone'))};
}
