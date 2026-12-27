// Execute com "node --test life.test.cjs tests.cjs", sem dependências externas.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
require('./economy.js');
require('./game.js');
require('./stories.js');
require('./life.js');

const skills = ['fish','cook','build','duel','lead','command','qi','trade'];
const saved = s => JSON.parse(JSON.stringify(s));

function play(s, count) {
  const ids = [];
  for (let i = 0; i < count; i++) {
    const event = Life.current(s);
    assert.ok(event && event.minAge <= s.life.age);
    ids.push(event.id);
    const index = event.choices.findIndex(c => !c.need);
    assert.equal(Life.choose(s, index), true);
    assert.equal(Life.next(s), true);
    assert.equal(s.life.result, null);
  }
  return ids;
}

test('aventuras únicas, opções livres e requisitos alcançáveis', () => {
  assert.equal(new Set(JadeStories.map(e => e.id)).size, JadeStories.length);
  assert.equal(new Set(JadeStories.map(e => e.title)).size, JadeStories.length);
  const early = new Set();
  for (const e of JadeStories) {
    assert.ok([8,12,16,18].includes(e.minAge));
    assert.ok(e.choices.length <= 4 && e.choices.filter(c => !c.need).length >= 2, e.id);
    for (const c of e.choices) {
      assert.ok(skills.includes(c.skill) && [1,2].includes(c.xp));
      if (c.need) assert.ok(skills.includes(c.need.skill) && [1,2,3].includes(c.need.level));
      else if (e.minAge === 8) early.add(c.skill);
    }
  }
  assert.deepEqual(early, new Set(skills));
});

test('a primeira aventura bloqueia a pesca avançada e não permite receber duas vezes', () => {
  const s = Life.start();
  assert.equal(s.life.age, 8);
  assert.equal(s.life.hour, 8);
  assert.equal(Life.current(s).id, 'carpa');
  const special = Life.current(s).choices.findIndex(c => c.need?.skill === 'fish');
  assert.ok(special >= 0);
  const before = saved(s);
  assert.equal(Life.next(s), false);
  assert.equal(Life.choose(s, special), false);
  assert.deepEqual(saved(s), before);
  assert.equal(Life.choose(s, 0), true);
  assert.equal(Life.level(s, 'fish'), 1);
  assert.ok(s.life.result && s.life.hour > before.life.hour);
  const after = saved(s);
  assert.equal(Life.choose(s, 1), false);
  assert.deepEqual(saved(s), after);
  assert.equal(Life.next(s), true);
  assert.equal(Life.next(s), false);
});

test('limiares de domínio e escolha especial ao atingir o requisito', () => {
  const s = Life.start();
  for (const [xp, level] of [[0,0],[1,1],[2,1],[3,2],[5,2],[6,3],[9,3],[10,4],[14,4],[15,5],[30,5]]) {
    s.life.xp.fish = xp;
    assert.equal(Life.level(s, 'fish'), level);
  }
  s.life.xp.fish = 1;
  const index = Life.current(s).choices.findIndex(c => c.need?.skill === 'fish');
  assert.equal(Life.choose(s, index), true);
  assert.equal(s.life.xp.fish, 3);
});

test('a semente e o salvamento preservam as escolhas e a sequência de aventuras', () => {
  const a = Life.start('Ponte'), b = Life.start('Ponte'), c = Life.start('Bosque');
  const path = play(a, 13);
  assert.deepEqual(path, play(b, 13));
  assert.notDeepEqual(path, play(c, 13));
  assert.equal(Life.choose(a, 0), true);
  const restored = saved(a);
  assert.equal(Life.next(a), true);
  assert.equal(Life.next(restored), true);
  assert.deepEqual(play(restored, 28), play(a, 28));
  assert.deepEqual(saved(restored), saved(a));
});

test('três decisões por ano na infância, três por estação na chefia', () => {
  const s = Life.start();
  const initialCities = saved(s.cities);
  for (let n = 1; n <= 30; n++) {
    play(s, 1);
    assert.equal(s.life.age, 8 + Math.floor(n / 3));
    assert.equal(s.turn, 0);
    assert.equal(Life.adult(s), n === 30);
  }
  assert.deepEqual(saved(s.cities), initialCities);
  assert.equal(Jade.chief(s).age, 18);
  assert.equal(Life.current(s).id, 'selo-da-casa');
  for (let n = 1; n <= 12; n++) {
    play(s, 1);
    assert.equal(s.turn, Math.floor(n / 3));
    assert.equal(s.life.age, 18 + Math.floor(n / 12));
    assert.equal(s.life.age, Jade.chief(s).age);
  }
  assert.notDeepEqual(saved(s.cities), initialCities);
});

test('a escolha junto ao rio abre caminhos diferentes aos nove anos', () => {
  for (const [first, next] of [[0,'volta'], [1,'bo']]) {
    const s = Life.start();
    assert.ok(Life.choose(s, first) && Life.next(s));
    play(s, 2);
    assert.equal(Life.current(s).id, next);
    const special = Life.current(s).choices.findIndex(c => c.need);
    assert.equal(Life.choose(s, special), true);
  }
});

test('o treino começa aos 12, uma vez por período, e os ganhos da infância chegam à Casa', () => {
  const s = Life.start(), initial = saved(s);
  assert.equal(Life.train(s, 'fish'), false);
  play(s, 12);
  const xp = s.life.xp.fish;
  assert.equal(Life.train(s, 'fish'), true);
  assert.equal(s.life.xp.fish, xp + 1);
  assert.equal(Life.train(s, 'cook'), false);
  play(s, 3);
  assert.equal(Life.train(s, 'cook'), true);
  play(s, 14);
  assert.ok(Life.choose(s, 0));
  const bag = saved(s.life.bag);
  for (const k of Object.keys(bag)) assert.equal(s[k], initial[k]);
  assert.ok(Life.next(s));
  for (const k of Object.keys(bag)) assert.equal(s[k], initial[k] + bag[k]);
  assert.equal(s.legacy.food, 10 * Life.level(s, 'fish') + 8 * Life.level(s, 'cook'));
});

test('as oito habilidades afetam receitas, vagas, influência e Qi da chefia', () => {
  const s = Life.start();
  play(s, 30);
  const n = k => Life.level(s, k);
  const base = {...s, legacy: undefined};
  const actual = Eco.plan(s), raw = Eco.plan(base);
  assert.equal(actual.food - raw.food, 10*n('fish') + 8*n('cook'));
  assert.equal(actual.gold - raw.gold, 20*n('trade'));
  assert.equal(actual.repair - raw.repair, 3*n('build'));
  assert.equal(actual.capacity - raw.capacity, 50*n('command'));
  assert.equal(Eco.limit(s, s.chief), actual.capacity);
  assert.equal(Jade.passive(s) - Jade.passive(base), 5*n('qi'));
  assert.equal(Jade.influence(s, 0) - Jade.influence(base, 0), 8*n('lead') + 5*n('duel'));
});

test('dez sementes, 70 escolhas cada, incluindo restauração antes e depois de assumir', () => {
  for (let i = 0; i < 10; i++) {
    const s = Life.start('Yun-' + i);
    const restored = saved(s);
    play(s, 70);
    play(restored, 17);
    const adolescent = saved(restored);
    play(adolescent, 25);
    const adult = saved(adolescent);
    play(adult, 28);
    assert.deepEqual(saved(adult), saved(s));
    assert.equal(s.turn, 13);
    assert.equal(s.life.age, 21);
    assert.equal(Jade.chief(s).age, s.life.age);
    assert.equal(s.gameOver, false);
  }
});
