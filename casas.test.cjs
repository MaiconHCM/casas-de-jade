'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
require('./economy.js');
require('./game.js');
require('./stories.js');
require('./relations.js');
require('./life.js');

function checkHouse(s){
  assert.equal(s.gameOver,false);
  const head=Jade.chief(s);
  assert.deepEqual(Jade.children(s,null),[head]);
  assert.ok(Jade.find(s,s.mentor).level>=1);
  for(const p of s.people){
    const path=new Set();
    let current=p;
    while(current!==head){
      assert.ok(!path.has(current.id),'ciclo na árvore de '+s.seed);
      path.add(current.id);
      current=Jade.find(s,current.parent);
      assert.ok(current?.level>=1,'todo discípulo precisa de mestre');
    }
    const children=Jade.children(s,p.id);
    assert.ok(children.length<=(p.id===s.mentor?2:3),'a árvore inclui a vaga de Yun');
    assert.ok(s.lands.filter(l=>l.manager===p.id).length<=2);
  }
  for(const l of s.lands)assert.ok(Jade.find(s,l.manager));
  assert.equal(s.people.reduce((sum,p)=>sum+p.guard,0),s.soldiers);
  assert.ok(s.people.some(p=>p!==head&&p.loyalty>=50&&p.level>=1));
}

test('as histórias de demonstração preservam os personagens e sorteios da campanha clássica',()=>{
  for(const seed of [undefined,'Jade-108','Rio-31','Lago-0']){
    const {mentor,...world}=Jade.household(seed);
    assert.equal(mentor,2);
    assert.deepEqual(world,Jade.start(seed));
  }
  assert.equal(Jade.start('Casa-3').people.length,8);
});

test('a semente recria a família exata e o nome escolhido só substitui o nome da Casa',()=>{
  const s=Jade.household('Casa-13');
  assert.deepEqual(Jade.household(' Casa-13 '),s);
  const named=Jade.household('Casa-13','  Casa da Lua  ');
  assert.equal(named.name,'Casa da Lua');
  assert.deepEqual(named.people,s.people);
  assert.equal(named.mentor,s.mentor);
  assert.equal(named.rng,s.rng);
  assert.ok(named.cities.every(c=>c.houses.every(h=>h.name!==named.name)));
});

test('novas Casas variam em nome, tamanho, tutores, rostos, idades e ramos',()=>{
  const names=new Set(),sizes=new Set(),mentors=new Set(),trees=new Set(),faces=new Set(),ages=new Set();
  for(let i=0;i<320;i++){
    const s=Jade.household('Casa-'+i);
    checkHouse(s);
    assert.match(s.name,/^Casa .+/);
    names.add(s.name);
    sizes.add(s.people.length);
    mentors.add(s.mentor);
    trees.add(s.people.map(p=>p.parent).join(','));
    faces.add(Jade.chief(s).face);
    ages.add(Jade.chief(s).age);
    for(const key of ['name','face','id'])assert.equal(new Set(s.people.map(p=>p[key])).size,s.people.length);
    for(const p of s.people){
      if(p.id!==s.chief)assert.ok(Jade.find(s,p.parent).age>p.age);
      assert.ok(p.age>=18&&p.age<Jade.lives[p.level]);
    }
    assert.equal(s.people.filter(p=>p.mode==='guide').length,1);
  }
  assert.deepEqual(sizes,new Set([6,7,8,9,10]));
  assert.ok(names.size>100&&trees.size>100&&mentors.size>=3);
  assert.ok(faces.size>=3&&ages.size>30);
});

test('dez aniversários mantêm o tutor, a sucessão, a guarda e as propriedades sem avançar o mercado',()=>{
  let successions=0,deaths=0;
  for(let i=0;i<320;i++){
    const s=Jade.household('Casa-'+i);
    const initial=s.people.length,rng=s.rng,head=s.chief;
    for(let year=0;year<10;year++){
      const ages=new Map(s.people.map(p=>[p.id,p.age]));
      const losses=Jade.ageHouse(s);
      checkHouse(s);
      for(const p of [...s.people,...losses])assert.equal(p.age,ages.get(p.id)+1);
      for(const p of losses){
        assert.equal(Jade.find(s,p.id),undefined);
        assert.ok(s.retired.includes(p));
      }
      deaths+=losses.length;
    }
    assert.equal(s.turn,0);
    assert.equal(s.rng,rng);
    assert.equal(s.people.length+s.retired.length,initial);
    if(s.chief!==head)successions++;
  }
  assert.ok(successions>0&&successions<320);
  assert.ok(deaths>successions&&deaths<320);
});

test('quando tutor e chefe morrem juntos, a família ampara Yun e conserva os soldados',()=>{
  const s=Jade.household(),old=Jade.chief(s),mentor=Jade.find(s,s.mentor);
  old.age=Jade.lives[old.level]-1;
  mentor.age=Jade.lives[mentor.level]-1;
  s.heir=mentor.id;
  old.guard-=50;
  mentor.guard=50;
  const losses=Jade.ageHouse(s);
  assert.deepEqual(losses.map(p=>p.id),[mentor.id,old.id]);
  assert.notEqual(s.mentor,mentor.id);
  assert.equal(s.heir,null);
  assert.equal(Jade.chief(s).guard,100);
  assert.equal(s.generation,2);
  checkHouse(s);
});

test('se o último mestre falecer num salvamento antigo, Yun continua sob uma regência',()=>{
  const s=Jade.start();
  const elders=s.people.filter(p=>p.level>=1);
  for(const p of elders)p.age=Jade.lives[p.level]-1;
  const lost=Jade.ageHouse(s);
  assert.equal(lost.length,elders.length);
  assert.ok(elders.every(p=>!Jade.find(s,p.id)));
  checkHouse(s);
});

test('a chance por idade só vale nos últimos seis anos e persiste no salvamento',()=>{
  const s=Jade.household(),head=Jade.chief(s);
  head.age=Jade.lives[head.level]-8;
  s.aging={rng:2000}; // próximo sorteio ≈ 1,1%
  assert.deepEqual(Jade.ageHouse(s),[]);
  assert.equal(s.aging.rng,2000);
  const copy=JSON.parse(JSON.stringify(s));
  assert.deepEqual(Jade.ageHouse(s),Jade.ageHouse(copy));
  assert.deepEqual(s,copy);
  assert.equal(s.retired[0].id,head.id);
  const immortal=Jade.chief(s);
  immortal.level=4;
  immortal.age=800;
  assert.deepEqual(Jade.ageHouse(s),[]);
  assert.equal(immortal.age,801);
});

test('o risco por idade continua no RPG adulto sem antecipar falecimentos no clássico',()=>{
  for(const rpg of [true,false]){
    const s=Jade.start(),head=Jade.chief(s);
    head.age=Jade.lives[head.level]-4;
    s.aging={rng:2000};
    if(rpg)s.life={age:head.age};
    for(let i=0;i<3;i++)Jade.turn(s);
    assert.equal(s.chief,head.id);
    Jade.turn(s);
    assert.equal(s.chief!==head.id,rpg);
  }
});

test('após as despedidas da infância a chefia passa a Yun e o antecessor fica na árvore',()=>{
  for(let i=0;i<80;i++){
    const s=Life.start('Casa-'+i);
    for(let age=9;age<=18;age++){
      const prev=s.chief;
      Object.assign(s.life,{day:360,period:5});
      assert.ok(Life.tick(s));
      assert.equal(s.life.age,age);
      if(age<18){
        checkHouse(s);
        if(s.life.event)assert.equal(s.life.event,'despedida');
      }else{
        assert.equal(s.life.event,'selo-da-casa');
        assert.equal(Jade.chief(s).name,'Yun');
        const previous=Jade.find(s,prev);
        if(previous)assert.equal(previous.parent,s.chief);
        assert.equal(Jade.chief(s).guard,s.soldiers);
        assert.equal(Jade.children(s,null).length,1);
        for(const p of s.people)assert.ok(Jade.children(s,p.id).length<=3);
      }
      if(s.life.event){
        assert.ok(Life.choose(s,0));
        assert.ok(Life.next(s));
      }
    }
  }
});
