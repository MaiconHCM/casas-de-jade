// Um passo corresponde a um período completo, com ou sem encontro.
(() => {
  'use strict';
  const skills={
    fish:['Pescaria','+10 de comida'],cook:['Cozinha','+8 de comida'],
    build:['Construção','+3 kits'],duel:['Duelos','+5 de influência'],
    lead:['Liderança','+8 de influência'],command:['Marechal','+50 vagas na guarda'],
    qi:['Cultivo','+5 de Qi'],trade:['Comércio','+20 de ouro']
  };
  const work={
    fish:{name:'Pescar',doing:'Pescando',scene:'river',food:2},
    duel:{name:'Treinar',doing:'Treinando',scene:'yard',qi:1},
    cook:{name:'Cozinhar',doing:'Cozinhando',scene:'kitchen',food:1},
    build:{name:'Construir',doing:'Construindo',scene:'forest',gold:2},
    lead:{name:'Liderar',doing:'Liderando',scene:'hall',age:12},
    command:{name:'Comandar',doing:'Comandando',scene:'yard',age:12},
    qi:{name:'Meditar',doing:'Meditando',scene:'forest',age:12,qi:3},
    trade:{name:'Negociar',doing:'Negociando',scene:'village',age:12,gold:3}
  };
  const periods=['Manhã','Meio-dia','Tarde','Pôr do sol','Noite','Madrugada'];
  const resting=s=>s.life.period>=4;
  const rarities={common:'Comum',uncommon:'Incomum',rare:'Raro'};
  const odds={common:68,uncommon:25,rare:7};
  const practiceChance=[100,25,12,7,3,0];
  const reserves={gold:400,food:180,qi:160};
  // Rotinas longas deixam espaço para os dias tranquilos. Pausar, conversar
  // ou dormir não zera a sequência nem altera as probabilidades por raridade.
  const eventChance=l=>!l.focus ? .005 : l.streak<7 ? .09 : l.streak<30 ? .03 : .015;
  const thresholds=[0,1,6,20,55,120],speeds=[.5,1,2,4,8,'max'];
  const level=(s,key)=>thresholds.filter(t=>s.life.xp[key]>=t).length-1;
  const adult=s=>s.life.age>=18;
  const current=s=>s.life.scene||JadeStories.find(e=>e.id===s.life.event);
  const purse=s=>adult(s)?s:s.life.bag;
  const unlocked=(s,c)=>(!c.need||level(s,c.need.skill)>=c.need.level)&&
    Object.keys(goods).every(k=>!(c[k]<0)||purse(s)[k]>=-c[k]);
  const stage=s=>adult(s)?'Chefia':s.life.age>=16?'Herdeiro':s.life.age>=12?'Aprendiz':'Infância';
  const time=s=>periods[s.life.period];
  const hero=s=>adult(s)?Jade.chief(s)?.name||'Yun':'Yun';
  const season=s=>Jade.seasons[Math.floor((s.life.day-1)/90)];
  const day=s=>'Dia '+s.life.day+' · '+season(s);
  const open=s=>s.life&&!s.gameOver&&!s.life.event&&!s.life.result;
  const substitute=(s,str)=>str.replaceAll('{nome}',()=>Jade.find(s,s.life.actor)?.name||'alguém da Casa');
  const goods={food:'comida',gold:'ouro',qi:'Qi'};
  function start(seed='Jade-108',house=''){
    const s=Jade.household(seed,house);
    s.life={age:8,day:1,period:0,focus:null,streak:0,event:null,actor:null,result:null,history:[],seen:[],
      met:false,fast:0,pendingPeriod:false,bonds:{},speed:1,practiced:{},last:null,follow:false,
      xp:Object.fromEntries(Object.keys(skills).map(k=>[k,0])),bag:{gold:0,food:0,qi:0},
      rng:(s.rng^2386019)>>>0,origin:null};
    return household(s);
  }
  function household(s){
    const l=s.life;
    if(!l)return s;
    s.retired??=[];
    l.news??=[];
    l.insight??=0;
    l.effort??=0;
    l.mix??={rng:(l.rng^0x637ab421)>>>0,kind:'',repeat:0,lastDispute:null};
    l.target??=null;
    l.invites??={rng:(l.rng^0x9453a2e7)>>>0,last:null};
    Bonds.ensure(s);
    for(const id in l.bonds)if(!Jade.find(s,Number(id)))delete l.bonds[id];
    if(l.focus==='social'&&!Bonds.focus(s,l.target)){
      l.focus=l.target=null;
      l.streak=0;
    }
    return s;
  }
  function oldPeriod(hour){
    const h=hour%24;
    return h<6?5:h<11?0:h<14?1:h<17?2:h<20?3:4;
  }
  function migrate(s){
    const l=s.life;
    if(!l||l.period!=null)return household(s);
    if(l.day==null){
      // Prólogo original com três decisões por ano. Os ganhos já foram pagos.
      for(const k in skills){
        const old=[0,1,3,6,10,15].filter(t=>l.xp[k]>=t).length-1;
        l.xp[k]=Math.max(l.xp[k]||0,thresholds[old]||0);
      }
      Object.assign(l,{day:adult(s)?s.turn%4*90+1:1,actor:null,event:null,result:null,
        met:false,last:null,bonds:{},speed:1,follow:l.origin!=null&&!l.seen.some(x=>['bo','volta'].includes(x))});
      delete l.trained;delete l.part;
      updateBonuses(s);
    }
    // No relógio antigo os eventos já tinham consumido a hora da tarefa.
    // Só o trabalho que ainda estava em curso vira foco. Não simular tempo offline.
    l.period=oldPeriod(l.hour??8);
    l.streak=0;l.focus=Object.hasOwn(work,l.task?.key)?l.task.key:null;
    l.fast=0;l.pendingPeriod=false;l.practiced={};
    delete l.fastTotal;delete l.task;delete l.hour;
    for(const item of [...l.history,l.last]){
      if(!item)continue;
      if(item.hour!=null){item.period=oldPeriod(item.hour);delete item.hour}
      item.title=item.title.replace(/ · [0-9]+ h$/,'');
    }
    return household(s);
  }
  function random(l){
    l.rng=(Math.imul(1664525,l.rng)+1013904223)>>>0;
    return l.rng/4294967296;
  }
  const pick=(l,pool)=>pool[Math.floor(random(l)*pool.length)];
  function record(s,r){
    const l=s.life;
    l.history.unshift({age:l.age,day:l.day,period:l.period,...r});
    l.history.length=Math.min(80,l.history.length);
    l.last=r;
  }
  function updateBonuses(s){
    if(!adult(s))return;
    const n=k=>level(s,k);
    s.legacy={food:10*n('fish')+8*n('cook'),gold:20*n('trade'),qi:5*n('qi'),kits:3*n('build'),
      influence:8*n('lead')+5*n('duel'),slots:50*n('command')};
  }
  function gain(s,k,n){
    if(!n||!Object.hasOwn(skills,k))return 0;
    const l=s.life,add=Math.max(0,Math.min(n,thresholds.at(-1)-l.xp[k]));
    l.xp[k]+=add;
    updateBonuses(s);
    return add;
  }
  function reward(s,c,notes){
    const bag=adult(s)?s:s.life.bag;
    for(const k in goods)if(c[k]){bag[k]+=c[k];notes.push((c[k]>0?'+':'')+c[k]+' '+goods[k])}
  }
  function earn(s,k,amount,notes){
    if(!amount)return 0;
    const before=level(s,k),xp=gain(s,k,amount);
    if(xp)notes.push('+'+xp+' XP em '+skills[k][0]+(level(s,k)>before?' · Nível '+level(s,k):''));
    return xp;
  }
  // Uma pessoa mais experiente ajuda a entender a técnica ao praticar em dupla.
  function chanceFor(s,c){
    if(!c.join)return c.chance;
    const partner=Bonds.routine(s,s.life.actor);
    const advantage=(partner?.level||0)-level(s,c.skill);
    return c.chance+5*Math.max(0,advantage);
  }
  function share(s,id,change,text,notes){
    const old=Bonds.profile(s,id);
    if(!old)return;
    const delta=Bonds.adjust(s,id,change,text);
    const link=s.life.bonds[id];
    link.last=Bonds.stamp(s.life);
    Bonds.remember(s,id,text);
    if(delta)notes.push((delta>0?'+':'')+delta+' de opinião');
    const bond=Bonds.profile(s,id).bond;
    if(bond!==old.bond)notes.push(bond);
  }
  // A prévia e a resolução usam as mesmas mudanças efetivas. Um vínculo
  // saturado não paga uma escolha e uma habilidade no teto não rende XP.
  const supplies={cook:'gold',build:'gold',trade:'food',lead:'food',command:'food',duel:'qi',fish:'qi',qi:'food'};
  const limited=(initial,n)=>Math.max(-100,Math.min(100,initial+(n||0)))-initial;
  function terms(s,c,success=true){
    const l=s.life,a=l.actor,b=l.other;
    const opinion=a==null?0:limited(Bonds.profile(s,a)?.opinion||0,c.opinion);
    const other=b==null?0:limited(Bonds.profile(s,b)?.opinion||0,c.other);
    const pair=c.mutual&&Bonds.routine(s,a)?.peers.find(p=>p.id===b);
    const mutual=pair?limited(pair.opinion,c.mutual):0;
    const xp=success&&c.xp?Math.max(0,Math.min(c.xp,thresholds.at(-1)-l.xp[c.skill])):0;
    const stock={};
    for(const k in goods)if(c[k]&&(c[k]<0||success||!c.miss))stock[k]=c[k];
    const changes=[opinion,other,mutual,...Object.values(stock)];
    const insight=!xp&&!changes.some(n=>n>0);
    let effort=false;
    if(!changes.some(n=>n<0)){
      // Sem provisões, o personagem cumpre a tarefa no período seguinte.
      const cost=c.cost||(c.opinion>0?'food':supplies[c.skill]);
      if(cost in goods&&!c[cost]&&purse(s)[cost]>=1)stock[cost]=-1;
      else effort=true;
    }
    return {opinion,other,mutual,xp,stock,effort,insight};
  }
  function announce(s,item){
    const l=s.life;
    l.news.unshift({age:l.age,day:l.day,period:l.period,...item});
    if(l.news.length>20)l.news.pop();
  }
  function choose(s,i){
    const l=s.life;
    if(!l||s.gameOver||l.result||!Number.isInteger(i))return false;
    const e=current(s),c=e?.choices[i];
    if(!c||!unlocked(s,c))return false;
    if(e.id==='carpa'){l.origin=i;l.follow=true}
    if(['bo','volta'].includes(e.id))l.follow=false;
    const success=c.chance==null||random(l)*100<chanceFor(s,c);
    const text=substitute(s,(!success&&c.miss)||c.result),notes=[];
    const t=terms(s,c,success);
    const xp=earn(s,c.skill,t.xp,notes);
    reward(s,t.stock,notes);
    if(t.effort){l.effort++;notes.push('−1 período livre')}
    if(t.insight){l.insight++;notes.push('+1 inspiração')}
    const describe=(n,name)=>{if(n)notes.push((n>0?'+':'')+n+' '+name)};
    if(e.dispute){
      for(const [id,n] of [[l.actor,t.opinion],[l.other,t.other]]){
        const delta=Bonds.adjust(s,id,n,text);
        l.bonds[id].last=Bonds.stamp(l);
        describe(delta,'com '+Jade.find(s,id).name);
      }
      const delta=Bonds.resolvePair(s,l.actor,l.other,t.mutual,text);
      describe(delta,'entre os dois');
      announce(s,{a:l.actor,b:l.other,text,delta});
    }else if(e.company&&c.join&&l.actor!=null){
      share(s,l.actor,t.opinion,text,notes);
      if(Bonds.learn(s,l.actor,e.activity))notes.push(Jade.find(s,l.actor).name+' ganhou 1 XP em '+skills[e.activity][0]);
    }else if(e.social&&l.actor!=null){
      share(s,l.actor,t.opinion,text,notes);
    }else if(!e.company&&l.actor!=null){
      describe(Bonds.adjust(s,l.actor,t.opinion,text),'de opinião');
    }
    const close=substitute(s,(!success&&c.closeMiss)||c.close||'Vou me lembrar disso.');
    l.result={i,title:substitute(s,e.title),action:substitute(s,c.label),text,xp,success,close,rarity:e.rarity,
      note:notes.join(' · '),effort:t.effort,insight:t.insight};
    if(l.actor!=null)l.result.with=Jade.find(s,l.actor)?.name;
    if(e.dispute)l.result.with+=' e '+Jade.find(s,l.other).name;
    record(s,l.result);
    return true;
  }
  function next(s){
    const l=s.life;
    if(!l||s.gameOver||!l.result)return false;
    if(l.event)l.seen=[l.event,...l.seen.filter(id=>id!==l.event)].slice(0,25);
    const occupied=l.actor??l.result.person??null;
    const simulated=!!l.scene?.dispute;
    l.actor=l.event=l.result=l.scene=l.other=null;
    if(l.pendingPeriod)advance(s,occupied,simulated);
    return true;
  }
  function talk(s,id,key){
    if(!open(s)||s.life.fast)return false;
    const r=Bonds.interact(s,id,key);
    if(!r)return false;
    Bonds.remember(s,id,r.text);
    s.life.pendingPeriod=true;
    const reply={talk:'Que bom ter esse tempo juntos.',gift:'Amanhã eu trago mais.',help:'Um dia vou retribuir.',
      mend:'Vamos recomeçar.',advice:'Vou guardar esse conselho.',boast:'O próximo duelo será diferente.'};
    s.life.result={...r,person:id,close:reply[key]};
    record(s,s.life.result);
    return true;
  }
  function canBegin(s,k){
    return !!(open(s)&&Object.hasOwn(work,k)&&s.life.age>=(work[k].age||8));
  }
  function begin(s,key){
    if(!canBegin(s,key))return false;
    // A troca feita durante o descanso só produz efeito pela manhã.
    if(s.life.focus!==key)s.life.streak=0;
    s.life.focus=key;
    s.life.target=null;
    s.life.fast=0;
    return true;
  }
  function approach(s,id){
    if(!open(s)||!Bonds.focus(s,id))return false;
    const l=s.life;
    if(l.target!==id)l.streak=0;
    l.target=id;l.focus='social';l.fast=0;
    return true;
  }
  function cancel(s){
    if(!open(s)||(!s.life.focus&&!s.life.fast))return false;
    if(s.life.fast)s.life.fast=0;
    else {s.life.focus=null;s.life.target=null;s.life.streak=0}
    return true;
  }
  function runDays(s,days){
    const l=s.life;
    if(!open(s)||l.fast||!Number.isInteger(days)||days<1||days>90)return false;
    l.fast=Math.min(days*periods.length,(90-(l.day-1)%90)*periods.length-l.period);
    return true;
  }
  function practice(s,key){
    const l=s.life,w=work[key],notes=[];
    const chance=practiceChance[level(s,key)];
    let xp=earn(s,key,chance===100||chance>0&&random(l)*100<chance?1:0,notes);
    if(l.insight&&!xp){
      l.insight--;
      notes.push('Inspiração');
      xp=earn(s,key,1,notes);
      if(!xp)reward(s,{qi:1},notes);
    }
    // Uma entrega diária por ofício, mesmo ao alternar focos.
    if(!l.practiced[key]){
      // A bolsa infantil só limita o ganho automático. Nunca retirar bens
      // recebidos por escolhas, interações ou por uma partida anterior.
      if(adult(s))reward(s,w,notes);
      else for(const k in goods){
        const amount=Math.min(w[k]||0,Math.max(0,reserves[k]-l.bag[k]));
        if(amount)reward(s,{[k]:amount},notes);
      }
      l.practiced[key]=true;
    }
    if(xp||notes.length)record(s,{title:skills[key][0],note:notes.join(' · '),xp});
  }
  function draw(s,key){
    const l=s.life,context={...s,life:{...l,fast:0}};
    const persons=s.people.map(p=>({id:p.id,info:Bonds.profile(context,p.id)})).filter(p=>p.info?.available);
    const actors=e=>persons.filter(p=>!e.bond||p.info.bond===e.bond);
    const eligible=JadeStories.filter(e=>!e.social&&!e.company&&e.minAge<=l.age&&(!adult(s)||e.minAge>=16||e.bond||e.activity||e.valley)
      &&(e.season==null||e.season===Math.floor((l.day-1)/90))
      &&(!e.activity||e.activity===key)&&(!e.text.includes('{nome}')||actors(e).length)
      &&(!e.once||(e.id==='carpa'&&l.origin==null)||(l.follow&&e.id===(l.origin===1?'bo':'volta'))));
    const special=eligible.filter(e=>e.bond&&!l.seen.slice(0,5).includes(e.id));
    const ambient=eligible.filter(e=>!e.bond&&!e.activity);
    const specific=eligible.filter(e=>e.activity&&e.activity===key);
    const mix=l.mix,split=mix.repeat>=2;
    const outside=!specific.length||split&&mix.kind==='focus'||
      (mix.kind&&!(split&&mix.kind==='world')&&random(mix)<.38);
    let pool=outside?ambient:specific;
    if(special.length&&random(l)<.12)pool=special;
    if(!pool.length)pool=specific;
    if(!pool.length)return;
    const follow=pool.find(e=>e.id==='bo'||e.id==='volta');
    const e=follow&&!l.seen.slice(0,2).includes('carpa')?follow:story(l,pool);
    encounter(l,e,e.text.includes('{nome}')?pick(l,actors(e)).id:null);
  }
  function story(l,pool){
    // Sortear a categoria antes da cena mantém o peso dos raros estável
    // mesmo se um ofício ganhar mais histórias que os outros.
    const tiers=Object.keys(odds).filter(k=>pool.some(e=>e.rarity===k));
    let roll=random(l)*tiers.reduce((total,k)=>total+odds[k],0);
    const rarity=tiers.find(k=>(roll-=odds[k])<0);
    pool=pool.filter(e=>e.rarity===rarity);
    const fresh=pool.filter(e=>!l.seen.includes(e.id));
    return fresh.length?pick(l,fresh):pool.sort((a,b)=>l.seen.indexOf(b.id)-l.seen.indexOf(a.id))[0];
  }
  function encounter(l,e,id){
    const kind=e.activity||e.social?'focus':e.dispute?'clash':'world';
    l.mix.repeat=l.mix.kind===kind?l.mix.repeat+1:1;
    l.mix.kind=kind;
    l.actor=id;l.event=e.id;l.met=true;l.pendingPeriod=true;
  }
  // Convites usam um sorteio à parte. Um encontro já sorteado tem prioridade.
  function invite(s){
    const l=s.life,r=l.invites,day=l.routines.days+(l.period===0?1:0);
    if(r.last!=null&&day-r.last<4||l.mix.kind==='focus'&&l.mix.repeat>=2)return;
    const candidates=[];
    for(const p of s.people){
      if(Bonds.focus(s,p.id)!==l.focus||!Bonds.freeNow(s,p.id))continue;
      const n=l.bonds[p.id]?.opinion||0;
      if(n<=-25)continue;
      candidates.push(p.id);
      if(n>=30)candidates.push(p.id);
    }
    if(!candidates.length)return;
    const rate=r.last==null ? .10 : eventChance(l)*.55;
    if(random(r)>=rate)return;
    r.last=day;
    encounter(l,JadeStories.find(e=>e.company&&e.activity===l.focus),pick(r,candidates));
  }
  // O foco de aproximação ocupa o lugar de um ofício. As conversas comuns
  // entram direto no diário, e só as cenas com escolhas interrompem o tempo.
  function visit(s){
    const l=s.life,id=l.target;
    if(!Bonds.freeNow(s,id))return null;
    l.practiced.social=true;
    if(!l.met&&!(l.mix.kind==='focus'&&l.mix.repeat>=2)&&random(l)<1-(1-eventChance(l))**3){
      encounter(l,story(l,JadeStories.filter(e=>e.social&&e.minAge<=l.age)),id);
    }else{
      const [action,text]=Bonds.topic(s,id),p=Jade.find(s,id),notes=[];
      const opinion=Bonds.profile(s,id).opinion;
      share(s,id,opinion<30?3:1,text,notes);
      const link=l.bonds[id];
      link.talks=(link.talks||0)+1;
      if(notes.length)record(s,{title:p.name,action,text,note:notes.join(' · ')});
    }
    return id;
  }
  function inherit(s){
    const old=Jade.chief(s),l=s.life;
    // O antigo chefe conserva a identidade, os contatos e um ramo de discípulos.
    const yun={...old,id:s.nextId++,face:Array.from({length:16},(_,i)=>i).find(f=>!s.people.some(p=>p.face===f)),age:18,name:'Yun',young:true,level:2,progress:35+level(s,'qi')*10,
      skill:70+level(s,'lead')*6};
    old.guard=0;
    for(const p of Jade.children(s,old.id).slice(0,2))p.parent=yun.id;
    for(const land of s.lands)if(land.manager===old.id)land.manager=yun.id;
    old.parent=yun.id;s.chief=yun.id;s.people.unshift(yun);
    for(const k in l.bag)s[k]+=l.bag[k];
    updateBonuses(s);
    Jade.log(s,'Yun recebeu o selo e assumiu a chefia da '+s.name+'.');
    l.event='selo-da-casa';l.met=true;
  }
  function succeed(s){
    const l=s.life,successor=l.routines.members[s.chief];
    // A chefia mantém o legado e leva consigo o aprendizado e os vínculos
    // pessoais que tinha com os demais membros antes da sucessão.
    if(successor){
      for(const k in skills)l.xp[k]=Math.max(l.xp[k],successor.xp[k]);
      updateBonuses(s);
    }
    for(const p of s.people){
      if(p.id===s.chief)continue;
      p.loyalty=Math.max(0,Math.min(100,p.loyalty-(l.bonds[p.id]?.bonus||0)));
    }
    l.bonds={};
    for(const {a,b,opinion,memory} of Object.values(l.routines.links)){
      if(a===s.chief||b===s.chief)Bonds.adjust(s,a===s.chief?b:a,opinion,memory);
    }
  }
  function farewell(s,lost,previous){
    const l=s.life,one=lost[0],names=lost.map(p=>p.name).join(', ');
    const old=l.bonds[one.id],memory=old?.memory;
    let text=lost.map(p=>p.name+' '+p.why+'.').join(' ');
    if(lost.some(p=>p.id===l.target))text+=' Seu foco de aproximação terminou.';
    if(previous!==s.chief)text+=' '+Jade.chief(s).name+' assume a chefia.';
    if(memory)text+=' Você se lembra do último encontro. '+memory;
    record(s,{title:'Em memória de '+names,text});
    if(l.event)return;
    l.scene={id:'despedida',memorial:true,minAge:8,scene:'forest',rarity:'rare',
      title:'Lanternas ao vento',text,departed:one,
      choices:[
        {label:'Escrever as lembranças da Casa',skill:'lead',xp:2,cost:'time',
          result:'Ao amanhecer, cada pessoa acrescenta uma lembrança sua ao livro da Casa.',close:'Enquanto contarmos essas histórias, a memória vive.'},
        {label:'Plantar um salgueiro',skill:'build',xp:1,qi:3,cost:'gold',
          result:'Mãos de todas as idades firmam a terra ao redor da muda. A primeira folha se abre.',close:'Vamos cuidar desta árvore juntos.'},
        {label:'Reunir a Casa à mesa',skill:'cook',xp:2,qi:2,cost:'food',
          result:'O cheiro da sopa traz todos para perto. Por um instante, o salão volta a ter risos.',close:'Ainda temos uns aos outros.'}
      ]};
    l.event=l.scene.id;l.met=true;l.pendingPeriod=false;
  }
  function dawn(s){
    const l=s.life;
    if(l.focus&&l.practiced[l.focus])l.streak++;
    l.day=l.day%360+1;l.met=false;l.practiced={};
    if((l.day-1)%90!==0)return;
    l.fast=0;
    const prev=s.chief,prior=s.retired[0];
    if(adult(s)){
      Jade.turn(s);
      if(s.gameOver)return;
      l.age=Jade.chief(s).age;
      if(prev!==s.chief)succeed(s);
    }else if(l.day===1){
      l.age++;
      Jade.ageHouse(s);
      if(s.gameOver)return;
      if(adult(s))inherit(s);
    }
    const wasSocial=l.focus==='social';
    const lost=[];
    for(const p of s.retired){
      if(p===prior)break;
      if(p.why.startsWith('morreu'))lost.push(p);
    }
    if(lost.length)farewell(s,lost,prev);
    household(s);
    record(s,{title:season(s)+' · '+l.age+' anos',note:l.day===1?'Feliz aniversário!':'Nova estação'});
    if(wasSocial&&!l.focus)record(s,{title:'Aproximação encerrada',note:'Escolha outro foco'});
  }
  function intervene(s,item){
    const l=s.life,m=l.mix,day=l.routines.days;
    if(!item.clash||l.met||!Bonds.freeNow(s,item.a)||!Bonds.freeNow(s,item.b))return false;
    if(m.lastDispute!=null&&(day-m.lastDispute<8||random(m)>=.18))return false;
    const e=Bonds.dispute(s,item.a,item.b,item.skill);
    if(!e)return false;
    l.scene=e;l.other=item.b;m.lastDispute=day;
    encounter(l,e,item.a);
    return true;
  }
  function advance(s,occupied=null,simulated=false,allowDispute=false){
    const l=s.life;
    // Uma discussão já consumiu a simulação dos moradores neste período.
    if(!resting(s)&&!simulated){
      for(const item of Bonds.simulate(s,occupied)){
        announce(s,item);
        if(allowDispute&&intervene(s,item))return;
      }
    }
    l.pendingPeriod=false;
    if(l.fast)l.fast--;
    l.period=(l.period+1)%periods.length;
    if(l.period===0)dawn(s);
  }
  function tick(s){
    if(!open(s))return false;
    const l=s.life;
    let occupied=null;
    const busy=l.effort>0;
    if(!resting(s)){
      if(busy)l.effort--;
      else if(l.focus==='social'){
        occupied=visit(s);
        if(!l.met&&occupied==null&&random(l.mix)<eventChance(l)*.65)draw(s,null);
      }else{
        if(l.focus)practice(s,l.focus);
        if(!l.met&&random(l)<eventChance(l))draw(s,l.focus);
        if(l.focus&&!l.met)invite(s);
      }
      if(l.event)return true;
    }
    advance(s,occupied,false,!busy);
    return true;
  }
  // Em Máx não há espera entre períodos. O navegador pode respirar se
  // transcorrer um intervalo excepcionalmente longo sem encontros.
  function play(s,count){
    const head=s.chief,was=s.won,fast=!!s.life.fast;
    for(let i=0;i<count;i++){
      if(!tick(s)||s.gameOver||!open(s)||(fast&&!s.life.fast)||head!==s.chief||s.won!==was)return false;
    }
    return true;
  }
  globalThis.Life={start,migrate,current,level,thresholds,skills,choose,next,adult,unlocked,hero,stage,day,time,season,
    periods,resting,rarities,odds,terms,practiceChance,eventChance,reserves,begin,canBegin,approach,chanceFor,work,random,gain,talk,tick,play,runDays,cancel,speeds,substitute,goods};
})();
