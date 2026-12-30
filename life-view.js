(() => {
  'use strict';
  const paths={
    sunrise:'M2 17h20M5 21h14M6 17a6 6 0 0 1 12 0M12 3v4M3 8l2 2M19 10l2-2M2 13h1M21 13h1',
    sunset:'M2 16h20M6 16a6 6 0 1 1 12 0M4 19h16M9 22h6M12 2v4M3 6l3 3M21 6l-3 3',
    dawn:'M17 6L16 9L13 10L16 11L17 14L18 11L21 10L18 9ZM4 15h4M6 13v4M8 5h3M9.5 3.5v3M3 21h18',
    check:'M4 12l5 5 11-11',
    step:'M5 4l10 8-10 8zM19 4v16',
    gem:'M3 9l5-6h8l5 6-9 12zM3 9h18M8 3l4 6 4-6M12 9v12',
    play:"M7 4L20 12L7 20Z",pause:"M6 4h3v16H6zM15 4h3v16h-3z",days:"M3 5h18v16H3zM7 3v5M17 3v5M3 11h18M8 16h1M13 16h3",
    chat:"M21 11a9 8 0 0 1-9 8 10 10 0 0 1-4-.8L3 20l1.5-5A9 8 0 1 1 21 11ZM8 11h.1M12 11h.1M16 11h.1",
    tree:"M10 3h4v4h-4zM3 17h4v4H3zM10 17h4v4h-4zM17 17h4v4h-4zM12 7v10M5 17v-5h14v5",
    fish:'M3 12Q11 1 18 12Q11 23 3 12ZM18 12L22 7V17ZM8 11h.5M11 7Q13 12 11 17',
    lead:'M4 20V3M4 5C11 0 13 10 21 5L18 10L21 15C14 20 10 10 4 15',
    build:'M3 20l10-10 2 2L5 22ZM9 6l4-4 5 4 4 6-3 3-4-5ZM3 4l2-2 5 5-2 2ZM15 14l6 6-2 2-6-6',
    command:'M12 2C15 5 19 6 21 6V11C21 16 16 21 12 22C8 21 3 16 3 11V6Q8 6 12 2ZM12 6v12M7 10h10',
    cook:'M2 12h20q-2 9-10 9T2 12M8 22h8M7 9C10 6 5 5 8 2M12 9c3-3-2-4 1-7M17 9c3-3-2-4 1-7',
    duel:'M3 2l4 1 12 13-3 3L3 6ZM14 20l6-6M18 18l4 4M21 2l-4 1-4 5 3 3 5-5ZM8 13l-4 4 3 3 4-5M3 14l7 7M5 19l-3 3',
    trade:'M3 8C3 4 16 4 16 8S3 12 3 8ZM3 8v8q1 3 7 3M3 12q2 3 7 2M16 8v2M22 16a5 5 0 1 0-10 0 5 5 0 1 0 10 0ZM17 15v2',
    qi:'M12 21Q3 14 12 3Q21 14 12 21ZM12 21Q1 20 2 9L7 12M12 21Q23 20 22 9L17 12',
    story:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6V21M5 9l4 1M5 13l4 1M15 10l4-1M15 14l4-1',
    journal:'M5 19V5a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v2h-5V5q0-3 3-3M17 6v13q0 3-3 3H5a3 3 0 0 1-3-3v-2h11q-1 4 3 4M8 7h5M8 11h5',
    home:'M2 10L12 3l10 7H2ZM5 10v9m14-9v9M9 19v-6h6v6M2 20h20M12 1v2',
    lock:'M6 10h12q2 0 2 2v8H4v-8q0-2 2-2ZM7 10V7a5 5 0 1 1 10 0v3M12 14v2',
    sun:'M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
    moon:'M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12Z',
    menu:'M3 6h18M3 12h18M3 18h18',
    time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
    seal:'M12 1l5 5-5 5-2-2 2-2m11 5-5 5-5-5 2-2 2 2m-5 11-5-5 5-5 2 2-2 2M1 12l5-5 5 5-2 2-2-2M6 7l3-3m8 2 3 3m-2 8-3 3m-8-2-3-3'
  };
  const icon=k=>'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
  const escape=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const title=k=>Life.skills[k][0];
  const heroFace=s=>s.life.age<12?'boy':s.life.age<16?'junior':s.life.age<18?'heir':'lord';
  const tab=(a,t,k,active)=>'<button data-action="'+a+'" '+(active?'aria-current="page"':'')+'>'+icon(k)+t+'</button>';
  const startButton=(action,t)=>'<button class="advance" data-action="'+action+'">'+t+'</button>';
  const signed=n=>(n>0?'+':'')+n;
  const say=(s,str)=>escape(Life.substitute(s,str));
  function portrait(p){
    return p.young?'<i class="avatar lord"></i>':
      `<i class="portrait" style="background-position:${p.face%4*100/3}% ${Math.floor(p.face/4)*100/3}%"></i>`;
  }
  // Cada ramo ocupa tantas colunas quanto o número de folhas. A criança é
  // desenhada na linhagem antes de entrar na simulação econômica da Casa.
  function lineage(s){
    const me=Life.adult(s)?s.chief:-1,people=[...s.people];
    if(me===-1)people.splice(6,0,{id:-1,parent:s.mentor??2,name:'Yun'});
    const nodes=[],links=[];
    let leaves=0,rows=1;
    function visit(p,depth){
      const v={p,depth},children=people.filter(n=>n.parent===p.id);
      nodes.push(v);rows=Math.max(depth+1,rows);
      const branch=children.map(n=>visit(n,depth+1));
      v.x=branch.length?(branch[0].x+branch.at(-1).x)/2:leaves+++.5;
      for(const n of branch)links.push([v,n]);
      return v;
    }
    const root=visit(Jade.chief(s),0);root.x=leaves/2;
    for(const v of nodes){v.x=v.x*100/leaves;v.y=(v.depth+.5)*100/rows}
    const lines=links.map(([a,b])=>`<path vector-effect="non-scaling-stroke" d="M${a.x} ${a.y} L${b.x} ${b.y}"/>`).join('');
    return `<div class="roots" style="--leaves:${leaves};--rows:${rows}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>`+
      nodes.map(({p,x,y})=>{
        const self=p.id===me,profile=self?null:Bonds.profile(s,p.id);
        const label=self?'Você':p.name,chief=p.id===s.chief;
        const focus=self?null:Bonds.focus(s,p.id),chosen=!self&&p.id===s.life.target;
        const status=self?'Habilidades':(chosen?'Seu foco · ':'')+(focus?title(focus)+' · ':'')+profile.status+' · '+profile.bond;
        return `<button class="kin ${self?'self':''} ${chief?'elder':''} ${chosen?'favored':''}" data-id="${p.id}" data-action="${self?'skills':'person'}"
        style="left:${x}%;top:${y}%" aria-label="${escape(p.name)} · ${status}" title="${status}">
          <span class="rim">${p.id===-1?'<i class="avatar '+heroFace(s)+'"></i>':portrait(p)}
          ${focus?'<i class="craft '+(focus===s.life.focus?'shared':'')+'">'+icon(focus)+'</i>':''}
          ${profile?.available?'<b class="available"></b>':''}
          ${!self&&['Amizade','Rivalidade'].includes(profile.bond)?'<b class="tie '+(profile.opinion>0?'good':'bad')+'">'+(profile.opinion>0?'♥':'⚔')+'</b>':''}</span>
          <span class="nameplate">${escape(label)}</span></button>`;
      }).join('')+'</div>';
  }
  function timebar(s,running){
    const l=s.life,i=Life.speeds.indexOf(l.speed),marks=['sunrise','sun','sun','sunset','moon','dawn'];
    const strip=Life.periods.map((period,j)=>`<i class="${j===l.period?'current':j<l.period?'past':''}" title="${period}"></i>`).join('');
    return `<div class="today"><div class="now">${icon(marks[l.period])}<div><strong>${Life.time(s)}</strong><small>${Life.day(s)}</small></div></div>
      <div class="tempo"><button data-action="clock" aria-label="${running?'Pausar':l.speed==='max'?'Ir ao próximo evento':'Iniciar tempo'}" title="${running?'Pausar':l.speed==='max'?'Ir ao próximo evento':'Iniciar tempo'}">${icon(running?'pause':'play')}</button>
      <button data-action="slower" aria-label="Desacelerar" ${i===0?'disabled':''}>−</button><b>${l.speed==='max'?'Máx':String(l.speed).replace('.',',')+'×'}</b><button data-action="faster" aria-label="Acelerar" ${i===Life.speeds.length-1?'disabled':''}>+</button></div></div>
      <div class="dayStrip" aria-label="Período ${l.period+1} de 6">${strip}</div>`;
  }
  function option(s,c,i){
    const locked=!Life.unlocked(s,c),l=s.life,t=Life.terms(s,c),items=[];
    const show=(v,label)=>{if(v)items.push('<b class="'+(v<0?'price':'benefit')+'">'+escape(label)+'</b>')};
    const add=(v,label)=>show(v,signed(v)+' '+label);
    if(t.xp)show(1,(c.chance?Life.chanceFor(s,c)+'% de ':'')+'+'+t.xp+' XP em '+title(c.skill));
    if(c.join&&Bonds.routine(s,l.actor)?.xp[c.skill]<Life.thresholds.at(-1))add(1,'XP para '+Jade.find(s,l.actor).name);
    add(t.opinion,c.mutual?'com '+Jade.find(s,l.actor).name:'de opinião');
    if(c.mutual){
      add(t.other,'com '+Jade.find(s,l.other).name);
      add(t.mutual,'entre os dois');
    }
    for(const [k,v] of Object.entries(t.stock)){
      const conditional=c.miss&&v>0?(t.xp?'Se acertar, ':Life.chanceFor(s,c)+'% de '):'';
      show(v,conditional+signed(v)+' '+Life.goods[k]);
    }
    if(t.insight)add(1,'inspiração');
    else if(c.chance&&Life.terms(s,c,false).insight)add(1,'inspiração se falhar');
    if(t.effort)add(-1,'período livre');
    const requirement=c.need?'Requer '+title(c.need.skill)+' · Nv. '+c.need.level+(c.food<0?' e '+(-c.food)+' de comida':''):'';
    const note=locked?requirement:items.join(' · ');
    return `<button class="decision ${c.need?'rare':''}" data-action="choose" data-id="${i}" ${locked?'disabled':''}>
      <span class="token">${icon(locked?'lock':c.skill||'chat')}</span><span class="decision-main"><strong>${say(s,c.label)}</strong><span>${note}</span></span></button>`;
  }
  function question(s,resume=false){
    const e=Life.current(s),l=s.life,r=l.result;
    const who=e?.departed||Jade.find(s,l.actor??r?.person),other=Jade.find(s,l.other),scene=e?.scene;
    const where=e?.memorial?'Despedida':e?.dispute?'Discussão':e?.valley?Life.season(s):e?.social?'Aproximação':e?.activity?title(e.activity)+(e.company?' em dupla':''):e?.bond||'Casa';
    const art=scene?`<div class="illustration ${scene}"><span class="classTag ${e.rarity}">${icon(e.rarity==='rare'?'gem':e.activity||'story')}${where} · ${Life.rarities[e.rarity]}</span></div>`:'';
    const participants=who&&e?'<br>'+escape(who.name)+(other?' e '+escape(other.name):''):'';
    const stamp=`<div class="stamp">${who?portrait(who):icon('story')}${other?portrait(other):''}<span>Dia ${l.day} · ${Life.time(s)}${participants}</span></div>`;
    const detail=l.demo&&e?.dispute?'Demonstração · Sua partida principal está intacta.':r?.insight?'Na próxima prática sem XP, a inspiração dá 1 XP ou 1 Qi no nível máximo.':
      e?.dispute?'Os dois vão se lembrar da sua decisão.':
      r?.effort?'O próximo período livre fica reservado para essa tarefa.':
      l.speed==='max'?'O tempo para aqui até você avançar de novo.':
      resume&&!(l.fast===1&&l.pendingPeriod)?'O tempo volta a passar.':'A lembrança fica no diário.';
    const effects=r?.note?.split(' · ').map(note=>/^[−-]/.test(note)?'<span class="price">'+escape(note)+'</span>':escape(note)).join(' · ');
    const result=r?`${effects?'<div class="reward">'+effects+'</div>':''}
      <div class="after"><button class="advance" data-action="continue"><strong>${escape(r.close||'Vou me lembrar disso.')}</strong><small>${detail}</small></button></div>`
      :`<div class="decisions">${e.choices.map((c,i)=>option(s,c,i)).join('')}</div>`;
    return `<article class="encounter ${r?'finished':''} ${e?.dispute?'debate':''}">${art}<div class="eventBody">${stamp}
      <h1 tabindex="-1" id="eventTitle">${r?escape(r.title||e?.title||'Lembrança'):say(s,e.title)}</h1>
      <p id="eventText">${r?escape(r.text||'Sua escolha ficou no diário.'):say(s,e.text)}</p>${result}</div></article>`;
  }
  function plans(s,running){
    const l=s.life,rest=Life.resting(s),focus=l.focus,actions=Object.keys(Life.work).filter(k=>(Life.work[k].age||8)<=l.age);
    const person=focus==='social'?Jade.find(s,l.target):null;
    const social=person&&Bonds.profile(l.fast?{...s,life:{...l,fast:0}}:s,person.id);
    const label=rest?'Descanso automático':person?'Laços com '+escape(person.name):focus?Life.work[focus].doing:'Escolha um foco';
    const status=l.effort&&!rest?'Período ocupado':l.fast?Math.ceil(l.fast/6)+' d · '+(running?'Avançando':'Em pausa'):
      rest?person?'Amanhã · '+escape(person.name):focus?'Amanhã · '+title(focus):'Até a manhã':
      focus&&!running?'Em pausa':social?social.bond+' · '+signed(social.opinion):focus?'Foco contínuo':running?'Tempo livre':'';
    const cancel=l.fast?'Parar avanço':focus?'Tirar foco':'';
    const cards=actions.map(k=>{
      const w=Life.work[k],selected=k===focus,n=Life.level(s,k);
      return `<button class="activity" data-action="begin" data-id="${k}" aria-pressed="${selected}">
        <span class="illustration ${w.scene}"></span><span class="taskLabel">${icon(k)}<strong>${w.name}</strong><small>Nv. ${n}</small></span>
        ${selected?'<span class="chosen">'+icon('check')+'</span>':''}</button>`;
    }).join('');
    const last=l.last,stock=focus&&!social&&!Life.adult(s)&&Object.keys(Life.goods).find(k=>Life.work[focus][k]&&l.bag[k]>=Life.reserves[k]);
    const socialHint=social&&(l.bonds[l.target]?.last===Bonds.stamp(l)?
      'Vocês já se encontraram hoje · '+signed(social.opinion)+' de opinião':
      social.available?'Vocês vão conversar neste período.':escape(social.status));
    const newsItem=l.news[0];
    const today=!focus&&newsItem?.age===l.age&&newsItem.day===l.day;
    const hint=l.effort?'No próximo período livre, você termina a tarefa do encontro.':l.insight?'Inspiração guardada · +1 XP ou +1 Qi no nível máximo.':socialHint||(today?escape(newsItem.text):stock?'Reserva de '+Life.goods[stock]+' cheia · prêmios continuam valendo':
      last?escape(last.title)+' · '+escape(last.note||'No diário'):focus?'O foco se repete todos os dias.':'Toque numa atividade para repeti-la todos os dias.');
    return `<div class="plans"><div class="focusHead"><h1>${label}</h1><span class="planState">${status?'<small>'+status+'</small>':''}${cancel?'<button data-action="cancelTask" aria-label="'+cancel+'" title="'+cancel+'">×</button>':''}</span></div>
      <div class="tasks" role="group" aria-label="Foco contínuo">${cards}</div>
      <div class="shortcuts">
      <button data-action="onePeriod" aria-label="Avançar um período">${icon('step')}+1 período</button>
      <button data-action="max" aria-label="Próximo evento" title="Avançar direto até um encontro">Próximo evento</button>
      ${!l.fast?'<button data-action="days">'+icon('days')+'Avançar dias</button>':''}</div>
      <div class="recent" role="status">${hint}</div>
      </div>`;
  }
  function skills(s){
    const l=s.life;
    return `<section class="sheet"><h1>Habilidades</h1><p>Você pratica a cada período ativo. A primeira prática rende 1 XP. A chance diminui conforme o nível sobe.</p>
      <div class="skill-grid">${Object.keys(Life.skills).map(k=>{
        const n=Life.level(s,k),xp=l.xp[k],min=Life.thresholds[n],max=Life.thresholds[n+1];
        const label=n===5?'Nível máximo':(xp-min)+'/'+(max-min)+' XP · '+Life.practiceChance[n]+'% por prática';
        return `<div class="skill"><span class="token">${icon(k)}</span><div class="skill-body"><strong>${title(k)} · Nv. ${n}</strong>
        <span>${label}</span><progress max="${max?max-min:1}" value="${max?xp-min:1}"></progress></div></div>`;
      }).join('')}</div>
      <details><summary>O que cada nível vale na chefia?</summary><p>Os recursos entram a cada estação.</p>${Object.values(Life.skills).map(v=>'<p>'+v.join(' · ')+'</p>').join('')}</details>
      ${startButton('journey','Voltar ao dia')}</section>`;
  }
  function socialCard(s,id){
    const r=Bonds.routine(s,id),p=Jade.find(s,id),b=Bonds.profile(s,id);
    if(!r||!p||!b)return '';
    const k=r.focus,n=r.level,xp=r.xp[k],min=Life.thresholds[n],max=Life.thresholds[n+1];
    const others=Object.keys(r.xp).filter(skill=>skill!==k).sort((a,b)=>r.xp[b]-r.xp[a]);
    const ownFocus=s.life.target===id;
    const peers=r.peers.map(rel=>{
      const other=Jade.find(s,rel.id);
      return other?`<div class="peer">${portrait(other)}<div><strong>${escape(other.name)}</strong>
        <small>${rel.bond} · ${signed(rel.opinion)}</small>${rel.memory?'<small>'+escape(rel.memory)+'</small>':''}</div></div>`:'';
    }).join('');
    return `<div class="bond-card">
      <div class="bond-identity">${portrait(p)}<div><strong>${b.bond} · ${signed(b.opinion)}</strong>
        <small>${p.age} anos · ${b.trait}${Jade.lives[p.level]-p.age<=6?' · Idade avançada':''}</small><small>${p.id===s.chief?'Chefia da Casa':Jade.levels[p.level]}</small></div></div>
      <div class="pursuit">
        <span class="token">${icon(k)}</span><div><small>Foco de ${escape(p.name)}</small>
          <strong>${title(k)} · Nv. ${n}</strong></div>
        <small>${max?(xp-min)+'/'+(max-min)+' XP':'Máximo'}</small>
        <progress value="${max?xp-min:1}" max="${max?max-min:1}" aria-label="Progresso em ${title(k)}"></progress>
      </div>
      <button data-action="approach" data-id="${id}" class="primary full bond-action">${icon('chat')}${ownFocus?'Retomar aproximação':'Aproximar-se de '+escape(p.name)}</button>
      <small class="daily-bond">Foco contínuo · Uma conversa por dia quando houver tempo livre.</small>
      <details><summary>Habilidades e vínculos da Casa</summary>
        <div class="talents">${others.map(key=>`<div>${icon(key)}${title(key)}<b>Nv. ${Life.thresholds.filter(t=>r.xp[key]>=t).length-1}</b></div>`).join('')}</div>
        ${r.memory&&r.memory!==b.memory?'<p class="recall">'+escape(r.memory)+'</p>':''}
        ${peers||'<small>Ainda não há encontros com outros membros.</small>'}
      </details>
    </div>`;
  }
  function news(s){
    const items=s.life.news;
    return `<details class="house-news"><summary>Na Casa${items.length?' · '+items.length:''}</summary>
      ${items.length?items.map(r=>`<div class="house-note"><small>${r.age} anos · Dia ${r.day} · ${Life.periods[r.period]}</small>
        <p>${escape(r.text)}</p><strong class="${r.delta<0?'loss':''}">${signed(r.delta)} de opinião entre os dois</strong></div>`).join(''):
        '<p>Quando os membros praticarem juntos, você verá os encontros aqui.</p>'}</details>`;
  }
  function memories(s){
    const l=s.life,b=Life.adult(s)?s:l.bag;
    return `<section class="sheet"><h1>Diário de ${escape(Life.hero(s))}</h1><p>${Life.stage(s)} · ${l.age} anos</p>
      <p class="reserve">${b.gold} ouro &nbsp;·&nbsp; ${b.food} comida &nbsp;·&nbsp; ${b.qi} Qi</p>
      <p>${Life.adult(s)?'Conquiste três cidades e alcance Alma nascente.':'Aos 12 anos, novas atividades. Aos 18, você assume a Casa.'}</p>
      ${Life.adult(s)?'':'<details><summary>O que posso guardar?</summary><p>A prática rende recursos uma vez por dia por atividade. Você pode guardar até 400 de ouro, 180 de comida e 160 de Qi com a prática. Os prêmios dos encontros podem ultrapassar esses valores.</p></details>'}
      ${l.insight?'<p>Inspiração guardada · '+l.insight+'<br>Se uma prática não render XP, você usa uma inspiração e ganha 1 XP. No nível máximo, ganha 1 Qi.</p>':''}
      ${news(s)}
      ${s.retired?.length?'<details><summary>Memórias da Casa</summary>'+s.retired.map(p=>'<p>'+escape(p.name+' '+p.why)+'.</p>').join('')+'</details>':''}
      ${l.history.length?l.history.map(r=>`<article><small>${r.age} anos · ${r.day?'Dia '+r.day+' · ':''}${Life.periods[r.period]||'Lembrança'}${r.rarity?' · '+Life.rarities[r.rarity]:''}${r.with?' · '+escape(r.with):''}</small><h3>${escape(r.title)}</h3>${r.action?'<small>'+escape(r.action)+'</small>':''}${r.text?'<p>'+escape(r.text)+'</p>':''}${r.note?'<strong>'+escape(r.note)+'</strong>':''}</article>`).join(''):'<p>Suas escolhas ficarão registradas aqui.</p>'}
      ${startButton('journey','Voltar ao dia')}</section>`;
  }
  function render(s,which='journey',running=false){
    const l=s.life,busy=l.event||l.result;
    const home=which!=='journey'?'':`<div class="daily period-${l.period}">
       <section class="tree-stage" aria-label="Árvore da Casa">
        <div class="branch-scroll">${lineage(s)}</div>
        <div class="treeHint">${l.demo?'<button data-action="homeGame">Demonstração · Abrir meu jogo →</button>':busy?'Tempo pausado':Life.resting(s)?'A Casa descansa até a manhã':l.fast?'Toque nos retratos para ver os vínculos':l.target!=null?'O retrato em destaque é seu foco':'<b class="available"></b>Toque num retrato para se aproximar'}</div>
       </section>
       <section class="agenda">${timebar(s,running)+plans(s,running)}</section></div>`;
    return `<header class="rpg-head"><div class="brand">${icon('seal')}<strong>${escape(s.name)}</strong></div>
      <button class="heroBadge" data-action="skills">${Life.adult(s)?portrait(Jade.chief(s)):'<i class="avatar '+heroFace(s)+'"></i>'}<span>${escape(Life.hero(s))}<small>${l.age} anos</small></span></button>
      <button data-action="menu" aria-label="Menu">${icon('menu')}</button></header>
      <div id="book" class="book ${which==='journey'?'atHome':''}">${which==='skills'?skills(s):which==='memories'?memories(s):home}</div>
      <nav aria-label="Aventura">${tab('journey','Meu dia','tree',which==='journey')}${tab('skills','Habilidades','qi',which==='skills')}${tab('memories','Diário','journal',which==='memories')}${Life.adult(s)?tab('govern','Governar','home',false):''}</nav>`;
  }
  globalThis.LifeView={render,question,socialCard};
})();
