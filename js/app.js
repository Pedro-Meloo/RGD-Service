
(()=>{
/* ====== CONFIGURAÇÃO ======
   WHATSAPP: número demonstrativo. Troque aqui (DDI+DDD+número, só dígitos) e todos os botões acompanham.
   FOTOS: fotos reais por item. Chave = id do serviço ou do trabalho, valor = lista de caminhos (até 3).
   Exemplo: FOTOS["t-solar-telhado"] = ["fotos/telhado-1.jpg","fotos/telhado-2.jpg"];
   Antes/depois do sofá: FOTOS["t-sofa-antes-depois"] = ["fotos/sofa-antes.jpg","fotos/sofa-depois.jpg"]. */
const WHATSAPP="5543998069415";
const EXTRA={"estofado-geral": [{"n": "Sof\u00e1 com rabiscos", "a": "img/img-02.jpg", "d": "img/img-03.jpg"}, {"n": "Cadeira", "a": "img/img-04.jpg", "d": "img/img-05.jpg"}, {"n": "Banco de carro", "a": "img/img-06.jpg", "d": "img/img-07.jpg"}, {"n": "Chaise", "a": "img/img-08.jpg", "d": "img/img-09.jpg"}, {"n": "Sof\u00e1 marrom", "a": "img/img-10.jpg", "d": "img/img-11.jpg"}, {"n": "Sof\u00e1 de veludo", "a": "img/img-12.jpg", "d": "img/img-13.jpg"}]};
const FOTOS={"estofado-geral":["img/img-14.jpg","img/img-15.jpg"],"solar-instalacao":["img/img-16.jpg","img/img-17.jpg","img/img-18.jpg","img/img-19.jpg","img/img-20.jpg","img/img-21.jpg","img/img-22.jpg"],"solar-manutencao":["img/img-23.jpg"],"piscina-bomba":["img/img-24.jpg"]};

const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOUCH=matchMedia('(hover: none)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const wa=m=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
const fone=d=>`+${d.slice(0,2)} ${d.slice(2,4)} ${d.slice(4,9)}-${d.slice(9)}`;
const CAT={solar:'Energia solar',estofado:'Estofados',piscina:'Piscinas'};
const WA_PATH="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";
const WA_ICON=`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${WA_PATH}"/></svg>`;
$$('.wa-path').forEach(p=>p.setAttribute('d',WA_PATH));
$$('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
$('#fone').textContent=fone(WHATSAPP);

/* ====== DADOS ====== */
const SERVICOS=[
 {id:'solar-instalacao',cat:'solar',scene:'solar',nome:'Instalação de energia solar',desc:'Instalação de sistemas e painéis solares.',texto:'Fazemos a instalação do sistema solar e dos painéis. Pelo WhatsApp, conte o tipo de imóvel e o que você pretende instalar. Com isso, preparamos o orçamento.'},
 {id:'solar-manutencao',split:true,cat:'solar',scene:'solarLimpeza',nome:'Manutenção de placas solares',desc:'Manutenção das placas, com a limpeza incluída.',texto:'Fazemos a manutenção das placas solares, e a limpeza está incluída. Conte onde está o sistema e há quanto tempo as placas não passam por manutenção para combinarmos a visita e o orçamento.'},
 {id:'estofado-geral',cat:'estofado',scene:'estofados',cmp:true,nome:'Limpeza de estofados em geral',desc:'Sofás, colchões, cadeiras, bancos de carro e outros estofados.',texto:'Limpamos estofados em geral: sofás, colchões, cadeiras, bancos de carro e outros. Diga qual é o estofado e envie uma foto para facilitar o orçamento. Deslize a seta para ver o antes e o depois de um sofá.'},
 {id:'piscina-bomba',cat:'piscina',scene:'bomba',nome:'Manutenção de bombas de piscina',desc:'Manutenção de bombas de piscina.',texto:'Fazemos a manutenção de bombas de piscina. Informe a marca e o modelo da bomba e o que está acontecendo para combinarmos a visita e o orçamento.'}
];


/* ====== CENAS (substitutas das fotos reais) ====== */
const sp=(x,y,s,c='#fff')=>`<path d="M${x} ${y-s}Q${x} ${y} ${x+s} ${y}Q${x} ${y} ${x} ${y+s}Q${x} ${y} ${x-s} ${y}Q${x} ${y} ${x} ${y-s}Z" fill="${c}"/>`;
let gid=0;
const bg=(a,b)=>{const g='g'+(++gid);return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><linearGradient id="${g}p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3C86FF"/><stop offset="1" stop-color="#0A1F4D"/></linearGradient></defs><rect width="400" height="300" fill="url(#${g})"/>`;};
const gp=()=>`url(#g${gid}p)`;
const panelRows=(rows,cols,w,h,gap)=>{let o='';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)o+=`<rect x="${c*(w+gap)}" y="${r*(h+gap)}" width="${w}" height="${h}" rx="4" fill="${gp()}" stroke="#fff" stroke-width="2"/><path d="M${c*(w+gap)+w/2} ${r*(h+gap)}v${h}M${c*(w+gap)} ${r*(h+gap)+h/2}h${w}" stroke="#fff" stroke-width="1" opacity=".45"/>`;return o;};
const sofaSvg=(body,seat,stain)=>`<g><rect x="78" y="104" width="244" height="92" rx="30" fill="${body}"/><rect x="40" y="150" width="62" height="84" rx="26" fill="${seat}"/><rect x="298" y="150" width="62" height="84" rx="26" fill="${seat}"/><rect x="66" y="168" width="268" height="62" rx="22" fill="${seat}"/><path d="M200 172v54" stroke="#0A1F4D" stroke-opacity=".18" stroke-width="2"/><rect x="62" y="236" width="14" height="22" rx="5" fill="#0A1F4D"/><rect x="324" y="236" width="14" height="22" rx="5" fill="#0A1F4D"/>${stain?'<ellipse cx="140" cy="196" rx="26" ry="12" fill="#5A4632" opacity=".55"/><ellipse cx="260" cy="120" rx="20" ry="9" fill="#5A4632" opacity=".5"/><ellipse cx="300" cy="200" rx="14" ry="7" fill="#5A4632" opacity=".5"/>':''}</g>`;
const acUnit=()=>`<rect x="62" y="64" width="276" height="92" rx="22" fill="#fff" stroke="#BFD0EA" stroke-width="3"/><rect x="84" y="124" width="232" height="10" rx="5" fill="#C9D8EE"/><rect x="84" y="140" width="232" height="4" rx="2" fill="#E2EBF7"/><circle cx="312" cy="92" r="5" fill="#FFC21A"/>`;
const SCENES={
 solar:()=>`${bg('#FFE7A0','#9CCBFF')}<circle cx="318" cy="72" r="46" fill="#FFC21A" opacity=".35"/><circle cx="318" cy="72" r="32" fill="#FFB400"/><path d="M0 300V196L400 118V300Z" fill="#8A93A8"/><path d="M0 300V232L400 156V300Z" fill="#6F788F"/><g transform="translate(58 150) skewY(-11)">${panelRows(2,4,66,44,6)}</g>`,
 solarLimpeza:()=>`${bg('#FFE7A0','#9CCBFF')}<g transform="translate(34 64) skewY(-8)">${panelRows(3,4,78,52,6)}</g><path d="M60 300L280 0h60L120 300Z" fill="#fff" opacity=".16"/>${sp(330,70,22,'#fff')}${sp(364,118,12,'#FFC21A')}${sp(40,48,12,'#fff')}`,
  estofados:()=>`${bg('#FFF1C9','#F4F7FF')}${sofaSvg('#0B2A6B','#1450D6',false)}${sp(336,78,24,'#FFC21A')}${sp(64,82,12,'#1D63E9')}${sp(372,140,10,'#fff')}`,
 bomba:()=>`${bg('#9FD8FF','#E6F5FF')}<path d="M0 226q50-18 100 0t100 0 100 0 100 0V300H0Z" fill="#4FA8FF" opacity=".55"/><path d="M0 250q50-18 100 0t100 0 100 0 100 0V300H0Z" fill="#1D63E9" opacity=".65"/><rect x="92" y="118" width="150" height="76" rx="18" fill="#1450D6"/><rect x="232" y="100" width="70" height="94" rx="16" fill="#2F7BFF"/><rect x="52" y="146" width="44" height="20" rx="7" fill="#fff"/><rect x="298" y="146" width="44" height="20" rx="7" fill="#fff"/><circle cx="267" cy="147" r="17" fill="#fff"/><path d="M108 138h110M108 156h110" stroke="#8FB4FF" stroke-width="5" stroke-linecap="round"/>${sp(336,70,20,'#FFC21A')}<circle cx="70" cy="96" r="9" fill="#fff" opacity=".8"/><circle cx="96" cy="72" r="6" fill="#fff" opacity=".8"/>`,
 sofa:()=>`${bg('#DCE5FF','#F4F7FF')}${sofaSvg('#1D63E9','#2F7BFF',false)}${sp(340,80,22,'#FFC21A')}${sp(66,76,12,'#1D63E9')}${sp(372,138,10,'#fff')}`,
 sofaAntes:()=>`${bg('#D9DCE6','#EEF0F5')}${sofaSvg('#7C7F8E','#8C8A90',true)}${sp(340,80,12,'#B9BDCB')}`,
 sofaDividido:()=>`${bg('#DCE5FF','#F4F7FF')}${sofaSvg('#1D63E9','#2F7BFF',false)}<clipPath id="cl"><rect x="0" y="0" width="200" height="300"/></clipPath><g clip-path="url(#cl)"><rect width="200" height="300" fill="#D9DCE6"/>${sofaSvg('#7C7F8E','#8C8A90',true)}</g><path d="M200 0v300" stroke="#fff" stroke-width="3"/>`,
 colchao:()=>`${bg('#DCE5FF','#F4F7FF')}<rect x="60" y="128" width="280" height="96" rx="20" fill="#fff" stroke="#BFD0EA" stroke-width="3"/><path d="M60 160h280M60 192h280" stroke="#C9D8EE" stroke-width="3"/><rect x="76" y="106" width="92" height="30" rx="14" fill="#2F7BFF"/><rect x="74" y="224" width="252" height="14" rx="6" fill="#0A1F4D" opacity=".25"/>${sp(330,84,22,'#FFC21A')}${sp(58,92,11,'#1D63E9')}`,
 cadeira:()=>`${bg('#DCE5FF','#F4F7FF')}<rect x="142" y="52" width="116" height="116" rx="22" fill="#1D63E9"/><rect x="120" y="160" width="160" height="46" rx="16" fill="#2F7BFF"/><path d="M138 206l-10 56M262 206l10 56M170 206v50M230 206v50" stroke="#0A1F4D" stroke-width="9" stroke-linecap="round"/>${sp(310,70,20,'#FFC21A')}${sp(90,96,11,'#1D63E9')}`
};
const scene=k=>(SCENES[k]||SCENES.sofa)();
const svgScene=k=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${scene(k)}</svg>`;

/* ====== FOTOS ====== */
function photo(it,slot,{badge=false,main=false,alt=''}={}){
  const src=(FOTOS[it.id]||[])[slot];
  const cls='photo'+(main?' main':'');
  if(src)return `<div class="${cls}" data-scene="${it.scene}"><img src="${src}" alt="${alt||it.nome}" loading="lazy" decoding="async">${it.split&&main?'<span class="sl sl-a">Antes</span><span class="sl sl-d">Depois</span>':''}</div>`;
  if(slot>0)return `<div class="photo empty"><span>Foto ${slot+1}</span></div>`;
  return `<div class="${cls}" role="img" aria-label="${alt||it.nome}">${svgScene(it.scene)}${badge?'<span class="badge">Foto real do trabalho entra aqui</span>':''}</div>`;
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-mtab]');if(!t)return;const m=t.closest('.s-media');m.querySelectorAll('[data-mtab]').forEach(b=>b.setAttribute('aria-selected',b===t));m.querySelectorAll('[data-pane]').forEach(p=>p.hidden=p.dataset.pane!==t.dataset.mtab)});
document.addEventListener('error',e=>{const im=e.target;if(im.tagName==='IMG'&&im.closest('[data-scene]')){const p=im.closest('[data-scene]');p.innerHTML=svgScene(p.dataset.scene)}},true);

/* ====== LEQUE ====== */
function Fan(root,items,onOpen){
  const stage=$('.stage',root),n=items.length,cards=[];
  const label=$('[data-label]',root),count=$('[data-count]',root);
  const st={opened:false,spread:false,pinned:false,focus:null};
  let W=0,stepS=30;
  items.forEach((it,i)=>{
    const b=document.createElement('button');
    b.type='button';b.className='card';b.dataset.i=i;
    b.setAttribute('aria-label',`${it.nome}. Abrir detalhes`);
    b.innerHTML=`<div class="ph">${(FOTOS[it.id]||[])[0]?`<img src="${FOTOS[it.id][0]}" alt="" loading="lazy" decoding="async">${it.cmp&&FOTOS[it.id][1]?`<img class="half" src="${FOTOS[it.id][1]}" alt="" loading="lazy" decoding="async"><span class="div"></span>`:''}`:svgScene(it.scene)}<span class="dim"></span></div><div class="cap"><span class="tag">${it.tipo||CAT[it.cat]}</span><b>${it.nome}</b></div>`;
    b.querySelector('.ph').dataset.scene=it.scene;
    stage.appendChild(b);cards.push(b);
  });
  function render(){
    W=stage.clientWidth;if(!W)return;
    const small=W<520;
    const cw=Math.round(clamp(W*(small?.44:.24),148,236)),ch=Math.round(cw*1.4);
    const rotS=small?3.4:4.2,rotC=rotS*.55,tm=(n-1)/2;
    const swing=r=>ch*1.1*Math.sin(Math.abs(r)*Math.PI/180);
    stepS=clamp((W/2-6-cw/2-swing(rotS*tm))/tm,14,cw*.74);
    const stepC=stepS*.42;
    stage.style.setProperty('--cw',cw+'px');stage.style.setProperty('--ch',ch+'px');
    stage.style.height=(ch+66)+'px';
    cards.forEach((el,i)=>{
      const t=i-tm;let x,y,r,s=1,z,dim=0,op=1;
      if(!st.opened){x=0;y=36;r=0;s=.9;z=i;op=0}
      else{
        z=50+Math.round(n-Math.abs(t)*2);
        if(!st.spread){x=t*stepC;r=t*rotC;y=t*t*2.5}
        else{
          x=t*stepS;r=t*rotS;y=t*t*(small?1.5:4);
          if(st.focus!=null){
            const d=i-st.focus;
            if(d===0){y-=small?18:28;r=0;s=small?1.1:1.08;z=200}
            else{x+=Math.sign(d)*cw*(small?.2:.34)/Math.sqrt(Math.abs(d));r+=Math.sign(d)*1.6;dim=Math.min(.32,.07*Math.abs(d));z=150-Math.abs(d)}
          }
        }
        const lim=Math.max(0,W/2-4-cw/2-swing(r));x=clamp(x,-lim,lim);
      }
      el.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${r.toFixed(2)}deg) scale(${s})`;
      el.style.zIndex=z;el.style.opacity=op;
      el.firstChild.lastChild.style.opacity=dim;
      el.classList.toggle('is-focus',st.spread&&st.focus===i);
      el.tabIndex=i===(st.focus??0)?0:-1;
    });
    const f=st.focus;
    label.textContent=f==null?(TOUCH?'Toque nas cartas para abrir o leque':'Passe o mouse sobre as cartas'):items[f].nome;
    count.textContent=f==null?`${n} cartas`:`${f+1} de ${n}`;
  }
  const setFocus=(i,pin=true)=>{st.opened=true;st.spread=true;st.pinned=st.pinned||pin;st.focus=clamp(i,0,n-1);render()};
  const open=(i,el)=>onOpen(i,el||cards[i]);
  /* entrada */
  const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();st.opened=true;if(!RM)cards.forEach((c,i)=>c.style.transitionDelay=i*70+'ms');render();setTimeout(()=>cards.forEach(c=>c.style.transitionDelay=''),1300)}},{threshold:.2});
  io.observe(stage);
  new ResizeObserver(()=>{cards.forEach(c=>c.style.transitionDelay='');render()}).observe(stage);
  /* ponteiro */
  let drag=null,suppress=false,last='mouse';
  stage.addEventListener('pointerdown',e=>{last=e.pointerType;if(e.pointerType!=='mouse')drag={x:e.clientX,f:st.focus??Math.floor(n/2),moved:false}});
  stage.addEventListener('pointermove',e=>{
    if(!st.opened)return;
    if(e.pointerType==='mouse'){
      const k=clamp(Math.round((e.clientX-stage.getBoundingClientRect().left-W/2)/stepS+(n-1)/2),0,n-1);
      if(!st.spread||st.focus!==k){st.spread=true;st.focus=k;render()}
    }else if(drag){
      const dx=e.clientX-drag.x;if(Math.abs(dx)>10)drag.moved=true;
      if(drag.moved){const k=clamp(drag.f-Math.round(dx/Math.max(stepS,24)),0,n-1);if(k!==st.focus||!st.spread)setFocus(k)}
    }
  });
  stage.addEventListener('pointerup',()=>{if(drag&&drag.moved)suppress=true;drag=null});
  stage.addEventListener('pointercancel',()=>{drag=null});
  stage.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!st.pinned){st.spread=false;st.focus=null;render()}});
  stage.addEventListener('click',e=>{
    const c=e.target.closest('.card');if(!c)return;
    if(suppress){suppress=false;return}
    const i=+c.dataset.i;
    if(e.detail===0)return open(i,c);
    if(last==='mouse')return open(st.focus??i,cards[st.focus??i]);
    if(!st.spread)setFocus(i);else if(st.focus===i)open(i,c);else setFocus(i);
  });
  /* teclado */
  stage.addEventListener('keydown',e=>{
    const k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!k)return;
    e.preventDefault();setFocus((st.focus??0)+k);cards[st.focus].focus({preventScroll:true});
  });
  stage.addEventListener('focusin',e=>{const c=e.target.closest('.card');if(c&&c.matches(':focus-visible')&&st.focus!==+c.dataset.i)setFocus(+c.dataset.i)});
  /* controles */
  const step=d=>setFocus(st.focus==null?(d>0?0:n-1):st.focus+d);
  $('[data-prev]',root).addEventListener('click',()=>step(-1));
  $('[data-next]',root).addEventListener('click',()=>step(1));
  $('[data-more]',root).addEventListener('click',()=>open(st.focus??0));
  render();
  return{focusCat:c=>setFocus(Math.max(0,items.findIndex(x=>x.cat===c)))};
}

/* ====== GAVETA DE DETALHES ====== */
const sheet=$('#sheet'),panel=$('#panel'),sbody=$('#sbody');
let cur=null;
const mobileSheet=()=>matchMedia('(max-width:760px)').matches;
function mediaHTML(kind,it){
  if(kind==='servico'&&!it.cmp&&(FOTOS[it.id]||[]).length<2)return `<div class="s-media">${photo(it,0,{main:true,badge:true,alt:it.nome})}</div>`;
  if(it.cmp){
    const a=(FOTOS[it.id]||[])[0],d=(FOTOS[it.id]||[])[1];
    const layer=(src,key)=>src?`<img src="${src}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`:svgScene(key);
    const ex=EXTRA[it.id]||[];
    const tabs=ex.length?`<div class="mtabs" role="tablist"><button type="button" role="tab" aria-selected="true" data-mtab="cmp">Antes e depois</button><button type="button" role="tab" aria-selected="false" data-mtab="gal">Mais fotos</button></div>`:'';
    const more=ex.length?`<div class="gal whole" role="group" aria-roledescription="carrossel" aria-label="Mais fotos de ${it.nome}" data-pane="gal" hidden><div class="track" tabindex="0" aria-label="Role para o lado para ver as outras fotos">${ex.map((p,n)=>`<div class="slide"><div class="pair${p.wide?' wide':''}"><figure><img src="${p.a}" alt="${p.n}, antes da limpeza" loading="lazy" decoding="async"><figcaption class="sl">Antes</figcaption></figure><figure><img src="${p.d}" alt="${p.n}, depois da limpeza" loading="lazy" decoding="async"><figcaption class="sl">Depois</figcaption></figure></div></div>`).join('')}</div><button class="gal-b prev" disabled type="button" data-gal="-1" aria-label="Foto anterior"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><button class="gal-b next" type="button" data-gal="1" aria-label="Próxima foto"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button><span class="gal-n" aria-live="polite">1 / ${ex.length}</span></div>`:'';
    return `<div class="s-media">${tabs}${more}<div class="cmp" data-pane="cmp" style="--pos:50%"><div class="layer" aria-hidden="true">${layer(d,'sofa')}<span class="lab" style="right:14px">Depois</span></div><div class="layer before" aria-hidden="true">${layer(a,'sofaAntes')}<span class="lab" style="left:14px">Antes</span></div><span class="line"></span><input type="range" min="0" max="100" value="50" aria-label="Deslize para comparar o antes e o depois"></div></div>`;
  }
  const fl=FOTOS[it.id]||[];
  if(fl.length>1)return `<div class="s-media"><div class="gal" role="group" aria-roledescription="carrossel" aria-label="Fotos de ${it.nome}"><div class="track" tabindex="0" aria-label="Role para o lado para ver as outras fotos">${fl.map((s,n)=>`<div class="slide"><img src="${s}" alt="${it.nome}, foto ${n+1} de ${fl.length}" loading="${n?'lazy':'eager'}" decoding="async"></div>`).join('')}</div><button class="gal-b prev" disabled type="button" data-gal="-1" aria-label="Foto anterior"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><button class="gal-b next" type="button" data-gal="1" aria-label="Próxima foto"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button><span class="gal-n" aria-live="polite">1 / ${fl.length}</span></div></div>`;
  const thumbs=[0,1,2].map(s=>`<button type="button" data-slot="${s}" aria-pressed="${s===0}" aria-label="Foto ${s+1}">${photo(it,s,{alt:it.nome+' foto '+(s+1)})}</button>`).join('');
  return `<div class="s-media"><div id="main-photo">${photo(it,0,{main:true,badge:true,alt:it.nome})}</div><div class="thumbs">${thumbs}</div></div>`;
}
function infoHTML(kind,it){
  const list=cur.list,i=cur.i;
  const msg=kind==='servico'?`Olá, RGD Service! Gostaria de solicitar atendimento para: ${it.nome}. Podem me passar mais informações e o orçamento?`:`Olá, RGD Service! Vi o trabalho "${it.nome}" e gostaria de solicitar um atendimento parecido. Podem me passar o orçamento?`;
  return `<div class="s-info"><span class="tag">${kind==='servico'?CAT[it.cat]:it.tipo+' · '+CAT[it.cat]}</span><h3 id="s-title">${it.nome}</h3>${kind==='servico'?`<p class="d">${it.desc}</p>`:''}<p class="t">${it.texto}</p><div class="s-actions"><a class="btn btn--wa btn--block" href="${wa(msg)}" target="_blank" rel="noopener">${WA_ICON}${kind==='servico'?'Solicitar atendimento':'Quero um atendimento como este'}</a></div><div class="s-nav"><button class="ic" data-step="-1" type="button" aria-label="Anterior"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><span>${i+1} de ${list.length}</span><button class="ic" data-step="1" type="button" aria-label="Próximo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button></div></div>`;
}
function renderSheet(anim){
  const it=cur.list[cur.i];
  sbody.classList.remove('in');
  sbody.innerHTML=mediaHTML(cur.kind,it)+infoHTML(cur.kind,it);
  if(anim){void sbody.offsetWidth;sbody.classList.add('in')}
}
function openSheet(kind,list,i,from){
  cur={kind,list,i,trigger:from};
  renderSheet(false);
  sheet.hidden=false;document.documentElement.classList.add('lock');
  panel.style.transition='none';panel.style.transform='';
  if(!RM){
    const fin=panel.getBoundingClientRect();
    if(mobileSheet())panel.style.transform=`translateY(${Math.min(120,innerHeight)}px)`;
    else if(from){const f=from.getBoundingClientRect(),s=clamp(f.width/fin.width,.2,1);panel.style.transform=`translate(${f.left+f.width/2-(fin.left+fin.width/2)}px,${f.top+f.height/2-(fin.top+fin.height/2)}px) scale(${s})`}
  }
  void panel.offsetWidth;
  panel.style.transition='transform .6s cubic-bezier(.22,1,.36,1),opacity .35s';
  requestAnimationFrame(()=>{sheet.classList.add('on');panel.style.transform='';$('.x',panel).focus({preventScroll:true})});
}
function closeSheet(){
  if(sheet.hidden)return;
  sheet.classList.remove('on');document.documentElement.classList.remove('lock');
  const t=cur&&cur.trigger;
  setTimeout(()=>{sheet.hidden=true;if(t&&t.isConnected)t.focus({preventScroll:true})},RM?0:380);
}
sheet.addEventListener('click',e=>{
  if(e.target.closest('[data-close]'))return closeSheet();
  const gb=e.target.closest('[data-gal]');
  if(gb){const t=$('.track',gb.parentNode);t.scrollBy({left:+gb.dataset.gal*t.clientWidth,behavior:RM?'auto':'smooth'});return}
  const s=e.target.closest('[data-step]');
  if(s){const n=cur.list.length;cur.i=(cur.i+ +s.dataset.step+n)%n;renderSheet(true);panel.scrollTop=0;return}
  const th=e.target.closest('.thumbs button[data-slot]');
  if(th){const slot=+th.dataset.slot,it=cur.list[cur.i];
    $$('.thumbs button',sheet).forEach(b=>b.setAttribute('aria-pressed',b===th));
    $('#main-photo').innerHTML=photo(it,slot,{main:true,badge:true,alt:it.nome+' foto '+(slot+1)})}
});
sheet.addEventListener('input',e=>{if(e.target.matches('.cmp input'))e.target.closest('.cmp').style.setProperty('--pos',e.target.value+'%')});
sheet.addEventListener('scroll',e=>{const t=e.target;if(!t.classList||!t.classList.contains('track'))return;const n=$('.gal-n',t.parentNode);const k=Math.round(t.scrollLeft/t.clientWidth);if(n)n.textContent=(k+1)+' / '+t.children.length;const pv=$('.gal-b.prev',t.parentNode),nx=$('.gal-b.next',t.parentNode);if(pv)pv.disabled=k<=0;if(nx)nx.disabled=k>=t.children.length-1},true);
document.addEventListener('keydown',e=>{
  if(sheet.hidden)return;
  if(e.key==='Escape')return closeSheet();
  if(e.key==='Tab'){const f=$$('a[href],button:not([disabled]),input,select',panel).filter(x=>x.offsetParent!==null);if(!f.length)return;
    const a=f[0],b=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();b.focus()}else if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus()}}
});

/* ====== INICIALIZAÇÃO ====== */
const fanS=Fan($('#fan-servicos'),SERVICOS,(i,el)=>openSheet('servico',SERVICOS,i,el));
$$('.area').forEach(b=>b.addEventListener('click',()=>{location.hash='servicos';setTimeout(()=>fanS.focusCat(b.dataset.cat),RM?0:350)}));

/* orçamento */
const svc=$('#svc');
svc.innerHTML='<option value="">Orçamento geral</option>'+Object.keys(CAT).map(c=>`<optgroup label="${CAT[c]}">${SERVICOS.filter(s=>s.cat===c).map(s=>`<option>${s.nome}</option>`).join('')}</optgroup>`).join('');
const qb=$('#quote-btn');
const upd=()=>{qb.href=wa(svc.value?`Olá, RGD Service! Gostaria de solicitar um orçamento para: ${svc.value}.`:'Olá, RGD Service! Gostaria de solicitar um orçamento.')};
svc.addEventListener('change',upd);upd();
$('#quote').addEventListener('submit',e=>e.preventDefault());
$('#copy').addEventListener('click',async()=>{
  const out=$('#copied');
  try{await navigator.clipboard.writeText(fone(WHATSAPP));out.textContent='Número copiado'}catch(_){out.textContent='Selecione e copie o número ao lado'}
  setTimeout(()=>out.textContent='',2500);
});


/* páginas: cada seção em uma página, escolhida pelo # do endereço */
const PAGES=['inicio','servicos','sobre','contato'];
const backSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
PAGES.slice(1).forEach(p=>{const w=$('#'+p+' .wrap');if(w)w.insertAdjacentHTML('afterbegin','<a class="back" href="#inicio">'+backSvg+'Voltar ao início</a>')});
const go=()=>{
  const p=PAGES.includes(location.hash.slice(1))?location.hash.slice(1):'inicio';
  $$('[data-page]').forEach(s=>{s.hidden=s.dataset.page!==p});
  $$('.nav a,.menu a').forEach(a=>{a.getAttribute('href')==='#'+p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  window.scrollTo({top:0,behavior:'auto'});
};
addEventListener('hashchange',go);go();

/* menu móvel */
const mb=$('#menu-btn'),menu=$('#menu');
mb.addEventListener('click',()=>{const o=menu.hidden;menu.hidden=!o;mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')});
$$('#menu a').forEach(a=>a.addEventListener('click',()=>{menu.hidden=true;mb.setAttribute('aria-expanded','false')}));

/* entrada na rolagem */
const rv=$$('[data-rv]');
if('IntersectionObserver'in window&&!RM){
  rv.forEach(el=>el.classList.add('rv'));
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.12});
  rv.forEach(el=>o.observe(el));
}
})();
