document.documentElement.classList.add('js');
addEventListener('DOMContentLoaded',()=>{
  const rolou=()=>document.body.classList.toggle('rolou',scrollY>400);
  addEventListener('scroll',rolou,{passive:true});rolou();
  const alvos=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('on');o.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
    alvos.forEach(e=>o.observe(e));
  }else alvos.forEach(e=>e.classList.add('on'));
  /* vídeos: tocam sempre que aparecem; se o aparelho bloquear, o primeiro toque libera */
  const vs=[...document.querySelectorAll('video')];
  const toca=v=>{v.muted=true;const p=v.play();p&&p.catch(()=>{})};
  vs.forEach(v=>{toca(v);v.addEventListener('canplay',()=>v.paused&&toca(v))});
  if('IntersectionObserver' in window){const o=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting?toca(e.target):e.target.pause()),{threshold:.05});vs.forEach(v=>o.observe(v))}
  ['touchstart','click'].forEach(t=>addEventListener(t,()=>vs.forEach(v=>{const r=v.getBoundingClientRect();v.paused&&r.bottom>0&&r.top<innerHeight&&toca(v)}),{passive:true}));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)vs.forEach(v=>{const r=v.getBoundingClientRect();r.bottom>0&&r.top<innerHeight&&toca(v)})});
});
