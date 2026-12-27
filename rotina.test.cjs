'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
require('./economy.js');
require('./game.js');
require('./stories.js');
require('./relations.js');
require('./life.js');

const copy=s=>JSON.parse(JSON.stringify(s));
const start=seed=>Bonds.ensure(Life.start(seed));

test('uma partida antiga recebe rotinas, sem consumir a sorte do jogador ou da economia',()=>{
  for(let i=0;i<40;i++){
    const s=Life.start('Casa-'+i);
    delete s.life.routines;
    const original=copy(s);
    Bonds.ensure(s);
    const ready=copy(s);
    const free=s.people.filter(p=>Bonds.profile(s,p.id)?.available);
    const work=free.map(p=>Bonds.routine(s,p.id).focus);
    for(const skill of ['fish','cook','duel','build'])assert.ok(work.includes(skill));
    for(const p of s.people){
      const r=Bonds.routine(s,p.id);
      assert.ok(Object.hasOwn(Life.work,r.focus));
      assert.equal(r.level,Life.thresholds.filter(n=>n<=r.xp[r.focus]).length-1);
      assert.deepEqual(Object.keys(r.xp).sort(),Object.keys(Life.skills).sort());
      r.xp[r.focus]=999;
    }
    Bonds.ensure(s);
    assert.deepEqual(copy(s),ready);
    delete s.life.routines;
    assert.deepEqual(copy(s),original);
  }
});

test('os assuntos acompanham a conversa e consultar o retrato é gratuito',()=>{
  const s=start('Jade-108'),before=copy(s);
  const [topic,reply]=Bonds.topic(s,0);
  const view=Bonds.topic(s,0);
  view[0]='aaa';
  assert.equal(Bonds.topic(s,0)[0],topic);
  assert.equal(Bonds.topic(s,1234),null);
  assert.deepEqual(copy(s),before);
  assert.equal(Bonds.interact(s,0,'talk').text,reply);
  assert.notEqual(Bonds.topic(s,0)[0],topic);
  assert.equal(s.life.bonds[0].last,Bonds.stamp(s.life));
});

test('convites durante o avanço ignoram só o botão de avanço, sem ignorar a agenda',()=>{
  const s=start('Jade-108');
  for(const p of s.people)assert.equal(Bonds.focus(s,p.id),Bonds.routine(s,p.id).focus);
  assert.equal(Bonds.focus(s,999),null);
  s.life.fast=9;
  assert.equal(Bonds.profile(s,0).available,false);
  assert.equal(Bonds.freeNow(s,0),true);
  assert.equal(Bonds.freeNow(s,1),false);
  assert.equal(Bonds.freeNow(s,999),false);
  for(const extra of [{period:4},{event:'carpa'},{result:{}},{bonds:{0:{last:Bonds.stamp(s.life)}}}]){
    const busy=copy(s);
    Object.assign(busy.life,extra);
    assert.equal(Bonds.freeNow(busy,0),false);
  }
});

test('a escala, o descanso e o tempo compartilhado com Yun têm precedência sobre o treino',()=>{
  const s=start('Jade-108');
  for(const p of s.people){
    const r=s.life.routines.members[p.id];
    r.xp[r.focus]=0;
  }
  const before=copy(s.life.routines.members);
  const free=s.people.filter(p=>Bonds.profile(s,p.id).available).map(p=>p.id);
  assert.ok(free.includes(0));
  const queue=Bonds.simulate(s,0);
  assert.ok(queue.every(e=>e.a!==0&&e.b!==0));
  for(const p of s.people){
    const r=s.life.routines.members[p.id];
    if(p.id===0||!free.includes(p.id))assert.deepEqual(r,before[p.id]);
    else assert.ok(r.xp[r.focus]>0);
  }
  for(const period of [4,5]){
    s.life.period=period;
    const old=copy(s);
    assert.deepEqual(Bonds.simulate(s),[]);
    assert.deepEqual(copy(s),old);
  }
});

test('um parceiro pode aprender outra habilidade, guardar a memória e atingir o limite',()=>{
  const s=start(),id=0,old=Bonds.routine(s,id);
  assert.equal(Bonds.learn(s,id,'fish'),1);
  assert.equal(Bonds.learn(s,id,'fish',999),Life.thresholds.at(-1)-old.xp.fish-1);
  assert.equal(Bonds.learn(s,id,'fish'),0);
  assert.equal(Bonds.learn(s,id,'fish',-10),0);
  assert.equal(Bonds.learn(s,id,'ninguém'),0);
  assert.equal(Bonds.learn(s,9999,'fish'),0);
  assert.equal(Bonds.remember(s,id,'Com Yun na margem.'),true);
  assert.equal(Bonds.routine(s,id).memory,'Com Yun na margem.');
  assert.equal(Bonds.routine(s,id).focus,old.focus);
  assert.equal(Bonds.routine(s,id).xp.fish,Life.thresholds.at(-1));
  assert.equal(s.life.xp.fish,0);
});

test('a mesma simulação funciona em avanço, conversa e retomada de uma partida salva',()=>{
  const s=start('Pomar'),original=copy(s);
  let other=copy(s);
  const changes=new Set(),signs=new Set(),last=new Map();
  for(let day=1;day<=120;day++){
    let count=0;
    for(let period=0;period<4;period++){
      Object.assign(s.life,{day,period});
      Object.assign(other.life,{day,period,fast:6,event:'carpa',result:{i:0}});
      const work=Object.fromEntries(s.people.map(p=>[p.id,Bonds.routine(s,p.id).focus]));
      const events=Bonds.simulate(s);
      assert.deepEqual(Bonds.simulate(other),events);
      for(const p of s.people)if(work[p.id]!==Bonds.routine(s,p.id).focus)changes.add(p.id);
      for(const {a,b,text,delta} of events){
        count++;
        assert.notEqual(a,b);
        assert.equal(work[a],work[b]);
        signs.add(Math.sign(delta));
        assert.ok(day-(last.get(a+'-'+b)??-4)>=4);
        last.set(a+'-'+b,day);
        const pa=Bonds.routine(s,a),pb=Bonds.routine(s,b);
        for(const id of [a,b]){
          assert.ok(Bonds.profile(s,id).available);
          assert.ok(text.includes(Jade.find(s,id).name));
        }
        assert.equal(pa.memory,text);
        assert.equal(pb.memory,text);
        const ra=pa.peers.find(r=>r.id===b),rb=pb.peers.find(r=>r.id===a);
        assert.equal(ra.memory,text);
        assert.equal(ra.opinion,rb.opinion);
        assert.equal(ra.bond,rb.bond);
        assert.ok(Math.abs(ra.opinion)<=100);
      }
    }
    assert.ok(count<=1);
    if(day===30)other=Bonds.ensure(copy(other));
  }
  assert.ok(signs.has(1)&&signs.has(-1));
  assert.equal(changes.size,s.people.length);
  assert.deepEqual(other.life.routines,s.life.routines);
  for(const p of s.people){
    const r=Bonds.routine(s,p.id),old=Bonds.routine(original,p.id);
    assert.ok(Object.keys(r.xp).some(k=>r.xp[k]>old.xp[k]));
    assert.ok(Object.keys(r.xp).every(k=>r.xp[k]>=old.xp[k]));
  }
  for(const key of ['rng','bonds','xp','bag'])assert.deepEqual(s.life[key],original.life[key]);
  for(const key of ['rng','people','gold','food','qi'])assert.deepEqual(s[key],original[key]);
});

test('alunos novos recebem um foco e quem sai ou assume a chefia deixa as rotinas',()=>{
  const s=start('Rio-31');
  for(let day=1;day<=12;day++){
    s.life.day=day;
    for(let i=0;i<4;i++){s.life.period=i;Bonds.simulate(s)}
  }
  const link=Object.values(s.life.routines.links).find(r=>r.a!==0);
  assert.ok(link);
  const {a,b}=link;
  const keep=Bonds.routine(s,b);
  s.people=s.people.filter(p=>p.id!==a);
  s.life.age=18;
  assert.equal(Jade.act(s,1,'join').ok,true);
  const id=s.people.at(-1).id;
  Bonds.ensure(s);
  assert.equal(Bonds.routine(s,0),null);
  assert.equal(Bonds.routine(s,a),null);
  assert.ok(Bonds.routine(s,id));
  assert.deepEqual(Bonds.routine(s,b).xp,keep.xp);
  assert.ok(Bonds.routine(s,b).peers.every(r=>r.id!==a&&r.id!==0));
  assert.equal(Bonds.learn(s,0,'fish'),0);
});
