(() => {
  'use strict';
  const $=id=>document.getElementById(id),game=$('game'),board=$('board'),ctx=board.getContext('2d'),
    controls=$('controls'),page=$('page'),dialog=$('dialog'),toast=$('toast');
  const art={}, key='jade-v1', esc=t=>String(t).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
  const num=v=>Number(v).toLocaleString('pt-BR'), delta=n=>(n>0?'+':'')+num(n);
  const defaults=()=>({person:0,tab:0,city:0,speed:1,running:false,zoom:1,dx:0,dy:0,phase:0});
  const info=(a,b,bad=false)=>`<div class="info"><span>${esc(a)}</span><strong class="${bad?'loss':''}">${esc(b)}</strong></div>`;
  const button=(act,label,id='',cls='')=>`<button type="button" data-action="${act}" data-id="${esc(id)}" class="${cls}">${esc(label)}</button>`;
  const face=(p,large=false)=>`<span class="face ${large?'large':''}" style="background-position:${(p.face%4)*100/3}% ${Math.floor(p.face/4)*100/3}%"></span>`;
  let s=Jade.start(),u=defaults(),ready=false,dims,storage=true,timer,noticeTimer,drag=null,ignoreClick=false;
  function read(slot){
    try{
      const previous=JSON.parse(localStorage.getItem(slot));
      if(previous?.version===1&&previous.cities?.length===5&&previous.people&&previous.lands&&previous.logs){
        for(const p of previous.people)p.guard??=p.id===previous.chief?previous.soldiers:0;
        return previous;
      }
    }catch{storage=false}
  }
  function save(slot=key){
    try{localStorage.setItem(slot,JSON.stringify(s));storage=true;return true}
    catch{storage=false;return false}
  }
  const previous=read(key);
  if(previous){s=previous;u.person=s.chief;u.city=s.home}

  function draw(){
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
  function pause(){clearInterval(timer);u.running=false}
  function autoplay(){
    pause();
    if(s.gameOver)return;
    u.running=true;timer=setInterval(next,3600/u.speed);draw();
  }
  function modal(title,content){
    pause();draw();toast.hidden=true;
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
      <small>O conselho considera tropas equipadas, moral, cultivo, imóveis ativos na cidade e o apoio de outras cidades.</small>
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
      <p>Até dois bens por pessoa. A gestão e a lealdade afetam a produção. Sem gestor, o bem fica inativo.</p>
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
      <p>Cada soldado consome 1 de ouro e 1 de comida por estação. O desgaste atinge 10% do equipamento em uso. Cada kit repara uma avaria.</p>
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
    return `<section class="paper"><h2>Mercado de ${esc(c.name)}</h2><p>As Casas rivais compram neste mercado a cada estação. O preço reage ao estoque da cidade.</p>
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
    modal(s.name,`${goal()}<p>Semente <b>${esc(s.seed)}</b> · ${s.people.length} membros · ${s.generation}ª geração</p>
      ${button('step','Avançar uma estação','','primary full')}
      <div class="actions">${button('help','Como jogar')}${button('log','Crônica')}${button('roster','Membros')}</div>
      <hr><small>${storage?'A campanha é salva automaticamente neste navegador.':'Armazenamento local indisponível. Esta partida ficará na memória da aba.'}</small>
      <div class="actions">${button('checkpoint','Guardar cópia')}${button('restore','Recuperar cópia')}</div>
      ${button('new','Novo mundo','','full')}${button('close','Continuar partida','','full')}`);
  }
  function newGame(){
    modal('Fundar uma Casa',`<form id="creation">
      <label for="name">Nome da Casa, opcional</label><input id="name" maxlength="22" placeholder="Ex. da Lua Vermelha" autocomplete="off">
      <label for="seed">Semente do mundo</label><input id="seed" required maxlength="32" autocomplete="off" value="Jade-${Math.floor(Math.random()*999999)}">
      <p>Uma mesma semente repete o mapa, as Casas rivais e os personagens iniciais. Deixe o nome em branco para sortear uma Casa.</p>
      <small>Ao fundar, a partida atual substitui a cópia de reserva local. Você poderá recuperá-la pelo menu se o armazenamento estiver disponível.</small>
      <button type="submit" class="primary full">Gerar mundo e jogar</button></form>`);
  }
  function help(){
    modal('Como jogar',`${goal()}<h3>Primeira estação</h3><p>Selecione o chefe e cultive duas vezes. Em Domínios, recrute 50 soldados. Visite o Mundo e escolha outra cidade para construir um entreposto. Compare a sua influência com as Casas rivais antes de disputar apoio.</p>
      <h3>Linhagem</h3><p>Toque em um retrato para selecioná-lo e novamente para abrir as decisões. Arraste a árvore para explorar os ramos. A linha verde indica orientação e a vermelha indica cobrança. Use a roda do mouse ou dois dedos para ampliar.</p>
      <h3>Tempo e sucessão</h3><p>O triângulo inicia o relógio. O botão ao lado de 4× avança uma estação. Cada ano tem quatro estações. Cultive para prolongar a vida da chefia. Se ela morrer, a Casa precisará de um sucessor leal com Fundação. Os bens vagos ficam inativos até a nova nomeação.</p>
      <h3>Rivais e tropas</h3><p>Ouro paga soldos e construções. Acumule comida e kits para evitar deserções e avarias. O comércio é feito em lotes de 50. Aliar uma cidade concede sua relíquia e fortalece a próxima disputa.</p>${button('close','Entendi','','full primary')}`);
  }
  function complete(oldWin,oldChief){
    Jade.checkWin(s);
    if(oldChief!==s.chief||!Jade.find(s,u.person)){u.person=s.chief;resetView()}
    if(s.gameOver){pause();u.tab=0}
    save();render();
    if(!oldWin&&s.won)modal('A Casa ascendeu',`<p>Você garantiu o apoio de três cidades e alcançou a Alma nascente em ${Jade.date(s.turn)}. Sua história pode continuar nas demais cidades.</p>${button('close','Continuar','','primary full')}${button('new','Novo mundo','','full')}`);
    else if(!s.gameOver&&oldChief!==s.chief)modal('Uma nova geração',`<p>${esc(Jade.chief(s).name)} assumiu a chefia. Visite os domínios para atribuir gestores aos bens vagos.</p>${button('tab','Ver domínios',2,'primary full')}`);
  }
  function next(){
    if(s.gameOver)return;
    const prev=s.won,old=s.chief;
    Jade.turn(s);complete(prev,old);
  }
  function execute(a,id=''){
    const n=Number(id),was=s.won,head=s.chief;
    let result;
    if(a==='close'){dialog.close();return}
    if(a==='menu'){menu();return}
    if(a==='new'){newGame();return}
    if(a==='help'){help();return}
    if(a==='balances'){modal('Recursos da Casa',balances()+goal()+button('tab','Ver domínios',2,'full primary'));return}
    if(a==='log'){modal('Crônica da Casa',s.logs.map(x=>`<div class="line"><div><small>${Jade.date(x.turn)}</small>${esc(x.text)}</div></div>`).join(''));return}
    if(a==='checkpoint'){message(save(key+'-copy')?'Cópia guardada neste navegador.':'Não foi possível salvar aqui.',!storage);return}
    if(a==='restore'){
      const alt=read(key+'-copy');
      if(!alt){message('Nenhuma cópia disponível neste navegador.',true);return}
      modal('Recuperar a cópia?',`<p>${esc(alt.name)} · ${Jade.date(alt.turn)}. A cópia e a campanha ativa serão trocadas.</p>${button('swap','Recuperar','','primary full')}`);return;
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
    save(key+'-copy');s=Jade.start(seed,$('name').value);u=defaults();
    dialog.close();save();render(true);message(s.logs[0].text);
  });
  document.addEventListener('keydown',e=>{
    if(e.target.closest('g[data-action]')&&['Enter',' '].includes(e.key)){
      e.preventDefault();execute('city',e.target.closest('g').dataset.id);return;
    }
    if(dialog.open||e.target.closest('button,input,select'))return;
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
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelGesture();pause();draw()}});
  function resizeGame(){cancelGesture();draw()}
  window.addEventListener('resize',resizeGame);
  if(window.ResizeObserver)new ResizeObserver(resizeGame).observe(game);
  function load(url){
    return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=url});
  }
  Promise.all([load('assets/retratos.webp'),load('assets/vale.webp')]).then(([faces,bg])=>{
    art.faces=faces;art.bg=bg;ready=true;render(true);$('boot').hidden=true;
    if(!save())message('Armazenamento indisponível. Mantenha a aba aberta para jogar.',true);
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      setInterval(()=>{
        if(!document.hidden&&!dialog.open&&!u.tab&&!s.gameOver&&u.running){
          u.phase+=.12;draw();
        }
      },120);
    }
  }).catch(err=>{console.error(err);$('boot').textContent='Não foi possível iniciar. Abra a versão completa em um navegador atualizado.'});
})();
