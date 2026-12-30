'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
for(const part of ['economy','game','stories','relations','life'])require('./'+part+'.js');
const saved=s=>JSON.parse(JSON.stringify(s));

function firstClash(){
  const s=Life.start('Jade-108');
  for(let day=1;day<=90;day++){
    for(let period=0;period<4;period++){
      Object.assign(s.life,{day,period});
      const focus=new Map(s.people.map(p=>[p.id,Bonds.focus(s,p.id)]));
      const [event]=Bonds.simulate(s);
      if(!event)continue;
      assert.equal(event.skill,focus.get(event.a));
      assert.equal(event.skill,focus.get(event.b));
      assert.equal(event.clash,event.delta<0);
      if(event.clash)return {s,...event};
    }
  }
  assert.fail('A primeira estação deveria gerar uma discordância.');
}

test('as oito disputas oferecem lados opostos, uma conciliação e uma solução de ofício',()=>{
  const s=Life.start('Jade-108'),initial=saved(s);
  const a=Jade.find(s,0).name,b=Jade.find(s,3).name;
  const titles=new Set(),closings=new Set();
  for(const key of Object.keys(Life.work)){
    const e=Bonds.dispute(s,0,3,key);
    assert.equal(e.id,'discussao-'+key);
    assert.equal(e.dispute,true);
    assert.equal(e.rarity,'uncommon');
    assert.equal(e.scene,Life.work[key].scene);
    titles.add(e.title);
    assert.ok(e.text.includes(a)&&e.text.includes(b));
    assert.equal(e.choices.length,4);
    const [left,right,truce,peace]=e.choices;
    assert.ok(left.label.includes(a)&&left.opinion>0&&left.other<0&&left.mutual<0);
    assert.ok(right.label.includes(b)&&right.other>0&&right.opinion<0&&right.mutual<0);
    assert.ok(truce.opinion<0&&truce.other<0&&truce.mutual>4&&truce.xp>0);
    assert.deepEqual(peace.need,{skill:key,level:2});
    assert.ok(peace.opinion>0&&peace.other>0&&peace.mutual>4&&peace.food<0);
    for(const c of e.choices){
      assert.ok(c.label&&c.result&&c.close);
      assert.doesNotMatch(JSON.stringify(c),/undefined|\{nome\}|NaN/);
      closings.add(c.close);
    }
    left.opinion=100;
    assert.notEqual(Bonds.dispute(s,0,3,key).choices[0].opinion,100);
  }
  assert.equal(titles.size,8);
  assert.equal(closings.size,32);
  assert.deepEqual(saved(s),initial,'ler o conflito alterou o estado');
});

test('decidir após salvar muda apenas o vínculo da dupla e as memórias, sem novo sorteio',()=>{
  const {s,a,b,skill}=firstClash(),state=s.life.routines;
  const e=Bonds.dispute(s,a,b,skill);
  const [pickA,pickB,peace]=e.choices;
  const key=a+'-'+b;
  const link=state.links[key];
  assert.ok(link);
  assert.equal(link.last,state.days);
  for(const choice of [pickA,pickB,peace]){
    const expected=saved(s),back=saved(s);
    const change=choice.mutual;
    expected.life.routines.links[key].opinion+=change;
    expected.life.routines.links[key].memory=choice.result;
    expected.life.routines.members[a].memory=choice.result;
    expected.life.routines.members[b].memory=choice.result;
    assert.equal(Bonds.resolvePair(back,b,a,change,choice.result),change);
    assert.deepEqual(saved(back),expected);
    for(const [first,second] of [[a,b],[b,a]]){
      const relation=Bonds.routine(back,first).peers.find(r=>r.id===second);
      assert.equal(relation.opinion,link.opinion+change);
      assert.equal(relation.memory,choice.result);
    }
    assert.deepEqual(Bonds.simulate(back),[],'a dupla encontrou alguém duas vezes no dia');
  }
});

test('intervenções respeitam os limites, os falecimentos e a chefia que o jogador controla',()=>{
  const {s,a,b,skill}=firstClash();
  const pair=s.life.routines.links[a+'-'+b];
  const before=pair.opinion;
  assert.equal(Bonds.resolvePair(s,a,b,501,'Fizeram as pazes.'),100-before);
  assert.equal(Bonds.resolvePair(s,a,b,13,'Lembraram da trégua.'),0);
  assert.equal(pair.memory,'Lembraram da trégua.');
  assert.equal(Bonds.resolvePair(s,a,b,-501,'Separaram-se.'),-200);
  assert.equal(pair.opinion,-100);
  assert.equal(Bonds.dispute(s,a,a,skill),null);
  assert.equal(Bonds.dispute(s,a,b,'toString'),null);
  assert.equal(Bonds.dispute(s,a,b,['fish']),null);
  assert.equal(Bonds.dispute(s,-1,b,skill),null);
  assert.equal(Bonds.resolvePair(s,a,b,NaN,'erro'),0);
  s.life.age=18;
  assert.equal(Bonds.dispute(s,s.chief,3,skill),null);
  s.people=s.people.filter(p=>p.id!==b);
  const snapshot=saved(s);
  assert.equal(Bonds.dispute(s,a,b,skill),null);
  assert.equal(Bonds.resolvePair(s,a,b,7,'erro'),0);
  assert.deepEqual(saved(s),snapshot);
});
