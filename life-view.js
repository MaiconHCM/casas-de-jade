(() => {
  'use strict';
  const paths={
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
  const tip=s=>Life.adult(s)?(s.won?'Você conquistou o vale.':'Ganhe três cidades e alcance Alma nascente.') :
    s.life.age<12?'Aos 12 anos, você poderá treinar.':s.life.age<16?'Aos 16 anos, você será o herdeiro.':'Aos 18 anos, você vai liderar a Casa.';
  const stageLabel=s=>Life.day(s)+' · '+s.life.age+' anos';
  function artwork(s,scene){
    return `<div class="artwork ${scene}" role="group" aria-label="${({river:'Carpa dourada no lago de lótus',hall:'Salão da Casa',village:'Vila do vale',forest:'Bosque de bambu',kitchen:'Cozinha da família',yard:'Pátio de treino'})[scene]}">
      <div class="person-badge"><div class="avatar ${heroFace(s)}"></div><div><strong>${escape(Life.hero(s))}</strong><span>${stageLabel(s)}</span></div></div></div>`;
  }
  function option(s,c,i){
    const locked=!Life.unlocked(s,c);
    const note=locked?'Requer '+title(c.need.skill)+' · Nível '+c.need.level:'+'+c.xp+' '+title(c.skill);
    return `<button class="decision ${c.need?'rare':''}" data-action="choose" data-id="${i}" ${locked?'disabled':''}>
      <span class="token">${icon(locked?'lock':c.skill)}</span><span class="decision-main"><strong>${escape(c.label)}</strong><span>${note}</span></span>
      ${locked?'':`<span class="cost">${icon('time')}${Life.duration(s,i)} h</span>`}</button>`;
  }
  function question(s){
    const e=Life.current(s),l=s.life,r=l.result;
    const period=l.hour<12?'Manhã':l.hour<18?'Tarde':'Noite';
    const when=`<div class="period">${period}<span class="ticks" aria-label="Decisão ${l.part+1} de 3">${[0,1,2].map(i=>'<i class="'+(i<=l.part?'filled':'')+'"></i>').join('')}</span></div>`;
    let inner;
    if(!r){
      inner=`${when}<h1>${e.title}</h1><p>${e.text}</p><div class="decisions">${e.choices.map((c,i)=>option(s,c,i)).join('')}</div>`;
    }else{
      const c=e.choices[r.i],k=c.skill,lv=Life.level(s,k);
      const goods=['gold','food','qi'].filter(key=>c[key]).map(key=>'+'+c[key]+' '+({gold:'ouro',food:'comida',qi:'Qi'})[key]);
      const action=l.part!==2?'Continuar':Life.adult(s)?'Próxima estação':l.age===17?'Assumir a Casa':'Crescer para '+(l.age+1)+' anos';
      inner=`<div class="period">${r.hours} horas depois</div><h1>${e.title}</h1><p>${c.result}</p>
        <div class="outcome"><span class="token">${icon(k)}</span><div><strong>${title(k)} · Nível ${lv}</strong>
        <span>${r.up?'Novo nível! ':''}+${c.xp} de experiência${goods.length?' · '+goods.join(' · '):''}</span></div></div>
        ${l.part===2&&!Life.adult(s)?'<p class="hint">Você vive um dia marcante por ano. '+tip(s)+'</p>':''}
        ${startButton('continue',action)}`;
    }
    return `<div class="story-panel">${artwork(s,e.scene)}<div class="writing" aria-live="polite">${inner}</div></div>`;
  }
  function skills(s){
    const l=s.life,can=l.age>=12&&!l.trained&&!l.result;
    const note=l.age<12?'Escolha o que fazer para aprender. Aos 12 anos, você também pode treinar.':
      l.trained?'Treino concluído. A próxima prática será no próximo dia.':l.result?'Continue a história antes de treinar.':'Treine uma vez por dia. Cada treino leva 1 hora e dá 1 de experiência.';
    return `<section class="sheet"><h1>Habilidades</h1><p>${note}</p>
      <div class="skill-grid">${Object.keys(Life.skills).map(k=>{
        const n=Life.level(s,k),xp=l.xp[k],min=Life.thresholds[n],max=Life.thresholds[n+1];
        const label=n===5?'Nível máximo':(xp-min)+'/'+(max-min)+' XP';
        return `<div class="skill"><span class="token">${icon(k)}</span><div class="skill-body"><strong>${title(k)} · Nv. ${n}</strong>
        <span>${label}</span><progress max="${max?max-min:1}" value="${max?xp-min:1}"></progress></div>
        ${can&&n<5?`<button data-action="practice" data-id="${k}" aria-label="Treinar ${title(k)}">Treinar</button>`:''}</div>`
      }).join('')}</div>
      <details><summary>O que cada nível vale na chefia?</summary><p>Os ganhos de recursos entram a cada estação.</p>${Object.entries(Life.skills).map(([,v])=>'<p>'+v.join(' · ')+'</p>').join('')}</details>
      ${startButton('journey','Voltar à história')}</section>`;
  }
  function memories(s){
    const l=s.life,b=Life.adult(s)?s:l.bag;
    return `<section class="sheet"><h1>Diário de ${escape(Life.hero(s))}</h1><p>${escape(s.name)} · ${stageLabel(s)}</p>
      <p class="reserve">${b.gold} ouro &nbsp;·&nbsp; ${b.food} comida &nbsp;·&nbsp; ${b.qi} Qi</p>
      <p>${Life.adult(s)?tip(s):'Aos 18 anos, suas economias vão para a Casa.'}</p>
      ${l.history.length?l.history.map(r=>`<article><small>${r.age} anos · ${r.hour}h</small><h3>${r.title}</h3><p>${r.text}</p></article>`).join(''):'<p>Suas escolhas ficarão registradas aqui.</p>'}
      ${startButton('journey','Voltar à história')}</section>`;
  }
  function render(s,which){
    return `<header class="rpg-head"><div class="brand">${icon('seal')}<strong>${escape(s.name==='Casa de Jade'?'Casas de Jade':s.name)}</strong></div><div class="clock">${icon(s.life.hour>=18?'moon':'sun')}${Life.time(s)}</div>
      <button data-action="menu" aria-label="Menu">${icon('menu')}</button></header>
      <div id="book" class="book">${which==='skills'?skills(s):which==='memories'?memories(s):question(s)}</div>
      <nav aria-label="Aventura">${tab('journey','História','story',which==='journey')}${tab('skills','Habilidades','qi',which==='skills')}${tab('memories','Diário','journal',which==='memories')}${Life.adult(s)?tab('govern','Casa','home',false):''}</nav>`;
  }
  globalThis.LifeView={render};
})();
