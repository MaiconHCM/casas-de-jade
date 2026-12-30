'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
for(const part of ['economy','game','stories','relations','life'])require('./'+part+'.js');

const copy=s=>JSON.parse(JSON.stringify(s));
const reload=s=>Life.migrate(copy(s));
const levels=Object.keys(Life.skills);
const goods=Object.keys(Life.goods);
const purse=s=>Life.adult(s)?s:s.life.bag;
const opinion=(s,id)=>id==null?0:Bonds.profile(s,id).opinion;
const mutual=s=>Bonds.routine(s,s.life.actor)?.peers.find(p=>p.id===s.life.other)?.opinion||0;
const totalXP=s=>levels.reduce((n,k)=>n+s.life.xp[k],0);
// Sorteios fixos próximos a zero e a um, sem substituir o gerador da partida.
const hit=1972,miss=1960;

function prepare(base,e,c,success,limit){
  const s=copy(base),l=s.life;
  l.event=e.id;
  l.actor=e.text.includes('{nome}')?3:null;
  l.rng=success?hit:miss;
  l.age=e.minAge;
  if(e.activity)l.focus=e.activity;
  if(c.need)l.xp[c.need.skill]=Life.thresholds[c.need.level];
  if(limit){
    for(const k of levels)l.xp[k]=Life.thresholds.at(-1);
    if(l.actor!=null)Bonds.adjust(s,l.actor,limit);
  }
  for(const k of goods)purse(s)[k]=limit?0:10;
  return s;
}

function checkEffects(s,i,success){
  const l=s.life,e=Life.current(s),c=e.choices[i];
  const label=e.id+' · '+c.label+' · '+(success?'acerto':'falha');
  const before=copy(s);
  const t=Life.terms(s,c,success);
  assert.ok(Life.unlocked(s,c),label);
  assert.deepEqual(copy(s),before,label+' alterou a partida ao prever o efeito');
  assert.ok(Life.choose(s,i),label);
  assert.equal(l.result.success,success,label);
  assert.equal(l.result.text,Life.substitute(s,(!success&&c.miss)||c.result),label);
  assert.equal(l.result.close,Life.substitute(s,(!success&&c.closeMiss)||c.close),label);
  assert.ok(l.result.close?.trim(),label);
  assert.doesNotMatch(l.result.close,/\{nome\}|undefined|NaN/i,label);
  const xp=totalXP(s)-totalXP(before);
  assert.equal(xp,t.xp,label);
  assert.equal(xp,l.result.xp,label);
  if(!success)assert.equal(xp,0,label);
  for(const key of levels){
    assert.equal(l.xp[key]-before.life.xp[key],key===c.skill?t.xp:0,label);
    assert.ok(l.xp[key]<=Life.thresholds.at(-1),label);
  }
  const actor=opinion(s,l.actor)-opinion(before,l.actor);
  const other=opinion(s,l.other)-opinion(before,l.other);
  const pair=mutual(s)-mutual(before);
  assert.equal(actor,t.opinion,label);
  assert.equal(other,t.other,label);
  assert.equal(pair,t.mutual,label);
  const effort=l.effort-before.life.effort,insight=l.insight-before.life.insight;
  assert.equal(effort,Number(t.effort),label);
  assert.equal(insight,Number(t.insight),label);
  const changes=[xp,actor,other,pair,insight,-effort];
  for(const key of goods){
    const delta=purse(s)[key]-purse(before)[key];
    assert.equal(delta,t.stock[key]||0,label);
    assert.ok(purse(s)[key]>=0,label);
    if(!success&&c.miss&&c[key]>0)assert.ok(delta<=0,label);
    changes.push(delta);
  }
  assert.ok(changes.some(n=>n>0),label+' sem benefício');
  assert.ok(changes.some(n=>n<0),label+' sem contrapartida');
  assert.equal(l.history.length,Math.min(before.life.history.length+1,80),label);
  assert.equal(l.history[0].close,l.result.close,label);
}

test('as escolhas de todas as histórias têm ganhos e custos reais, inclusive em falhas e nos limites',()=>{
  const base=Life.start('Jade-108');
  let choices=0,failures=0;
  for(const e of JadeStories){
    for(const [i,c] of e.choices.entries()){
      choices++;
      for(const limit of [0,100,-100]){
        checkEffects(prepare(base,e,c,true,limit),i,true);
        if(c.chance!=null){
          checkEffects(prepare(base,e,c,false,limit),i,false);
          if(!limit)failures++;
        }
      }
    }
  }
  assert.ok(choices>=319);
  assert.ok(failures>=180);
});

test('um benefício limitado não é cobrado ou pago além do saldo possível',()=>{
  const s=Life.start('Jade-108'),l=s.life;
  l.event='selo-da-casa';
  l.age=18;
  l.xp.command=Life.thresholds.at(-1)-1;
  const i=Life.current(s).choices.findIndex(c=>c.skill==='command');
  assert.equal(Life.terms(s,Life.current(s).choices[i]).xp,1);
  const before=copy(l.bag);
  checkEffects(s,i,true);
  assert.equal(l.xp.command,Life.thresholds.at(-1));
  assert.deepEqual(l.bag,before,'a chefia deve usar os recursos da Casa');
  const t=Life.start('Jade-108');
  t.life.event='pedra-lisa';
  t.life.actor=3;
  Bonds.adjust(t,3,99);
  t.life.bag.food=1;
  const c=Life.current(t).choices[0];
  const terms=Life.terms(t,c);
  assert.equal(terms.opinion,1);
  assert.equal(terms.stock.food,-1);
  checkEffects(t,0,true);
  assert.equal(opinion(t,3),100);
  assert.equal(t.life.bag.food,0);
});

test('o esforço ocupa o próximo período ativo e a inspiração só é gasta quando a prática não rende XP',()=>{
  const s=Life.start('Jade-108'),l=s.life;
  Life.begin(s,'fish');
  Object.assign(l,{event:'sino',met:true,period:3,pendingPeriod:true});
  checkEffects(s,0,true);
  assert.deepEqual([l.effort,l.insight],[1,1]);
  assert.ok(Life.next(s));
  const r=reload(s);
  for(const expected of [4,5]){
    assert.equal(r.life.period,expected);
    Life.tick(r);
    assert.deepEqual([r.life.effort,r.life.insight],[1,1]);
  }
  r.life.met=true;
  assert.ok(Life.tick(r));
  assert.deepEqual([r.life.period,r.life.effort,r.life.insight,r.life.xp.fish,r.life.bag.food],[1,0,1,0,0]);
  assert.ok(Life.tick(r));
  assert.equal(r.life.xp.fish,1);
  assert.equal(r.life.insight,1,'o primeiro XP é garantido pela prática');
  r.life.rng=miss;
  assert.ok(Life.tick(r));
  assert.equal(r.life.xp.fish,2);
  assert.equal(r.life.insight,0);
  assert.match(r.life.last.note,/Inspiração/i);
  assert.equal(r.life.bag.food,Life.work.fish.food);
});

test('a inspiração de uma tentativa frustrada também vale quando a habilidade já está no máximo',()=>{
  const s=Life.start(),l=s.life;
  Life.begin(s,'fish');
  Object.assign(l,{event:'pedra-lisa',actor:3,rng:miss,met:true,pendingPeriod:true});
  l.xp.fish=Life.thresholds.at(-1);
  l.bag.food=1;
  checkEffects(s,1,false);
  assert.equal(l.insight,1);
  assert.equal(l.bag.food,0);
  assert.equal(l.effort,0);
  assert.ok(Life.next(s));
  assert.ok(Life.tick(s));
  assert.equal(l.insight,0);
  assert.equal(l.xp.fish,Life.thresholds.at(-1));
  assert.equal(l.bag.qi,1);
});

function nextDispute(s){
  for(let i=0;i<365*6;i++){
    assert.ok(Life.tick(s));
    const e=Life.current(s);
    if(!e)continue;
    if(e.dispute)return e;
    const iChoice=e.choices.findIndex(c=>Life.unlocked(s,c));
    assert.ok(iChoice>=0,e.id);
    assert.ok(Life.choose(s,iChoice));
    assert.ok(Life.next(s));
  }
  assert.fail('nenhuma discussão ocorreu ao longo de um ano');
}

test('uma discussão real pode ser resolvida por qualquer uma das quatro escolhas, sem simular o período duas vezes',()=>{
  const s=Life.start('Jade-108');
  const e=nextDispute(s),l=s.life,clash=l.news[0];
  assert.ok(clash.clash);
  assert.equal(e.id,'discussao-'+clash.skill);
  assert.equal(l.actor,clash.a);
  assert.equal(l.other,clash.b);
  const [a,b]=[l.actor,l.other];
  for(const [i,c] of e.choices.entries()){
    const r=reload(s);
    assert.deepEqual(Life.current(r),e);
    if(c.need)r.life.xp[c.need.skill]=Life.thresholds[c.need.level];
    r.life.bag.food=2;
    const before=copy(r);
    checkEffects(r,i,true);
    assert.equal(opinion(r,a)-opinion(before,a),c.opinion);
    assert.equal(opinion(r,b)-opinion(before,b),c.other);
    assert.equal(mutual(r)-mutual(before),c.mutual);
    assert.equal(r.life.news[0].text,c.result);
    assert.equal(r.life.news[0].delta,c.mutual);
    const back=reload(r),paid=copy(back);
    assert.equal(Life.choose(back,i),false);
    assert.equal(Life.tick(back),false);
    assert.deepEqual(copy(back),paid);
    assert.ok(Life.next(back));
    assert.equal(back.life.period,l.period+1);
    assert.equal(back.life.event,null);
    assert.equal(back.life.other,null);
    assert.equal(back.life.scene,null);
    assert.deepEqual(back.life.routines,paid.life.routines);
    assert.deepEqual(back.life.bag,paid.life.bag);
    assert.deepEqual(back.life.news,paid.life.news);
    assert.equal(Life.next(back),false);
    assert.equal(back.life.period,l.period+1);
  }
  const day=l.mix.lastDispute;
  assert.ok(Life.choose(s,2));
  assert.ok(Life.next(s));
  nextDispute(s);
  assert.ok(l.mix.lastDispute-day>=8);
});

test('a conciliação especial exige nível e provisões, sem consumir nada ao recusar a escolha',()=>{
  const s=Life.start('Jade-108'),e=nextDispute(s);
  const i=e.choices.findIndex(c=>c.food===-2),c=e.choices[i];
  for(const [food,level] of [[1,c.need.level],[2,c.need.level-1],[0,0]]){
    s.life.bag.food=food;
    s.life.xp[c.need.skill]=Life.thresholds[level];
    const before=copy(s);
    assert.equal(Life.unlocked(s,c),false);
    assert.equal(Life.choose(s,i),false);
    assert.deepEqual(copy(s),before);
    assert.ok(e.choices.slice(0,3).every(option=>Life.unlocked(s,option)));
  }
  s.life.xp[c.need.skill]=Life.thresholds[c.need.level];
  s.life.bag.food=2;
  checkEffects(s,i,true);
  assert.equal(s.life.bag.food,0);
});
