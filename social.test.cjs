'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
require('./economy.js');
require('./game.js');
require('./stories.js');
require('./relations.js');
require('./life.js');

const save = s => JSON.parse(JSON.stringify(s));
const reload = s => Life.migrate(save(s));
const rating = (s, id) => Bonds.profile(s, id).opinion;

function respond(s) {
  const event = Life.current(s);
  if (event && !s.life.result) {
    const index = event.choices.findIndex(c => !c.need);
    assert.equal(Life.choose(s, index), true, event.id);
  }
  if (s.life.result) assert.equal(Life.next(s), true);
}

function visit(s, id) {
  assert.equal(Life.tick(s), true);
  if (s.life.event) {
    const e=Life.current(s);
    if(e.social)assert.equal(s.life.actor, id);
    else assert.ok(!e.activity&&!e.company, e.id);
    respond(s);
  }
  assert.equal(s.life.focus, 'social');
  assert.equal(s.life.target, id);
}

test('migrar uma partida anterior inicia rotinas sem apagar o foco ou as relações', () => {
  const s = Life.start('Antiga');
  Life.begin(s, 'build');
  Bonds.adjust(s, 2, 35, 'Nos conhecemos na ponte.');
  const before = save(s);
  delete s.life.routines;
  delete s.life.news;
  delete s.life.target;
  const migrated = reload(s);
  assert.equal(migrated.life.focus, 'build');
  assert.equal(migrated.life.rng, before.life.rng);
  assert.deepEqual(migrated.life.bonds, before.life.bonds);
  assert.deepEqual(migrated.life.news, []);
  for (const p of migrated.people) assert.ok(Bonds.routine(migrated, p.id));
  assert.deepEqual(save(reload(migrated)), save(migrated));
});

test('a aproximação pode mudar de alvo, ceder a uma atividade ou ser cancelada', () => {
  const s = Life.start(), l = s.life;
  const initial = save(s);
  for (const id of [-1, 9999, null, '1']) assert.equal(Life.approach(s, id), false);
  assert.deepEqual(save(s), initial);
  assert.ok(Life.approach(s, 0)); // a chefia é outra pessoa durante a infância
  assert.equal(l.target, 0);
  assert.ok(Life.approach(s, 3));
  assert.equal(l.target, 3);
  assert.equal(l.period, 0);
  assert.deepEqual(l.bonds, {});
  assert.ok(Life.begin(s, 'cook'));
  assert.equal(l.focus, 'cook');
  assert.ok(l.target == null);
  assert.ok(Life.approach(s, 0));
  assert.ok(Life.cancel(s));
  assert.ok(l.target == null);
  assert.equal(l.focus, null);
  l.age = 18;
  assert.equal(Life.approach(s, s.chief), false);
});

test('o foco aguarda o fim do serviço e conversa apenas uma vez por dia', () => {
  const s = Life.start(), id = 1;
  const before = rating(s, id);
  assert.ok(Life.approach(s, id));
  for (const period of [0, 1]) {
    assert.equal(s.life.period, period);
    assert.equal(Bonds.profile(s, id).available, false);
    visit(s, id);
    assert.equal(rating(s, id), before);
    assert.ok(!s.life.bonds[id]?.last);
  }
  assert.equal(Bonds.profile(s, id).available, true);
  visit(s, id);
  const first = rating(s, id);
  assert.ok(first > before);
  assert.equal(s.life.bonds[id].last, Bonds.stamp(s.life));
  assert.equal(Life.talk(s, id, 'talk'), false);
  for (const period of [3, 4, 5, 0, 1]) {
    assert.equal(s.life.period, period);
    visit(s, id);
    assert.equal(rating(s, id), first);
  }
  assert.equal(s.life.day, 2);
  visit(s, id);
  assert.equal(s.life.bonds[id].last, Bonds.stamp(s.life));
  assert.ok(rating(s, id) > first);
});

test('um foco escolhido à noite aguarda a manhã, inclusive depois de recarregar', () => {
  let s = Life.start();
  s.life.period = 4;
  assert.ok(Life.approach(s, 0));
  const before = rating(s, 0);
  visit(s, 0);
  s = reload(s);
  visit(s, 0);
  assert.equal(s.life.day, 2);
  assert.equal(s.life.period, 0);
  assert.equal(rating(s, 0), before);
  visit(s, 0);
  assert.equal(s.life.bonds[0].last, Bonds.stamp(s.life));
  assert.ok(rating(s, 0) > before);
});

test('a saída de um membro na virada de estação libera o foco de aproximação', () => {
  const s = Life.start(), id = 7;
  Object.assign(s.life, {age:18, day:90, period:5});
  Bonds.ensure(s);
  Jade.find(s, id).loyalty = 0;
  assert.ok(Life.approach(s, id));
  assert.ok(Life.tick(s));
  assert.ok(!Jade.find(s, id));
  assert.ok(s.life.target == null);
  assert.equal(s.life.focus, null);
  assert.ok(Life.begin(s, 'fish'));
});

test('conversa avulsa e aproximação compartilham o mesmo limite diário', () => {
  const s = Life.start();
  assert.ok(Life.talk(s, 3, 'talk'));
  assert.equal(Life.approach(s, 0), false);
  respond(s);
  const before = rating(s, 3);
  assert.ok(Life.approach(s, 3));
  for (let i = 0; i < 5; i++) visit(s, 3);
  assert.equal(rating(s, 3), before);
  visit(s, 3);
  assert.ok(rating(s, 3) > before);
});

test('avançar dias conserva aproximação, rotinas, notícias e sorteios', () => {
  const a = Life.start('Caminhos'), id = 1;
  Life.approach(a, id);
  let b = reload(a);
  const days = 10;
  assert.ok(Life.runDays(b, days));
  for (let i = 0; i < days * 6; i++) {
    visit(a, id);
    visit(b, id);
    if (i === 21) b = reload(b);
  }
  assert.equal(b.life.fast, 0);
  assert.ok(b.life.news.length > 0);
  assert.ok(rating(b, id) > 0);
  assert.deepEqual(save(b), save(a));
});

test('uma cena de aproximação guarda a pessoa escolhida e o período até a resposta', () => {
  const id = 3;
  for (let seed = 0; seed < 30; seed++) {
    const s = Life.start('Laço-' + seed);
    Life.approach(s, id);
    for (let i = 0; i < 6 * 7; i++) {
      const {day, period} = s.life;
      const free = Bonds.profile(s, id).available;
      assert.ok(Life.tick(s));
      if (!s.life.event) continue;
      if (!Life.current(s).social){respond(s);continue}
      assert.ok(free);
      assert.ok(Life.current(s).social);
      const back = reload(s);
      assert.equal(back.life.actor, id);
      assert.equal(back.life.day, day);
      assert.equal(back.life.period, period);
      assert.equal(Life.tick(back), false);
      assert.equal(Life.approach(back, 2), false);
      respond(back);
      assert.equal(back.life.period, period + 1);
      assert.equal(back.life.target, id);
      assert.equal(back.life.bonds[id].last, Bonds.stamp(back.life));
      return;
    }
  }
  assert.fail('Nenhuma cena de aproximação durante a semana de teste');
});

test('um convite de pesca reúne dois praticantes livres e paga a escolha uma vez', () => {
  for (let seed = 0; seed < 64; seed++) {
    const s = Life.start('Canoa-' + seed);
    Life.begin(s, 'fish');
    for (let i = 0; i < 6 * 6; i++) {
      const candidates = s.people.filter(p => Bonds.profile(s, p.id).available &&
        Bonds.routine(s, p.id).focus === 'fish');
      const {period} = s.life;
      assert.ok(Life.tick(s));
      const event = Life.current(s);
      if (!event?.company) {
        respond(s);
        continue;
      }
      assert.equal(event.activity, 'fish');
      const id = s.life.actor;
      assert.ok(candidates.some(p => p.id === id));
      const experience = Bonds.routine(s, id).xp.fish, opinion = rating(s, id);
      const alone = reload(s);
      assert.ok(Life.choose(alone, event.choices.findIndex(c => !c.join)));
      assert.equal(rating(alone, id), opinion);
      assert.deepEqual(alone.life.xp, s.life.xp);
      assert.ok(Life.next(alone));
      assert.equal(alone.life.focus, 'fish');
      const together = reload(s);
      const index = event.choices.findIndex(c => c.join);
      assert.ok(Life.choose(together, index));
      const answered = reload(together);
      assert.equal(Life.choose(answered, index), false);
      assert.ok(Life.next(answered));
      assert.equal(Life.next(answered), false);
      assert.equal(answered.life.period, period + 1);
      assert.equal(answered.life.focus, 'fish');
      assert.equal(rating(answered, id), opinion + event.choices[index].opinion);
      assert.equal(Bonds.routine(answered, id).xp.fish, experience + 1);
      return;
    }
  }
  assert.fail('Nenhum convite na primeira semana das pescarias de teste');
});

test('ao assumir a Casa o sucessor traz o que aprendeu e seus vínculos com os outros', () => {
  const s=Life.start('Ervas');
  Object.assign(s.life,{age:18,day:90,period:5});
  Bonds.ensure(s);
  const old=Jade.chief(s);
  old.age=Jade.lives[old.level];
  s.heir=1;
  Jade.find(s,1).loyalty=95;
  Bonds.learn(s,1,'cook',60);
  s.life.xp.duel=110;
  s.life.routines.links['1-2']={a:1,b:2,opinion:32,memory:'Um treino amigável.'};
  Bonds.adjust(s,2,-35,'Uma velha rivalidade.');
  Life.approach(s,1);
  const xp=Bonds.routine(s,1).xp.cook;
  Life.tick(s);
  assert.equal(s.chief,1);
  assert.equal(s.life.target,null);
  assert.equal(s.life.xp.cook,xp);
  assert.equal(s.life.xp.duel,110);
  assert.equal(Bonds.profile(s,2).opinion,32);
  assert.equal(Bonds.profile(s,2).memory,'Um treino amigável.');
  assert.equal(Bonds.routine(s,1),null);
  assert.equal(Bonds.routine(s,old.id),null);
  assert.ok(Bonds.routine(s,2));
});

test('o convite e o diário identificam os participantes de Lago-0', () => {
  require('./life-view.js');
  const s=Life.start('Lago-0');
  Life.begin(s,'fish');
  Life.tick(s);
  assert.equal(s.life.event,'junto-fish');
  assert.equal(Jade.find(s,s.life.actor).name,'Su Tao');
  assert.match(LifeView.question(s),/Pescar juntos/);
  respond(s);
  assert.match(LifeView.socialCard(s,3),/Aproximar-se de Su Tao/);
  Life.approach(s,3);
  for (let period=0;period<60;period++){
    assert.match(LifeView.render(s),/Laços com Su Tao|Descanso automático/);
    assert.doesNotMatch(LifeView.render(s),/NaN|undefined/);
    visit(s,3);
  }
  assert.ok(s.life.news.length>0);
  assert.ok(LifeView.render(s,'memories').includes(s.life.news[0].text));
  assert.match(LifeView.socialCard(s,3),/Retomar aproximação/);
});

test('os oito ofícios têm convites válidos e o nível do parceiro altera a chance de ensinar', () => {
  const s=Life.start('Chá');
  for (const key of Object.keys(Life.work)) {
    const e=JadeStories.find(e=>e.company&&e.activity===key);
    assert.equal(e.id,'junto-'+key);
    const c=e.choices.find(c=>c.join);
    assert.equal(c.skill,key);
    s.life.actor=1;
    s.life.routines.members[1].focus=key;
    s.life.routines.members[1].xp[key]=Life.thresholds[3];
    s.life.xp[key]=Life.thresholds[1];
    assert.equal(Life.chanceFor(s,c),c.chance+10);
  }
});
