{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,photos=[...document.querySelectorAll('.cards img,.ph img')];
let on=!still;try{on=on||localStorage.motion==='on'}catch{}
const start=()=>{
  // Mouse: photographs lean a few degrees towards the pointer
  if(matchMedia('(hover:hover)').matches)for(const e of photos){
    e.classList.add('tilt');
    e.onpointermove=v=>{const b=e.getBoundingClientRect(),x=(v.clientX-b.left)/b.width-.5,y=(v.clientY-b.top)/b.height-.5;e.style.transform=`perspective(900px) rotateY(${x*9}deg) rotateX(${-y*9}deg) scale(1.02)`};
    e.onpointerleave=()=>e.style.transform='';
  }
  // Touch: they lean as the page scrolls. Also covers the CSS "lift" where scroll timelines are missing or switched off
  const lean=matchMedia('(hover:hover)').matches?[]:photos;
  const lift=still||!CSS.supports('animation-timeline:view()')?[...document.querySelectorAll('.two>img,.fac>img,.fac>.strip')]:[];
  if(!lean.length&&!lift.length)return;
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));let queued=false;
  const draw=()=>{queued=false;const H=innerHeight;
    const L=lean.map(e=>e.getBoundingClientRect()),U=lift.map(e=>[e.getBoundingClientRect().bottom,e.offsetHeight]);
    lean.forEach((e,i)=>{const b=L[i];if(b.bottom<-80||b.top>H+80)return;const t=clamp((b.top+b.height/2)/H*2-1,-1,1);e.style.transform=`perspective(900px) rotateX(${(t*12).toFixed(2)}deg) rotateY(${(-t*6).toFixed(2)}deg) scale(${(1-Math.abs(t)*.04).toFixed(3)})`});
    lift.forEach((e,i)=>{const[b,h]=U[i],t=clamp((H-b+h)/((H+h)*.34),0,1);e.style.transformOrigin='50% 100%';e.style.transform=t<1?`perspective(1100px) rotateX(${(16*(1-t)).toFixed(2)}deg) scale(${(.93+.07*t).toFixed(3)})`:''});
  };
  const ask=()=>{if(!queued){queued=true;requestAnimationFrame(draw)}};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',ask);draw();
};
if(on)start();else addEventListener('motion-on',start,{once:true});
}
