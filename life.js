// A infância é um prólogo. A economia da Casa começa quando Yun recebe o selo.
(() => {
  'use strict';
  const skills={
    fish:['Pescaria','+10 de comida'],cook:['Cozinha','+8 de comida'],
    build:['Construção','+3 kits'],duel:['Duelos','+5 de influência'],
    lead:['Liderança','+8 de influência'],command:['Marechal','+50 vagas na guarda'],
    qi:['Cultivo','+5 de Qi'],trade:['Comércio','+20 de ouro']
  };
  const thresholds=[0,1,3,6,10,15];
  const level=(s,key)=>thresholds.filter(t=>s.life.xp[key]>=t).length-1;
  const adult=s=>s.life.age>=18;
  const current=s=>JadeStories.find(e=>e.id===s.life.event);
  const unlocked=(s,c)=>!c.need||level(s,c.need.skill)>=c.need.level;
  const stage=s=>adult(s)?'Chefia':s.life.age>=16?'Herdeiro':s.life.age>=12?'Aprendiz':'Infância';
  const time=s=>String(s.life.hour).padStart(2,'0')+'h';
  const hero=s=>adult(s)?Jade.chief(s)?.name||'Yun':'Yun';
  const day=s=>adult(s)?Jade.seasons[s.turn%4]:stage(s);
  function start(seed='Jade-108',house=''){
    const s=Jade.start(seed,house);
    s.life={age:8,hour:8,part:0,event:'carpa',result:null,history:[],seen:[],trained:false,
      xp:Object.fromEntries(Object.keys(skills).map(k=>[k,0])),bag:{gold:0,food:0,qi:0},
      rng:(s.rng^2386019)>>>0,origin:null};
    return s;
  }
  function random(l){
    l.rng=(Math.imul(1664525,l.rng)+1013904223)>>>0;
    return l.rng/4294967296;
  }
  const duration=(s,i)=>2+((s.life.rng%3+s.life.part+i)%3);
  function updateBonuses(s){
    if(!adult(s))return;
    const n=k=>level(s,k);
    s.legacy={food:10*n('fish')+8*n('cook'),gold:20*n('trade'),qi:5*n('qi'),kits:3*n('build'),
      influence:8*n('lead')+5*n('duel'),slots:50*n('command')};
  }
  function choose(s,i){
    const l=s.life;
    if(!l||s.gameOver||l.result||!Number.isInteger(i))return false;
    const e=current(s),c=e?.choices[i];
    if(!c||!unlocked(s,c))return false;
    if(e.id==='carpa')l.origin=i;
    const before=level(s,c.skill),hours=duration(s,i);
    l.xp[c.skill]+=c.xp;
    l.hour+=hours;
    for(const k of Object.keys(l.bag))(adult(s)?s:l.bag)[k]+=c[k]||0;
    l.result={i,hours,up:level(s,c.skill)>before};
    l.history.unshift({age:l.age,hour:l.hour,title:e.title,action:c.label,text:c.result,skill:c.skill,xp:c.xp});
    if(l.history.length>80)l.history.pop();
    updateBonuses(s);
    return true;
  }
  function train(s,k){
    const l=s.life;
    if(!l||s.gameOver||l.trained||l.result||l.age<12||!Object.hasOwn(skills,k)||level(s,k)>=5)return false;
    l.trained=true;l.hour++;l.xp[k]++;
    l.history.unshift({age:l.age,hour:l.hour,title:'Treino de '+skills[k][0],text:'Uma hora de prática.',skill:k,xp:1});
    l.history.length=Math.min(80,l.history.length);
    updateBonuses(s);
    return true;
  }
  function draw(s){
    const l=s.life,previous=current(s);
    if(l.age===9&&l.part===0)return l.origin===1?'bo':'volta';
    if(l.age===18&&!s.turn&&!l.part)return 'selo-da-casa';
    const pool=JadeStories.filter(e=>e.minAge<=l.age&&(!adult(s)||e.minAge>=16)&&!e.once);
    let available=pool.filter(e=>!l.seen.includes(e.id)&&e.id!==previous.id);
    if(!available.length){l.seen=[];available=pool.filter(e=>e.id!==previous.id)}
    const other=available.filter(e=>e.scene!==previous.scene);
    if(other.length)available=other;
    const fresh=available.filter(e=>e.minAge===(adult(s)?18:l.age>=16?16:l.age>=12?12:8));
    if(fresh.length&&random(l)<.7)available=fresh;
    const special=available.filter(e=>e.choices.some(c=>c.need&&unlocked(s,c)));
    if(special.length&&random(l)<.43)available=special;
    return available[Math.floor(random(l)*available.length)].id;
  }
  function inherit(s){
    const p=Jade.chief(s),l=s.life;
    Object.assign(p,{age:18,name:'Yun',young:true,level:2,progress:35+level(s,'qi')*10,skill:70+level(s,'lead')*6});
    for(const k of Object.keys(l.bag))s[k]+=l.bag[k];
    updateBonuses(s);
    Jade.log(s,'Yun recebeu o selo e assumiu a chefia da '+s.name+'.');
  }
  function next(s){
    const l=s.life;
    if(!l||s.gameOver||!l.result)return false;
    l.seen.push(l.event);l.result=null;l.part++;
    if(l.part===3){
      l.trained=false;l.hour=8;l.part=0;
      if(adult(s)){
        Jade.turn(s);
        if(s.gameOver)return true;
        l.age=Jade.chief(s).age;
      }else{
        l.age++;
        if(adult(s))inherit(s);
      }
    }
    l.event=draw(s);
    return true;
  }
  globalThis.Life={start,current,level,thresholds,skills,choose,next,train,adult,unlocked,duration,hero,stage,day,time};
})();
