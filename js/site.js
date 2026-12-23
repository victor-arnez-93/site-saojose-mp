addEventListener('DOMContentLoaded',()=>{
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
  /* portfólio */
  const obras=$$('.obra');let vis=obras,n=0;
  $$('.filtros button').forEach(b=>b.onclick=()=>{
    $$('.filtros button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    const f=b.dataset.f;vis=obras.filter(o=>{const ok=f==='todos'||o.dataset.c===f;o.hidden=!ok;o.classList.remove('entra');if(ok){void o.offsetWidth;o.classList.add('entra')}return ok});
  });
  const d=$('#zoom'),im=$('#zoom img'),tx=$('#zoom p');
  const mostra=i=>{n=(i+vis.length)%vis.length;const o=vis[n],g=o.querySelector('img');im.src=g.src;im.alt=g.alt;tx.textContent=o.querySelector('b').textContent};
  obras.forEach(o=>o.onclick=()=>{mostra(vis.indexOf(o));d.showModal()});
  $('#fx').onclick=()=>d.close();$('#fa').onclick=()=>mostra(n-1);$('#fp').onclick=()=>mostra(n+1);
  d.onclick=e=>{if(e.target===d)d.close()};
  d.onkeydown=e=>{if(e.key==='ArrowLeft')mostra(n-1);if(e.key==='ArrowRight')mostra(n+1)};
  /* a porta escondida */
  const p=$('.parede'),av=$('.aviso p'),bt=$('#revela');let erros=0;
  const achou=()=>{p.classList.add('achou');av.textContent='Achou! Esta é a porta mimetizada: ela dá acesso ao corredor e, fechada, some no painel ripado. Projeto real, executado pela SJ na residência Max e Cris.';bt.hidden=true};
  p.onclick=e=>{if(p.classList.contains('achou'))return;const r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(x>.36&&x<.925&&y>.125)return achou();
    p.classList.remove('errou');void p.offsetWidth;p.classList.add('errou');av.textContent=++erros>1?'Olhe para a direita: uma linha fina corta as ripas de cima a baixo.':'Aí ainda é parede. Repare bem no encontro das ripas.'};
  bt.onclick=achou;
  /* armário que monta o pedido */
  const ns=$$('.nicho'),nome=$('#nome'),cid=$('#cidade'),pr=$('.previa'),zap=$('#envia');
  const monta=()=>{
    const a=ns.filter(x=>x.getAttribute('aria-pressed')==='true').map(x=>x.dataset.n);
    const l=a.length>1?a.slice(0,-1).join(', ')+' e '+a.at(-1):a[0];
    let m='Olá! Vim pelo site e quero um orçamento de móveis planejados'+(l?' para: '+l:'')+'.';
    if(nome.value.trim())m+=' Meu nome é '+nome.value.trim()+'.';
    if(cid.value.trim())m+=' O imóvel fica em '+cid.value.trim()+'.';
    pr.textContent=m;zap.href='https://wa.me/553892047837?text='+encodeURIComponent(m)};
  ns.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');monta()});
  nome.oninput=cid.oninput=monta;monta();
});
