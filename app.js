(() => {
  'use strict';
  const $=id=>document.getElementById(id),game=$('game'),board=$('board'),ctx=board.getContext('2d'),
    controls=$('controls'),page=$('page'),dialog=$('dialog'),toast=$('toast');
  const adventure=$('adventure'),encounter=$('encounter');
  const demo=new URLSearchParams(location.search).get('demo')==='carpa';
  const art={}, key='jade-rpg-v2', esc=t=>String(t).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
  const num=v=>Number(v).toLocaleString('pt-BR'), delta=n=>(n>0?'+':'')+num(n);
  const defaults=()=>({person:0,tab:0,city:0,speed:1,running:false,zoom:1,dx:0,dy:0,phase:0});
  const info=(a,b,bad=false)=>`<div class="info"><span>${esc(a)}</span><strong class="${bad?'loss':''}">${esc(b)}</strong></div>`;
  const button=(act,label,id='',cls='')=>`<button type="button" data-action="${act}" data-id="${esc(id)}" class="${cls}">${esc(label)}</button>`;
  const face=(p,large=false)=>p.young?`<span class="face lord ${large?'large':''}"></span>`:`<span class="face ${large?'large':''}" style="background-position:${(p.face%4)*100/3}% ${Math.floor(p.face/4)*100/3}%"></span>`;
  const newSeed=()=>'Vale-'+Math.random().toString(36).slice(2,10);
  let s=Life.start(demo?'Flor-12':newSeed()),u=defaults(),ready=false,dims,storage=true,timer,noticeTimer,drag=null,ignoreClick=false;
  function read(slot){
    if(demo)return null;
    try{
      const previous=JSON.parse(localStorage.getItem(slot));
      if(previous?.version===1&&previous.cities?.length===5&&previous.people&&previous.lands&&previous.logs){
        for(const p of previous.people)p.guard??=p.id===previous.chief?previous.soldiers:0;
        return Life.migrate(previous);
      }
    }catch{storage=false}
  }
  function save(slot=key){
    if(demo)return true;
    try{localStorage.setItem(slot,JSON.stringify(s));storage=true;return true}
    catch{storage=false;return false}
  }
  // A demonstração é transitória e não lê nem grava a campanha do navegador.
  if(demo){
    Life.begin(s,'fish');
    s.life.speed='max';
    Life.play(s,600);
    s.life.demo=true;
  }
  const previous=read(key);
  if(previous){s=previous;u.person=s.chief;u.city=s.home}

  const reading=()=>!!s.life&&!s.gameOver&&!u.govern;
  function draw(){
    if(reading())return;
    if(!ready)return;
    const w=game.clientWidth,h=game.clientHeight,dpr=Math.min(window.devicePixelRatio||1,2);
    if(board.width!==Math.round(w*dpr)||board.height!==Math.round(h*dpr)){
      board.width=Math.round(w*dpr);board.height=Math.round(h*dpr);
    }
    ctx.setTransform(dpr,0,0,dpr,0,0);
    dims=paint(ctx,w,h,s,u,art);
    page.style.top=dims.bar+'px';page.style.bottom=(h-dims.foot)+'px';
    const html=dims.hits.map(b=>`<button type="button" data-action="${b.action}" data-id="${b.id}" aria-label="${esc(b.label)}" title="${esc(b.label)}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px"></button>`).join('');
    if(controls._html!==html){
      controls._html=html;
      const focus=controls.contains(document.activeElement)?document.activeElement.dataset:null;
      controls.innerHTML=html;
      if(focus)Array.from(controls.children).find(b=>b.dataset.action===focus.action&&b.dataset.id===focus.id)?.focus({preventScroll:true});
    }
  }
  function message(text,bad=false){
    if(dialog.open){
      const n=$('notice');if(n){n.textContent=text;n.className='notice'+(bad?' bad':'')}
      return;
    }
    clearTimeout(noticeTimer);toast.textContent=text;toast.className=bad?'bad':'';toast.hidden=false;
    noticeTimer=setTimeout(()=>toast.hidden=true,3200);
  }
  function resetView(){u.zoom=1;u.dx=u.dy=0}
  function pause(){clearInterval(timer);clearTimeout(timer);u.running=false}
  function autoplay(){
    pause();
    if(s.gameOver)return;
    u.running=true;timer=setInterval(next,3600/u.speed);draw();
  }
  // Ao rodar o relógio, mantenha os botões embaixo do dedo e o foco do teclado.
  function sync(a,b){
    if(a.isEqualNode(b))return;
    if(a.nodeName!==b.nodeName){a.replaceWith(b.cloneNode(true));return}
    if(a.nodeType===3){a.nodeValue=b.nodeValue;return}
    for(const k of a.getAttributeNames())if(!b.hasAttribute(k))a.removeAttribute(k);
    for(const k of b.getAttributeNames())if(a.getAttribute(k)!==b.getAttribute(k))a.setAttribute(k,b.getAttribute(k));
    for(let i=0;i<b.childNodes.length;i++){
      if(a.childNodes[i])sync(a.childNodes[i],b.childNodes[i]);
      else a.appendChild(b.childNodes[i].cloneNode(true));
    }
    while(a.childNodes.length>b.childNodes.length)a.lastChild.remove();
  }
  function schedule(){
    const l=s.life;
    timer=setTimeout(clockPulse,l.speed==='max'?0:l.fast?95:(Life.resting(s)?500:1700)/l.speed);
  }
  function clockPulse(mode){
    if(!reading()||document.hidden||dialog.open||encounter.open||s.life.event||s.life.result){pause();render();return}
    const was=s.won,head=s.chief,l=s.life,fast=!!l.fast;
    const max=l.speed==='max';
    const count=mode==='one'?1:max?600:fast?Math.max(1,Math.round(Life.periods.length*l.speed)):1;
    if(!Life.play(s,count)){
      u.resume=!!(!max&&u.running&&l.event&&(!fast||l.fast)&&head===s.chief);
      pause();
    }
    complete(was,head);
    if(u.running)schedule();
  }
  function roll(){
    pause();
    if(!reading()||document.hidden||dialog.open||encounter.open||s.life.event||s.life.result)return;
    u.running=true;
    if(s.life.speed==='max'){clockPulse();return}
    schedule();render();
  }
  // O diálogo vive fora da área rolável do jogo e bloqueia o fundo até a resposta.
  function showEncounter(){
    const l=s.life;
    if(!reading()||(!l.event&&!l.result)){
      if(encounter.open)encounter.close();
      return;
    }
    pause();toast.hidden=true;
    const html=LifeView.question(s,u.resume);
    if(encounter.open&&encounter._html===html)return;
    encounter.innerHTML=encounter._html=html;
    if(!encounter.open)encounter.showModal();
    $('eventTitle').focus({preventScroll:true});
    encounter.scrollTop=0;
  }
  encounter.addEventListener('cancel',e=>{
    e.preventDefault();
    if(s.life?.result)execute('continue');
  });
  function contact(id){
    const b=Bonds.profile(s,id),p=Jade.find(s,id);
    if(!b)return;
    u.contact=id;u.contactResume=u.running;
    const rows=b.available?b.actions.map(x=>
      `<button class="conversation" data-action="talk" data-id="${esc(x.key)}" ${x.reason?'disabled':''}>
        <strong>${esc(x.label)}</strong><small>${esc(x.reason||x.hint)}</small></button>`).join(''):'';
    modal(p.name,`${LifeView.socialCard(s,id)}
      <h3>${esc(b.status)}${b.available?' · 1 período':''}</h3>
      ${b.memory?'<p class="recall">'+esc(b.memory)+'</p>':''}
      ${rows}
      <details><summary>Como funciona a opinião?</summary><p>Uma conversa por pessoa a cada dia. Com +30 de opinião, nasce uma amizade. Abaixo de −24, uma rivalidade. Os vínculos afetam a lealdade e podem gerar encontros.</p></details>`);
  }
  function modal(title,content){
    const wasRunning=u.running;
    pause();if(reading()&&wasRunning)render();else draw();toast.hidden=true;
    dialog.innerHTML=`<div class="dialog-title"><h2 id="title">${esc(title)}</h2>${button('close','×')}</div>${content}<div id="notice" role="status" class="notice"></div>`;
    dialog.querySelector('[data-action=close]').setAttribute('aria-label','Fechar');
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
  }
  function goal(){
    return `<div class="note">${s.won?'Vitória alcançada. A campanha pode continuar.':'Conquiste o apoio de 3 cidades e alcance Alma nascente com um membro da Casa.'}</div>
    ${info('Cidades aliadas',s.claims.length+' / 3')}${info('Alma nascente',s.people.some(p=>p.level>=3)?'Alcançada':'Em progresso')}`;
  }
  function cityPicks(){
    return `<div class="city-picks">${s.cities.map((c,i)=>button('city',(s.claims.includes(i)?'◆ ':'')+c.name,i,i===u.city?'active':'')).join('')}</div>`;
  }
  const landCount=id=>s.lands.filter(l=>l.manager===id).length;
  function choices(id){
    return s.people.map(p=>`<option value="${p.id}" ${p.id===id?'selected':''} ${landCount(p.id)>=2&&p.id!==id?'disabled':''}>${esc(p.name)} · ${landCount(p.id)}/2 · Gestão ${p.skill} · Lealdade ${p.loyalty}%</option>`).join('');
  }
  function world(){
    const i=u.city,c=s.cities[i],own=s.lands.filter(l=>l.city===i&&l.manager!==null).length;
    const strength=Jade.influence(s,i),opposition=Jade.opposition(s,i);
    return `<div class="map-area"><div class="map-holder">${worldMap(s,i)}</div>${cityPicks()}
      <div class="paper"><div class="spread"><h2>${esc(s.name)}</h2>${button('new','Novo mundo')}</div>${goal()}
      <small>Semente · ${esc(s.seed)}</small></div></div>
      <section class="paper" id="town"><div class="town-head"><h2>${esc(c.name)}</h2>${button('top','Mapa','','jump')}</div>
      <p>${i===s.home?'Sede da sua Casa · ':''}${num(c.civilians)} civis · ${own} ${own===1?"propriedade ativa":"propriedades ativas"}</p>
      ${c.houses.map(h=>`<div class="member">${face(h)}<div><strong>${esc(h.name)}</strong><small>${esc(h.leader)} · ${h.soldiers} soldados</small></div><b>${h.power}</b></div>`).join('')}
      <h3>Conselho local</h3>${info('Sua influência',strength)}${info('Maior rival',opposition)}
      <small>Aumente a influência com tropas, cultivo e imóveis.</small>
      <p>Relíquia · <b>${esc(c.relic)}</b><br>+8 Qi por estação após a aliança.</p>
      ${s.claims.includes(i)?'<div class="note">Esta cidade já apoia sua Casa.</div>':!own?button('build','Construir na cidade','','primary full'):button('claim','Disputar apoio · '+Jade.cost(s,i)+' ouro','','primary full')}
      ${button('tab','Visitar mercado',3,'full')}</section>`;
  }
  function balances(){
    const p=Eco.plan(s);
    return `<h3>Previsão por estação</h3>${[['Ouro','gold'],['Comida','food'],['Kits','kits'],['Qi','qi']].map(([name,k])=>{
      const change=k==='qi'?Jade.flow(s):p[k];
      return info(name,num(s[k])+'  ('+delta(change)+')',change<0);
    }).join('')}<small>Os saldos já incluem o consumo e o soldo das tropas. A orientação usa o Qi disponível.</small>`;
  }
  function domains(){
    const e=Eco.plan(s);
    const available=Jade.find(s,u.commander)||s.people.find(p=>p.guard<Eco.limit(s,p.id));
    const commanders=selected=>s.people.map(p=>`<option value="${p.id}" ${p.id===selected?'selected':''}>${esc(p.name)} · ${p.guard}/${Eco.limit(s,p.id)} · ${p.loyalty}%</option>`).join('');
    const excess=s.people.filter(p=>p.guard>Eco.limit(s,p.id));
    return `<section class="paper"><div class="spread"><h2>Domínios da Casa</h2><div class="actions tools">${button('guard','Guarda','','jump')}${button('build','Construir','','primary')}</div></div>
      <p>Cada pessoa pode gerir dois bens. Escolha alguém leal.</p>
      ${s.lands.map((l,i)=>{
        const m=Jade.find(s,l.manager);
        return `<div class="line"><div><strong>${Eco.buildings[l.type].name}${l.type==='barracks'?' · Nv. '+(l.level||1):''}</strong> · ${esc(s.cities[l.city].name)}
          <small class="${!m||m.loyalty<45?'loss':''}">${m?esc(m.name)+' · Gestão '+m.skill+' · Lealdade '+m.loyalty+'%':'Sem gestor'}</small>
          ${l.type==='barracks'&&m?button('upgrade','+250 vagas · '+Eco.upgradeCost(l)+' ouro',i,'full'):''}</div>${button('manage','Delegar',i)}</div>`;
      }).join('')}
      <h3>Relíquias da Casa</h3>
      ${s.claims.length?s.claims.map(i=>info(s.cities[i].relic,'+8 Qi')).join(''):'<p>Conquiste o apoio de uma cidade para receber sua relíquia.</p>'}
      ${button('tab','Ver cidades',1,'full')}</section>
      <section class="paper" id="guard"><div class="town-head"><h2>Guarda da Casa</h2>${button('top','Bens','','jump')}</div>
      ${info('Soldados',s.soldiers+' / '+e.capacity)}${info('Moral',s.morale+'%',s.morale<50)}
      ${info('Avarias',s.broken,s.broken>0)}${info('Forjas',e.repair+' kits por estação')}
      ${info('Força efetiva',Math.round(Eco.strength(s)))}
      <p>Por soldado, reserve 1 ouro e 1 comida por estação. A forja repõe equipamentos.</p>
      <label for="commander">Comandante · soldados / limite · lealdade</label>
      <select id="commander">${commanders(available?.id??s.chief)}</select>
      <div class="actions">${button('enlist','Dispensar 50',-50)}${button('enlist','Recrutar 50',50,'primary')}</div>
      <small>Recrutar custa 150 de ouro e 50 kits. Dispensar não reembolsa. Cada quartel acrescenta 250 vagas à Casa e ao comando do seu gestor.</small>
      ${excess.map(p=>`<p class="loss">${esc(p.name)} tem ${p.guard-Eco.limit(s,p.id)} soldados acima do limite. Eles consomem recursos e não lutam. Transfira o excedente ou atribua um quartel.</p>`).join('')}
      ${s.people.length>1?`<label for="recipient">Transferir do comandante selecionado para</label>
        <select id="recipient">${commanders(Jade.find(s,u.recipient)?.id??s.people.find(p=>p.id!==(available?.id??s.chief))?.id)}</select>
        ${button('transfer','Transferir 50 soldados','','full')}`:''}
      <small>Abaixo de 70 de lealdade, a guarda perde força. Quem abandona a Casa leva seus soldados.</small><hr>${balances()}</section>`;
  }
  function market(){
    const c=s.cities[u.city];
    return `<section class="paper"><h2>Mercado de ${esc(c.name)}</h2><p>As outras Casas compram aqui. Quanto menos estoque, maior o preço.</p>
      ${cityPicks()}
      ${['food','kits'].map((r,i)=>{
        const cost=Eco.price(s,u.city,r);
        return `<hr><h3>${i?'Kits de equipamento':'Comida'}</h3>
          ${info('Na cidade',num(c[r]))}${info('Na sua Casa',num(s[r]))}
          <div class="actions">${button('buy','Comprar 50 · '+cost.buy*50+' ouro',r,'primary')}${button('sell',cost.sell?'Vender 50 · '+cost.sell*50+' ouro':'Sem compradores',r)}</div>`;
      }).join('')}
      <small>${u.city===s.home?'Sem frete na sede.':'Frete de 1 ouro por unidade já incluído.'} Preços por lote. A entrega é imediata.</small></section>
      <section class="paper"><h2>Tesouro</h2>${balances()}<hr>${info('Caixa do mercado',num(c.purse)+' ouro')}
      ${button('tab','Ver domínios',2,'full')}</section>`;
  }
  function render(reset=false){
    if(!ready)return;
    const story=reading();
    adventure.hidden=!story;board.hidden=controls.hidden=story;
    if(story){
      page.hidden=true;
      adventure.dataset.period=s.life.period;
      const html=LifeView.render(s,u.chapter||'journey',u.running);
      if(!reset&&adventure.firstChild){
        const tree=adventure.cloneNode(false);tree.innerHTML=html;sync(adventure,tree);
      }else adventure.innerHTML=html;
      if(reset){
        const scroll=adventure.querySelector('.branch-scroll'),self=scroll?.querySelector('.self');
        if(self){
          scroll.scrollLeft=self.offsetLeft-scroll.clientWidth/2;
          scroll.scrollTop=self.offsetTop-scroll.clientHeight/2;
        }
      }
      showEncounter();return;
    }
    adventure.innerHTML='';showEncounter();
    draw();page.hidden=u.tab===0||s.gameOver;
    if(!page.hidden){
      const y=reset?0:page.scrollTop;
      page.innerHTML='<div class="page-body">'+[null,world,domains,market][u.tab]()+'</div>';
      page.scrollTop=y;
    }else page.innerHTML='';
  }
  function personPanel(){
    const p=Jade.find(s,u.person),member=p.id!==s.chief,m=Jade.find(s,p.parent);
    modal(p.name,`<div class="member">${face(p,true)}<div><strong>${Jade.levels[p.level]} · ${p.progress}%</strong>
      <small>${p.age} anos · ${Jade.elements[p.element]}<br>${m?'Mestre · '+esc(m.name):'Chefia da '+esc(s.name)}</small></div></div>
      <div class="ledger">${[['Talento',p.talent],['Lealdade',p.loyalty+'%'],['Gestão',p.skill],['Propriedades',landCount(p.id)+'/2']].map(([t,v])=>`<div><small>${t}</small><b>${v}</b></div>`).join('')}</div>
      ${s.life&&member?button('social','Ver relação e conversar',p.id,'primary full'):''}
      ${info('Soldados sob comando',p.guard+' / '+Eco.limit(s,p.id))}
      ${member?`<h3>Fluxo de Qi</h3>${[['guide','Orientar','−8 Qi · +7 cultivo e +2 lealdade'],['free','Autonomia',p.level?'Contribui com 3 Qi por estação':'Cultivo independente'],['take','Exigir','+10 Qi · −9 lealdade e sem treino']].map(([id,t,d])=>`<button class="choice ${p.mode===id?'active':''}" data-action="${id}">${t}<small>${d}</small></button>`).join('')}
      <small>Abaixo de 20 de lealdade, o membro parte com a própria guarda. Ao subir de estágio, quem recebe orientação volta à autonomia.</small>
      <div class="actions">${button('gift','Presentear · 80 ouro')}${button('heir',p.id===s.heir?'Sucessor escolhido':'Nomear sucessor')}</div>`:
      `<p>A chefia só progride ao cultivar. O limite de vida nesta etapa é ${p.level===4?'infinito':Jade.lives[p.level]+' anos'}. Indique um sucessor entre os discípulos com Fundação e lealdade de pelo menos 50.</p>
      ${info('Sucessão',Jade.find(s,s.heir)?.name||'Automática')}`}
      <hr>${info('Discípulos diretos',Jade.children(s,p.id).length+' / 3')}
      ${button('join','Admitir discípulo · 180 ouro','','full')}${button('train','Cultivar · 40 Qi','','primary full')}`);
  }
  function buildPanel(){
    modal('Nova propriedade',`<form id="works">
      <label for="place">Cidade</label><select id="place">${s.cities.map((c,i)=>`<option value="${i}" ${u.city===i?'selected':''}>${esc(c.name)}</option>`).join('')}</select>
      <label for="owner">Responsável</label><select required id="owner">${choices(null)}</select>
      <h3>Construção</h3>${Object.entries(Eco.buildings).map(([k,b])=>`<button class="choice" data-action="construct" data-id="${k}" type="button"><span>${b.name}<small>${b.desc}</small></span><strong>${b.cost}</strong></button>`).join('')}
      ${info('Ouro disponível',num(s.gold))}</form>`);
  }
  function menu(){
    if(demo){
      modal('Demonstração',`<p>Esta partida é temporária. Sua história principal continua guardada.</p>
        ${button('homeGame','Abrir meu jogo','','primary full')}
        ${button('again','Repetir a discussão','','full')}
        ${button('close','Continuar teste','','full')}`);
      return;
    }
    if(reading()){
      const l=s.life;
      modal(s.name,`<p>${esc(Life.hero(s))} · ${l.age} anos · ${Life.time(s)}</p>
        <p>${Life.day(s)} · 360 dias por ano</p>
        <p>Toque numa atividade para manter o foco. Ele se repete até você trocar ou tirar. Use − e + para mudar o ritmo. <b>Próximo evento</b> ativa Máx e para direto na próxima decisão. Toque em ▶ para repetir.</p>
        <p>Pratique de manhã, ao meio-dia, à tarde e ao pôr do sol. À noite e de madrugada, o descanso é automático.</p>
        <p>O símbolo no retrato mostra o foco de cada pessoa. O ponto verde indica quem pode conversar agora. Toque em um retrato e escolha <b>Aproximar-se</b> para fortalecer o vínculo todos os dias.</p>
        <p>Quem pratica o mesmo ofício pode convidar você. Em uma discussão, tome partido ou tente uma trégua. Em <b>Diário</b>, abra <b>Na Casa</b> para ver os encontros dos outros membros.</p>
        <p>${Life.adult(s)?'Em Governar, administre a Casa. A economia muda a cada 90 dias.':'Aos 12, novas atividades. Aos 18, você assume a Casa.'}</p>
        <small>${storage?'Salvo neste navegador':'Salvamento indisponível'} · ${esc(s.seed)}</small>
        ${button('close','Continuar','','primary full')}
        <div class="actions">${button('checkpoint','Guardar cópia')}${button('restore','Recuperar cópia')}</div>
        ${button('new','Nova história','','full')}
        ${read('jade-v1')?button('v1','Abrir campanha anterior','','full'):''}`);
      return;
    }
    modal(s.name,`${goal()}<p>Semente <b>${esc(s.seed)}</b> · ${s.people.length} membros · ${s.generation}ª geração</p>
      ${s.life?button('journey','Voltar ao dia','','primary full'):button('step','Avançar uma estação','','primary full')}
      <div class="actions">${button('help','Como jogar')}${button('log','Crônica')}${button('roster','Membros')}</div>
      <hr><small>${storage?'A campanha é salva automaticamente neste navegador.':'Armazenamento local indisponível. Esta partida ficará na memória da aba.'}</small>
      <div class="actions">${button('checkpoint','Guardar cópia')}${button('restore','Recuperar cópia')}</div>
      ${button('new','Nova história','','full')}${button('close','Continuar partida','','full')}`);
  }
  function newGame(){
    modal('Nova história',`<form id="creation">
      <div class="drawHouse" id="drawHouse"></div>
      ${button('reroll','Sortear outra Casa','','full')}
      <label for="name">Nome da Casa, opcional</label><input id="name" maxlength="22" placeholder="Usar nome sorteado" autocomplete="off">
      <label for="seed">Semente do mundo</label><input id="seed" required maxlength="32" autocomplete="off" value="${newSeed()}">
      <p>A mesma semente recria a Casa e o mundo.</p>
      <small>A partida atual substitui a cópia de reserva local. Você poderá recuperá-la pelo menu se o armazenamento estiver disponível.</small>
      <button type="submit" class="primary full">Gerar mundo e jogar</button></form>`);
    $('seed').addEventListener('input',previewHouse);
    $('name').addEventListener('input',previewHouse);
    previewHouse();
  }
  function previewHouse(){
    const seed=$('seed').value.trim();
    if(!seed){$('drawHouse').textContent='Escolha uma semente.';return}
    const h=Jade.household(seed,$('name').value);
    $('drawHouse').innerHTML='<strong>'+esc(h.name)+'</strong><div>'+h.people.map(p=>face(p)).join('')+'</div>'+
      '<small>'+esc(h.cities[h.home].name)+' · '+h.people.length+' membros e você</small>';
  }
  function help(){
    modal('Como jogar',`${goal()}<h3>Primeira estação</h3><p>Selecione o chefe e cultive até alcançar Alma nascente. Em Domínios, recrute 50 soldados. Visite o Mundo e escolha outra cidade para construir um entreposto. Compare a sua influência com as Casas rivais antes de disputar apoio.</p>
      <h3>Linhagem</h3><p>Toque em um retrato para selecioná-lo e novamente para abrir as decisões. Arraste a árvore para explorar os ramos. A linha verde indica orientação e a vermelha indica cobrança. Use a roda do mouse ou dois dedos para ampliar.</p>
      <h3>Tempo e sucessão</h3><p>${s.life?'Em Meu dia, 90 dias formam uma estação.':'Use o triângulo para iniciar o relógio.'} Quatro estações formam um ano. Cultive para prolongar a vida da chefia. Se ela morrer, a Casa precisará de um sucessor leal com Fundação. Os bens vagos ficam inativos até a nova nomeação.</p>
      <h3>Rivais e tropas</h3><p>Ouro paga soldos e construções. Acumule comida e kits para evitar deserções e avarias. O comércio é feito em lotes de 50. Aliar uma cidade concede sua relíquia e fortalece a próxima disputa.</p>${button('close','Entendi','','full primary')}`);
  }
  function complete(oldWin,oldChief){
    Jade.checkWin(s);
    if(oldChief!==s.chief||!Jade.find(s,u.person)){u.person=s.chief;resetView()}
    if(s.gameOver){pause();u.tab=0}
    save();render();
    if(reading()&&s.life.event)return;
    if(!oldWin&&s.won)modal('A Casa ascendeu',`<p>Você garantiu o apoio de três cidades e alcançou a Alma nascente em ${Jade.date(s.turn)}. Sua história pode continuar nas demais cidades.</p>${button('close','Continuar','','primary full')}${button('new','Novo mundo','','full')}`);
    else if(!s.gameOver&&oldChief!==s.chief&&(!s.life||Life.adult(s)))modal('Uma nova geração',`<p>${esc(Jade.chief(s).name)} assumiu a chefia. Visite os domínios para atribuir gestores aos bens vagos.</p>${button(reading()?'nextDomains':'tab','Ver domínios',2,'primary full')}`);
  }
  function next(){
    if(s.gameOver)return;
    const prev=s.won,old=s.chief;
    Jade.turn(s);complete(prev,old);
  }
  function execute(a,id=''){
    if(encounter.open&&!['choose','continue'].includes(a))return;
    const n=Number(id),was=s.won,head=s.chief;
    let result;
    if(demo&&(a==='homeGame'||a==='new')){location.assign(location.pathname);return}
    if(demo&&a==='again'){location.reload();return}
    if(a==='v1'){
      const old=read('jade-v1');if(!old||!save(key+'-copy'))return message('Não foi possível guardar a história.',true);
      s=old;u=defaults();u.person=s.chief;dialog.close();save();render(true);return;
    }
    if(['journey','skills','memories','govern'].includes(a)&&s.life&&!s.gameOver){
      if(a==='govern'&&!Life.adult(s))return;
      if(a==='govern'&&(s.life.event||s.life.result)){message('Conclua o encontro em Meu dia.');return}
      pause();if(dialog.open)dialog.close();
      toast.hidden=true;u.govern=a==='govern';u.chapter=u.govern?'journey':a;
      render(true);return;
    }
    if(a==='nextDomains'&&reading()&&Life.adult(s)){u.tab=2;execute('govern');return}
    if(a==='social'&&s.life&&Life.adult(s)){
      dialog.close();u.govern=false;u.chapter='journey';render(true);contact(n);return;
    }
    if(reading()&&(!u.chapter||u.chapter==='journey')){
      const l=s.life;
      switch(a){
        case 'choose':
          if(!Life.choose(s,n))return;
          pause();complete(was,head);return;
        case 'continue':{
          const fast=!!l.fast,resume=u.resume&&l.speed!=='max';
          if(!Life.next(s))return;
          u.resume=false;
          if(encounter.open)encounter.close();
          save();
          if(resume&&(!fast||l.fast))roll();else render();
          return;
        }
        case 'person':contact(n);return;
        case 'approach':
          if(n!==u.contact||!Life.approach(s,n))return;
          dialog.close();save();roll();return;
        case 'talk':
          if(!Life.talk(s,u.contact,id))return;
          u.resume=u.contactResume;dialog.close();complete(was,head);return;
        case 'slower':case 'faster':{
          const value=Life.speeds[Life.speeds.indexOf(l.speed)+(a==='slower'?-1:1)];
          if(value==='max'){execute('max');return}
          if(value){l.speed=value;save();if(u.running)roll();else render()}
          return;
        }
        case 'max':
          l.speed='max';l.fast=0;roll();return;
        case 'clock':
          if(u.running){pause();render()}else roll();
          return;
        case 'onePeriod':pause();clockPulse('one');return;
        case 'begin':
          if(Life.begin(s,id)){toast.hidden=true;save();roll()}
          return;
        case 'cancelTask':
          if(Life.cancel(s)){pause();save();render()}
          return;
        case 'days':
          modal('Avançar dias',`<p>${Life.day(s)} · ${Life.time(s)}</p>
            <p>${l.target!=null?'A aproximação com '+esc(Jade.find(s,l.target).name)+' continua.':l.focus?'O foco em '+Life.skills[l.focus][0]+' continua.':'Você está sem foco.'} O avanço para nos encontros e na mudança de estação.</p>
            ${[1,7,30,90].map(k=>button('skip',k===90?'Até a próxima estação':k===1?'1 dia':k+' dias',k,'full')).join('')}`);
          return;
        case 'skip':
          if(!Life.runDays(s,n))return;
          dialog.close();save();roll();return;
      }
    }
    if(reading()&&!['menu','close','new','reroll','checkpoint','restore','swap'].includes(a))return;
    if(s.life&&['step','speed','play'].includes(a))return;
    if(a==='close'){dialog.close();return}
    if(a==='menu'){menu();return}
    if(a==='new'){newGame();return}
    if(a==='reroll'){$('seed').value=newSeed();previewHouse();return}
    if(a==='help'){help();return}
    if(a==='balances'){modal('Recursos da Casa',balances()+goal()+button('tab','Ver domínios',2,'full primary'));return}
    if(a==='log'){modal('Crônica da Casa',s.logs.map(x=>`<div class="line"><div><small>${Jade.date(x.turn)}</small>${esc(x.text)}</div></div>`).join(''));return}
    if(a==='checkpoint'){message(save(key+'-copy')?'Cópia guardada neste navegador.':'Não foi possível salvar aqui.',!storage);return}
    if(a==='restore'){
      const alt=read(key+'-copy');
      if(!alt){message('Nenhuma cópia disponível neste navegador.',true);return}
      modal('Recuperar a cópia?',`<p>${esc(alt.name)} · ${alt.life?alt.life.age+' anos · '+Life.time(alt):Jade.date(alt.turn)}. A cópia e a campanha ativa serão trocadas.</p>${button('swap','Recuperar','','primary full')}`);return;
    }
    if(a==='swap'){
      const alt=read(key+'-copy');
      if(!alt||!save(key+'-copy')){message('Não foi possível trocar as partidas.',true);return}
      s=alt;u=defaults();u.person=s.chief;dialog.close();save();render(true);return;
    }
    if(a==='roster'){modal('Membros',s.people.map(p=>`<button data-action="inspect" data-id="${p.id}" class="choice">${face(p)}${esc(p.name)}<small>${Jade.levels[p.level]}</small></button>`).join(''));return}
    if(s.gameOver){message('A linhagem terminou. Abra o menu para criar outro mundo.');return}
    switch(a){
      case 'tab':if(dialog.open)dialog.close();u.tab=n;render(true);return;
      case 'play':if(u.running){pause();draw()}else autoplay();return;
      case 'speed':u.speed=n;if(u.running)autoplay();else draw();return;
      case 'step':if(dialog.open)dialog.close();pause();next();return;
      case 'select':
        if(u.person===n)personPanel();else{u.person=n;draw()}return;
      case 'inspect':u.person=n;u.tab=0;render();personPanel();return;
      case 'person':personPanel();return;
      case 'center':resetView();draw();return;
      case 'in':case 'out':u.zoom=Math.min(2,Math.max(.52,u.zoom*(a==='in'?1.16:1/1.16)));draw();return;
      case 'top':page.scrollTop=0;return;
      case 'guard':$('guard')?.scrollIntoView({block:'start'});return;
      case 'city':u.city=n;render();
        if(u.tab===1&&game.clientWidth<800&&!(game.clientWidth>=520&&game.clientHeight<606))
          $('town')?.scrollIntoView({block:'start'});
        return;
      case 'build':buildPanel();return;
      case 'construct':{
        if($('owner').selectedIndex<0||!$('owner').value){message('Todos os membros já administram dois bens.',true);return}
        const c=Number($('place').value);
        result=Eco.build(s,id,Number($('owner').value),c);if(result.ok)u.city=c;break;
      }
      case 'manage':{
        const l=s.lands[n];
        modal('Delegar · '+Eco.buildings[l.type].name,`<p>${esc(s.cities[l.city].name)} · ${Eco.buildings[l.type].desc}</p><label for="manager">Escolha um responsável</label><select id="manager">${choices(l.manager)}</select><p>Cada membro pode gerir dois bens. Abaixo de 70 de lealdade, parte da produção fica retida.</p>${button('assign','Confirmar responsável',n,'primary full')}`);return;
      }
      case 'assign':if(!$('manager').value){message('Não há ninguém disponível.',true);return}
        result=Eco.assign(s,n,Number($('manager').value));break;
      case 'upgrade':result=Eco.upgrade(s,n);break;
      case 'enlist':result=Eco.enlist(s,n,Number($('commander').value));break;
      case 'transfer':result=Eco.transfer(s,Number($('commander').value),Number($('recipient').value));break;
      case 'buy':case 'sell':result=Eco.trade(s,u.city,id,a==='buy'?50:-50);break;
      case 'claim':result=Jade.campaign(s,u.city);break;
      default:result=Jade.act(s,u.person,a);
    }
    if(!result.ok){message(result.msg,true);return}
    if(dialog.open)dialog.close();
    if(a==='join'&&s.life)Bonds.ensure(s);
    Jade.log(s,result.msg);complete(was,head);
    if(!dialog.open)message(result.msg);
  }
  document.addEventListener('click',e=>{
    const target=e.target.closest('[data-action]');
    if(!target)return;
    if(ignoreClick&&controls.contains(target)&&e.detail){ignoreClick=false;return}
    execute(target.dataset.action,target.dataset.id);
  });
  document.addEventListener('focusin',e=>{
    if(e.target.tagName==='SELECT'&&u.running){pause();draw()}
  });
  document.addEventListener('change',e=>{
    if(['commander','recipient'].includes(e.target.id))u[e.target.id]=Number(e.target.value);
  });
  document.addEventListener('submit',e=>{
    e.preventDefault();
    if(e.target.id!=='creation')return;
    const seed=$('seed').value.trim();
    if(!seed){message('Digite uma semente.',true);return}
    save(key+'-copy');s=Life.start(seed,$('name').value);u=defaults();
    dialog.close();save();render(true);
  });
  document.addEventListener('keydown',e=>{
    if(e.target.closest('g[data-action]')&&['Enter',' '].includes(e.key)){
      e.preventDefault();execute('city',e.target.closest('g').dataset.id);return;
    }
    if(dialog.open||encounter.open||e.target.closest('button,input,select'))return;
    if(s.life&&e.key==='Escape'){menu();return}
    if(s.life){
      if(reading()&&(!u.chapter||u.chapter==='journey')&&!s.life.result&&!s.life.event){
        const act=({' ':'clock','+':'faster','-':'slower',ArrowRight:'onePeriod'})[e.key];
        if(act){e.preventDefault();execute(act)}
      }
      return;
    }
    if(e.key===' '){e.preventDefault();execute('play')}
    if(e.key==='ArrowRight'){e.preventDefault();execute('step')}
    if(e.key==='Escape')menu();
  });
  const pointers=new Map();
  function gesture(){
    const [a,b=a]=pointers.values();
    const {left,top}=game.getBoundingClientRect();
    return {x:(a.x+b.x)/2-left-dims.mainRight/2,y:(a.y+b.y)/2-top-(dims.bar+dims.yEnd)/2,
      span:Math.hypot(a.x-b.x,a.y-b.y),dx:u.dx,dy:u.dy,zoom:u.zoom};
  }
  controls.addEventListener('pointerdown',e=>{
    if(!pointers.size)ignoreClick=false;
    if(!dims||s.gameOver||u.tab!==0||pointers.size>=2)return;
    const {left,top}=game.getBoundingClientRect();
    if(e.clientY-top<dims.bar||e.clientY-top>dims.yEnd||e.clientX-left>dims.mainRight)return;
    if(['in','out','center'].includes(e.target.dataset?.action))return;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    drag=gesture();
    if(pointers.size>1)ignoreClick=true;
  });
  window.addEventListener('pointermove',e=>{
    if(!drag||!pointers.has(e.pointerId))return;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const now=gesture();
    if(pointers.size>1){
      u.zoom=Math.min(2,Math.max(.52,drag.zoom*now.span/Math.max(1,drag.span)));
      u.dx=now.x-(drag.x-drag.dx)*u.zoom/drag.zoom;
      u.dy=now.y-(drag.y-drag.dy)*u.zoom/drag.zoom;
      ignoreClick=true;
    }else{
      const dx=now.x-drag.x,dy=now.y-drag.y;
      if(!ignoreClick&&Math.hypot(dx,dy)<7)return;
      u.dx=drag.dx+dx;u.dy=drag.dy+dy;ignoreClick=true;
    }
    if(!controls.hasPointerCapture?.(e.pointerId))controls.setPointerCapture?.(e.pointerId);
    draw();
  });
  for(const ev of ['pointerup','pointercancel'])window.addEventListener(ev,e=>{
    if(!pointers.delete(e.pointerId))return;
    drag=pointers.size?gesture():null;
  });
  controls.addEventListener('wheel',e=>{
    if(u.tab===0&&!s.gameOver&&game.clientHeight<=window.innerHeight+2){
      e.preventDefault();execute(e.deltaY<0?'in':'out');
    }
  },{passive:false});
  function cancelGesture(){pointers.clear();drag=null;ignoreClick=false}
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelGesture();pause();render()}});
  function resizeGame(){cancelGesture();draw()}
  window.addEventListener('resize',resizeGame);
  if(window.ResizeObserver)new ResizeObserver(resizeGame).observe(game);
  function load(url){
    return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=url});
  }
  Promise.all([load('assets/retratos.webp'),load('assets/vale.webp'),load('assets/yun.webp')]).then(([faces,bg,yun])=>{
    art.yun=yun;
    art.faces=faces;art.bg=bg;ready=true;render(true);$('boot').hidden=true;
    if(!save())message('Armazenamento indisponível. Mantenha a aba aberta para jogar.',true);
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      setInterval(()=>{
        if(!document.hidden&&!dialog.open&&!reading()&&!u.tab&&!s.gameOver&&u.running){
          u.phase+=.12;draw();
        }
      },120);
    }
  }).catch(err=>{console.error(err);$('boot').textContent='Não foi possível iniciar. Abra a versão completa em um navegador atualizado.'});
})();
