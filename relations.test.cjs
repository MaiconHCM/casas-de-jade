'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
require('./economy.js');
require('./game.js');
require('./stories.js');
require('./relations.js');
require('./life.js');

function dawn(){
  const s=Life.start('Jade-108');
  Object.assign(s.life,{day:1,period:0,event:null,focus:null,fast:0,result:null,bonds:{}});
  return s;
}
const action=(s,id,key)=>Bonds.profile(s,id).actions.find(a=>a.key===key);
const copy=s=>JSON.parse(JSON.stringify(s));

test('consultar a árvore é puro e as ocupações terminam em períodos diferentes',()=>{
  const s=dawn(),snapshot=copy(s);
  assert.equal(Bonds.profile(s,0).available,true);
  assert.equal(Bonds.profile(s,1).available,false);
  assert.equal(Bonds.profile(s,3).available,true);
  assert.match(Bonds.profile(s,1).status,/Volta à tarde/);
  assert.match(Bonds.profile(s,4).status,/Volta ao meio-dia/);
  assert.equal(Bonds.interact(s,1,'talk'),null);
  assert.equal(Bonds.interact(s,0,'inválido'),null);
  assert.equal(Bonds.profile(s,-1),null);
  assert.equal(Bonds.profile(s,999),null);
  assert.deepEqual(copy(s),snapshot);
  s.life.period=2;
  assert.ok(Bonds.profile(s,1).available);
  assert.equal(Bonds.profile(s,0).available,false);
  assert.match(Bonds.profile(s,0).status,/Volta ao pôr do sol/);
  s.life.period=0;
  for(const [key,value] of [['fast',6],['event','carpa'],['result',{}]]){
    const busy=copy(s);
    busy.life[key]=value;
    assert.equal(Bonds.interact(busy,0,'talk'),null);
  }
  s.life.age=18;
  assert.equal(Bonds.profile(s,0),null);
  s.gameOver=true;
  assert.equal(Bonds.interact(s,2,'talk'),null);
});

test('o foco pode continuar durante o dia e todos descansam à noite e na madrugada',()=>{
  const s=dawn();
  for(const period of [0,1,2,3,4,5]){
    s.life.period=period;
    const free=()=>s.people.filter(p=>Bonds.profile(s,p.id).available).map(p=>p.id);
    const open=free();
    assert.equal(open.length>0,period<4);
    for(const focus of ['fish','build','cook','duel']){
      const game=copy(s);
      game.life.focus=focus;
      assert.deepEqual(game.people.filter(p=>Bonds.profile(game,p.id).available).map(p=>p.id),open);
      if(open.length){
        assert.ok(Bonds.interact(game,open[0],'talk'));
        assert.match(Bonds.profile(game,open[0]).status,/amanhã/);
      }else{
        for(const p of game.people){
          const b=Bonds.profile(game,p.id);
          assert.match(b.status,/Dormindo/);
          assert.ok(b.actions.every(a=>a.reason));
          assert.equal(Bonds.interact(game,p.id,'talk'),null);
        }
      }
      assert.equal(game.life.period,period);
      assert.equal(game.life.focus,focus);
    }
  }
});

test('a escala acompanha transferências da guarda e a cobrança de Qi',()=>{
  const s=dawn();
  for(const id of [2,3])Jade.find(s,id).guard=50;
  assert.match(Bonds.profile(s,3).status,/De guarda · Volta ao meio-dia/);
  assert.ok(Bonds.profile(s,2).available);
  s.life.period=3;
  assert.ok(Bonds.profile(s,3).available);
  assert.match(Bonds.profile(s,2).status,/De guarda · Volta amanhã pela manhã/);
  Jade.find(s,2).guard=0;
  assert.ok(Bonds.profile(s,2).available);
  Jade.find(s,2).mode='take';
  assert.match(Bonds.profile(s,2).status,/Entregando Qi/);
});

test('uma conversa por dia e por membro, inclusive ao salvar e mudar de ano',()=>{
  const s=dawn();
  s.life.day=360;
  const first=action(s,2,'talk').label;
  const r=Bonds.interact(s,2,'talk');
  assert.equal(s.life.period,0);
  assert.match(r.note,/\+6/);
  const back=copy(s);
  assert.equal(Bonds.profile(back,2).memory,r.text);
  assert.equal(Bonds.interact(back,2,'talk'),null);
  assert.ok(Bonds.interact(back,3,'talk'));
  back.life.day=1;
  back.life.age++;
  assert.notEqual(action(back,2,'talk').label,first);
  assert.notEqual(Bonds.interact(back,2,'talk').text,r.text);
});

test('o conselho de liderança pode render XP ou inspiração',()=>{
  const s=dawn();
  assert.equal(Bonds.interact(s,2,'advice'),null);
  assert.match(action(s,0,'advice').hint,/20%.*Liderança/);
  const seen=new Set();
  for(const rng of [2000,1000]){
    const game=copy(s);
    game.life.rng=rng;
    const a=Bonds.interact(game,0,'advice');
    assert.equal(Bonds.profile(game,0).memory,a.text);
    seen.add(game.life.xp.lead);
    assert.equal(game.life.xp.lead+game.life.insight,1);
  }
  assert.deepEqual(seen,new Set([0,1]));
});

test('a amizade afeta a lealdade, concede ajuda semanal e respeita os estoques',()=>{
  for(const age of [8,18]){
    const s=dawn(),p=Jade.find(s,2),before=p.loyalty;
    s.life.age=age;
    const bag=age===8?s.life.bag:s,untouched=age===8?s:s.life.bag;
    const reserve=untouched.food;
    bag.food=1;
    assert.equal(Bonds.interact(s,2,'gift'),null);
    assert.equal(Bonds.interact(s,2,'help'),null);
    bag.food=2;
    Bonds.adjust(s,2,26,'Já se conhecem.');
    assert.ok(Bonds.interact(s,2,'gift'));
    assert.equal(bag.food,0);
    assert.equal(p.loyalty,Math.min(100,before+6));
    assert.equal(Bonds.profile(s,2).bond,'Amizade');
    s.life.day++;
    assert.match(action(s,2,'advice').hint,/40%/);
    assert.ok(Bonds.interact(s,2,'help'));
    assert.equal(bag.food,4);
    s.life.day+=6;
    assert.equal(Bonds.interact(s,2,'help'),null);
    s.life.day++;
    assert.ok(Bonds.interact(s,2,'help'));
    assert.equal(bag.food,8);
    assert.equal(untouched.food,reserve);
    assert.equal(Bonds.profile(s,2).bond,'Simpatia');
  }
});

test('desafios podem iniciar rivalidade, desculpas conciliam e a opinião tem limites',()=>{
  const s=dawn(),p=Jade.find(s,2),before=p.loyalty;
  for(let i=0;i<2;i++){
    s.life.rng=1000;
    assert.match(Bonds.interact(s,2,'boast').note,/-14/);
    s.life.day++;
  }
  assert.equal(Bonds.profile(s,2).bond,'Rivalidade');
  assert.equal(p.loyalty,before-6);
  assert.ok(Bonds.interact(s,2,'mend'));
  assert.equal(Bonds.profile(s,2).bond,'Atrito');
  assert.equal(p.loyalty,before);
  assert.equal(Bonds.adjust(s,2,500),118);
  assert.equal(Bonds.profile(s,2).opinion,100);
  assert.equal(Bonds.adjust(s,2,-500),-200);
  assert.equal(Bonds.profile(s,2).opinion,-100);
});

test('as oito personalidades têm assuntos próprios e lembram a conversa anterior',()=>{
  const s=dawn();
  s.life.period=3;
  const labels=new Set(),traits=new Set();
  for(let i=0;i<8;i++){
    s.people[1].face=i;
    s.life.bonds={};
    traits.add(Bonds.profile(s,1).trait);
    for(let turn=0;turn<3;turn++){
      labels.add(action(s,1,'talk').label);
      const result=Bonds.interact(s,1,'talk');
      assert.ok(result?.text);
      assert.equal(Bonds.profile(s,1).memory,result.text);
      s.life.day++;
    }
  }
  assert.equal(traits.size,8);
  assert.equal(labels.size,24);
});
