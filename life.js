// Um passo do motor é sempre uma hora. A interface só muda o ritmo dos passos.
(() => {
  'use strict';
  const skills={
    fish:['Pescaria','+10 de comida'],cook:['Cozinha','+8 de comida'],
    build:['Construção','+3 kits'],duel:['Duelos','+5 de influência'],
    lead:['Liderança','+8 de influência'],command:['Marechal','+50 vagas na guarda'],
    qi:['Cultivo','+5 de Qi'],trade:['Comércio','+20 de ouro']
  };
  const work={
    fish:{name:'Pescar',doing:'Pescando',hours:3,scene:'river',food:2},
    duel:{name:'Treinar',doing:'Treinando',hours:2,scene:'yard',qi:1},
    cook:{name:'Cozinhar',doing:'Cozinhando',hours:2,scene:'kitchen',food:1},
    build:{name:'Construir',doing:'Construindo',hours:3,scene:'forest',gold:2},
    lead:{name:'Liderar',doing:'Liderando',hours:2,scene:'hall',age:12},
    command:{name:'Comandar',doing:'Comandando',hours:3,scene:'yard',age:12},
    qi:{name:'Meditar',doing:'Meditando',hours:2,scene:'forest',age:12,qi:3},
    trade:{name:'Negociar',doing:'Negociando',hours:3,scene:'village',age:12,gold:3},
    sleep:{name:'Dormir',doing:'Dormindo',scene:'hall'}
  };
  const thresholds=[0,1,6,20,55,120],speeds=[.5,1,2,4,8];
  const level=(s,key)=>thresholds.filter(t=>s.life.xp[key]>=t).length-1;
  const adult=s=>s.life.age>=18;
  const current=s=>JadeStories.find(e=>e.id===s.life.event);
  const unlocked=(s,c)=>!c.need||level(s,c.need.skill)>=c.need.level;
  const stage=s=>adult(s)?'Chefia':s.life.age>=16?'Herdeiro':s.life.age>=12?'Aprendiz':'Infância';
  const time=s=>String(s.life.hour).padStart(2,'0')+'h';
  const hero=s=>adult(s)?Jade.chief(s)?.name||'Yun':'Yun';
  const season=s=>Jade.seasons[Math.floor((s.life.day-1)/90)];
  const day=s=>'Dia '+s.life.day+' · '+season(s);
  const open=s=>s.life&&!s.gameOver&&!s.life.event&&!s.life.result;
  const substitute=(s,str)=>str.replaceAll('{nome}',()=>Jade.find(s,s.life.actor)?.name||'alguém da Casa');
  const goods={food:'comida',gold:'ouro',qi:'Qi'};
  function start(seed='Jade-108',house=''){
    const s=Jade.start(seed,house);
    s.life={age:8,hour:8,event:null,result:null,history:[],seen:[],
      xp:Object.fromEntries(Object.keys(skills).map(k=>[k,0])),bag:{gold:0,food:0,qi:0},
      rng:(s.rng^2386019)>>>0,origin:null};
    return migrate(s);
  }
  function migrate(s){
    const l=s.life;
    if(!l||l.day!=null)return s;
    // Os salvamentos antigos contêm o XP já creditado da última decisão.
    for(const k in skills){
      const old=[0,1,3,6,10,15].filter(t=>l.xp[k]>=t).length-1;
      l.xp[k]=Math.max(l.xp[k]||0,thresholds[old]||0);
    }
    Object.assign(l,{day:adult(s)?s.turn%4*90+1:1,hour:l.hour%24,task:null,fast:0,
      actor:null,event:null,result:null,met:false,last:null,bonds:{},speed:1,
      follow:l.origin!=null&&!l.seen.some(x=>['bo','volta'].includes(x))});
    delete l.trained;delete l.part;
    updateBonuses(s);
    return s;
  }
  function random(l){
    l.rng=(Math.imul(1664525,l.rng)+1013904223)>>>0;
    return l.rng/4294967296;
  }
  const pick=(l,pool)=>pool[Math.floor(random(l)*pool.length)];
  function record(s,r){
    const l=s.life;
    l.history.unshift({age:l.age,day:l.day,hour:l.hour,...r});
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
    for(const k in goods)if(c[k]){bag[k]+=c[k];notes.push('+'+c[k]+' '+goods[k])}
  }
  function earn(s,k,amount,notes){
    if(!amount)return 0;
    const before=level(s,k),xp=gain(s,k,amount);
    if(xp)notes.push('+'+xp+' XP em '+skills[k][0]+(level(s,k)>before?' · Nível '+level(s,k):''));
    return xp;
  }
  function choose(s,i){
    const l=s.life;
    if(!l||s.gameOver||l.result||!Number.isInteger(i))return false;
    const e=current(s),c=e?.choices[i];
    if(!c||!unlocked(s,c))return false;
    if(e.id==='carpa'){l.origin=i;l.follow=true}
    if(['bo','volta'].includes(e.id))l.follow=false;
    const success=c.chance==null||random(l)*100<c.chance;
    const text=substitute(s,(!success&&c.miss)||c.result),notes=[];
    const xp=earn(s,c.skill,success?c.xp:0,notes);
    if(!success)notes.push('Sem ganho de XP');
    if(success||!c.miss)reward(s,c,notes);
    if(l.actor!=null){
      const change=Bonds.adjust(s,l.actor,c.opinion||0,text);
      if(change)notes.push((change>0?'+':'')+change+' de opinião');
    }
    l.result={i,title:substitute(s,e.title),action:substitute(s,c.label),text,xp,success,note:notes.join(' · ')};
    record(s,l.result);
    return true;
  }
  function next(s){
    const l=s.life;
    if(!l||s.gameOver||!l.result)return false;
    if(l.event)l.seen=[l.event,...l.seen.filter(id=>id!==l.event)].slice(0,25);
    l.actor=l.event=l.result=null;
    return true;
  }
  function talk(s,id,key){
    if(!open(s)||s.life.fast)return false;
    const r=Bonds.interact(s,id,key);
    if(!r)return false;
    // Só há conversas entre 6h e 22h. Não sortear outro encontro nesta hora.
    s.life.hour++;s.life.result={...r,person:id};
    record(s,s.life.result);
    return true;
  }
  function duration(s,k){
    const h=s.life.hour;
    return k==='sleep'?(h<6?6-h:30-h):work[k]?.hours;
  }
  function canBegin(s,k){
    const l=s.life,h=l.hour;
    return !!(open(s)&&!l.task&&!l.fast&&Object.hasOwn(work,k)&&
      (k==='sleep'?(h>=18||h<6):l.age>=(work[k].age||8)&&h>=6&&h+work[k].hours<=22));
  }
  function begin(s,key){
    if(!canBegin(s,key))return false;
    const total=duration(s,key);
    s.life.task={key,total,left:total};
    return true;
  }
  function cancel(s){
    if(!open(s)||(!s.life.task&&!s.life.fast))return false;
    s.life.task=null;s.life.fast=0;return true;
  }
  function runDays(s,days){
    const l=s.life;
    if(!open(s)||l.task||l.fast||!Number.isInteger(days)||days<1||days>90)return false;
    l.fast=Math.min(days*24,(90-(l.day-1)%90)*24-l.hour);
    return true;
  }
  function finish(s,key){
    const l=s.life,w=work[key],notes=[];
    l.task=null;
    if(key==='sleep'){l.last={title:'Bom dia',note:day(s)};return}
    const xp=earn(s,key,!level(s,key)||random(l)<.3?1:0,notes);
    reward(s,w,notes);
    record(s,{title:w.name+' · '+w.hours+' h',note:notes.join(' · ')||'Prática concluída',xp});
  }
  function draw(s,key){
    const l=s.life;
    const context={...s,life:{...l,task:null,fast:0}};
    const persons=s.people.map(p=>({id:p.id,info:Bonds.profile(context,p.id)})).filter(p=>p.info?.available);
    const actors=e=>persons.filter(p=>!e.bond||p.info.bond===e.bond);
    let pool=JadeStories.filter(e=>e.minAge<=l.age&&(!adult(s)||e.minAge>=16||e.bond||e.activity&&e.text.includes('{nome}'))
      &&(!e.activity||e.activity===key)&&(!e.text.includes('{nome}')||actors(e).length)
      &&(!e.once||(e.id==='carpa'&&l.origin==null)||(l.follow&&e.id===(l.origin===1?'bo':'volta'))));
    if(!pool.length)return;
    const related=pool.filter(e=>e.activity===key&&key);
    const special=pool.filter(e=>e.bond&&!l.seen.slice(0,5).includes(e.id));
    if(special.length&&random(l)<.32)pool=special;
    else if(related.length&&random(l)<.86)pool=related;
    const fresh=pool.filter(e=>!l.seen.includes(e.id));
    // Se o tema já se esgotou, recicle primeiro as histórias mais distantes.
    const e=fresh.length?pick(l,fresh):pick(l,pool.sort((a,b)=>l.seen.indexOf(b.id)-l.seen.indexOf(a.id)).slice(0,Math.ceil(pool.length/3)));
    if(e.text.includes('{nome}'))l.actor=pick(l,actors(e)).id;
    l.event=e.id;l.met=true;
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
  function midnight(s){
    const l=s.life;
    l.day=l.day%360+1;l.met=false;
    if((l.day-1)%90!==0)return;
    l.fast=0;
    if(adult(s)){
      const prev=s.chief;
      Jade.turn(s);
      if(s.gameOver)return;
      l.age=Jade.chief(s).age;
      if(prev!==s.chief)l.bonds={};
    }else if(l.day===1){
      l.age++;
      for(const p of s.people)p.age++;
      if(adult(s))inherit(s);
    }
    record(s,{title:season(s)+' · '+l.age+' anos',note:l.day===1?'Feliz aniversário!':'Nova estação'});
  }
  function tick(s){
    if(!open(s))return false;
    const l=s.life,key=l.task?.key,awake=l.hour>=6&&l.hour<22&&key!=='sleep';
    if(l.fast)l.fast--;
    l.hour=(l.hour+1)%24;
    if(l.hour===0)midnight(s);
    if(s.gameOver)return true;
    if(l.task&&!--l.task.left)finish(s,key);
    if(awake&&!l.met&&random(l)<(key ? .075 : .001))draw(s,key);
    return true;
  }
  globalThis.Life={start,migrate,current,level,thresholds,skills,choose,next,adult,unlocked,duration,hero,stage,day,time,season,
    begin,canBegin,work,random,gain,talk,tick,runDays,cancel,speeds,substitute,goods};
})();
