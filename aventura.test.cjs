'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
for(const n of ['economy','game','stories','relations','life','life-view'])require('./'+n+'.js');
const copy=s=>JSON.parse(JSON.stringify(s));
function answer(s,i=0){
  assert.ok(Life.choose(s,i));
  const html=LifeView.question(s,true);
  assert.equal((html.match(/<button/g)||[]).length,1);
  assert.ok(html.includes('data-action="continue"'));
  assert.ok(html.includes(s.life.result.close));
  assert.doesNotMatch(html,/Retomar foco|Ficar em pausa|undefined|NaN/);
  assert.ok(Life.next(s));
}

test('o atalho em Máx chega ao mesmo evento que a simulação passo a passo',()=>{
  for(const key of ['fish','social',null]){
    const a=Life.start('Cais-8');
    if(key==='social')assert.ok(Life.approach(a,3));
    else if(key)assert.ok(Life.begin(a,key));
    const b=copy(a);
    b.life.speed='max';
    for(let i=0;i<24;i++){
      let count=0;
      while(!a.life.event&&count++<5000)assert.ok(Life.tick(a));
      assert.ok(a.life.event);
      while(Life.play(b,600))assert.ok(b.life.routines.days<=a.life.routines.days);
      assert.deepEqual(copy(b),copy({...a,life:{...a.life,speed:'max'}}));
      const before=copy(b);
      assert.equal(Life.play(b,600),false);
      assert.deepEqual(copy(b),before);
      answer(a);answer(b);
    }
  }
});

test('o ofício e os laços convivem com histórias sazonais e conflitos da Casa',()=>{
  for(const k of ['fish','cook','social']){
    const kinds=new Set(),seasons=new Set();
    for(let j=0;j<8;j++){
      const s=Life.start('Ramo-'+j);
      if(k==='social')Life.approach(s,3);
      else Life.begin(s,k);
      let last=-1,series=0;
      for(let i=0;i<360*6-1;i++){
        Life.tick(s);
        const e=Life.current(s);
        if(!e)continue;
        const day=s.life.day;
        assert.notEqual(last,day);
        last=day;
        if(e.valley){
          assert.equal(e.season,Math.floor((day-1)/90));
          seasons.add(e.season);
        }
        if(e.activity)assert.equal(e.activity,k);
        if(e.social)assert.equal(s.life.actor,3);
        const part=e.dispute?'debate':e.social||e.activity?'foco':'vale';
        series=part==='foco'?series+1:0;
        assert.ok(series<=2);
        kinds.add(part);
        answer(s);
        assert.equal(s.life.focus,k);
      }
    }
    assert.equal(kinds.size,3);
    assert.equal(seasons.size,4);
  }
});

test('a morte de quem era o foco deixa uma lembrança e encerra a aproximação',()=>{
  for(const [seed,id] of [['Casa-6',1],['Casa-49',0]]){
    const s=Life.start(seed),p=Jade.find(s,id);
    assert.ok(Life.approach(s,id));
    Bonds.adjust(s,id,10,'Ainda lembro da sua primeira pescaria.');
    Object.assign(s.life,{day:360,period:5});
    Life.play(s,600);
    assert.equal(s.life.event,'despedida');
    assert.equal(s.life.target,null);
    assert.equal(s.life.focus,null);
    assert.equal(Bonds.profile(s,id),null);
    assert.equal(Bonds.routine(s,id),null);
    assert.equal(s.retired[0].id,id);
    const back=Life.migrate(copy(s));
    assert.match(LifeView.question(back),/primeira pescaria/);
    assert.ok(LifeView.question(back).includes(p.name));
    assert.ok(LifeView.render(back,'memories').includes('Memórias da Casa'));
    assert.ok(!LifeView.render(back).includes(p.name));
    for(let i=0;i<3;i++){
      const r=copy(back);
      answer(r,i);
      assert.equal(r.life.period,0);
      assert.equal(r.life.age,9);
      assert.equal(r.life.day,1);
      assert.ok(r.life.effort);
      assert.ok(r.life.result===null);
      assert.ok(!Life.approach(r,id));
    }
  }
});

test('Flor-12 abre uma disputa visível entre os dois pescadores, com uma escolha especial bloqueada',()=>{
  const s=Life.start('Flor-12');
  Life.begin(s,'fish');
  Life.play(s,600);
  assert.equal(s.life.event,'discussao-fish');
  assert.equal(s.life.day,1);
  const html=LifeView.question(s);
  assert.match(html,/Han Yan e Song Yue/);
  assert.match(html,/Requer Pescaria · Nv. 2 e 2 de comida/);
  assert.equal((html.match(/class="portrait"/g)||[]).length,2);
  assert.equal(Life.choose(s,3),false);
  answer(s,2);
  assert.equal(s.life.xp.lead,1);
  assert.ok(s.life.history[0].note.includes('+8 entre os dois'));
  assert.equal(s.life.period,4);
  assert.equal(s.life.focus,'fish');
});

test('uma provocação malsucedida ainda ensina Duelos, mesmo sem poder ganhar mais XP',()=>{
  const s=Life.start();
  for(const xp of [0,120]){
    s.life.xp.duel=xp;
    s.life.rng=1960;
    assert.ok(Life.talk(s,2,'boast'));
    assert.ok(s.life.result.note.includes('-14'));
    assert.equal(s.life.xp.duel,xp===0?1:120);
    assert.equal(s.life.insight,xp===0?0:1);
    assert.ok(Life.next(s));
    s.life.day++;s.life.period=0;
  }
});
