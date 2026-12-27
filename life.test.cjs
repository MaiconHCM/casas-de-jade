// Execute com "node --test tests.cjs life.test.cjs relations.test.cjs".
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
require('./economy.js');
require('./game.js');
require('./stories.js');
require('./relations.js');
require('./life.js');
require('./life-view.js');

const saved = s => JSON.parse(JSON.stringify(s));
const clock = s => [s.life.age, s.life.day, s.life.hour];
const skills = ['fish', 'cook', 'build', 'duel', 'lead', 'command', 'qi', 'trade'];

function reject(s, attempt) {
  const before = saved(s);
  assert.equal(attempt(), false);
  assert.deepEqual(saved(s), before, 'uma ação recusada mudou a partida');
}

function answer(s) {
  const e = Life.current(s);
  if (e && !s.life.result) {
    assert.ok(e.minAge <= s.life.age, e.id);
    assert.equal(Life.choose(s, e.choices.findIndex(c => !c.need)), true, e.id);
  }
  if (s.life.result) assert.equal(Life.next(s), true);
}

// Uma hora por vez, para detectar bloqueio ou salto de tempo ao resolver um encontro.
function run(s, hours, work = false) {
  const events = [];
  const routine = ['fish', 'duel', 'cook', 'build'];
  for (let i = 0; i < hours; i++) {
    const l = s.life;
    if (work && !l.task && l.hour >= 6 && l.hour < 20) {
      Life.begin(s, routine[Math.floor(l.hour / 3) % routine.length]);
    }
    const hour = l.hour, task = l.task?.key;
    assert.equal(Life.tick(s), true);
    const e = Life.current(s);
    if (e) {
      if (e.activity) assert.equal(e.activity, task, e.id);
      events.push({day:l.day, hour:l.hour, id:e.id, task});
    }
    answer(s);
    assert.equal(l.hour, (hour + 1) % 24);
  }
  return events;
}

test('cada encontro tem ID único, escolhas livres e requisitos alcançáveis', () => {
  assert.equal(new Set(JadeStories.map(e => e.id)).size, JadeStories.length);
  for (const e of JadeStories) {
    assert.ok(e.choices.length >= 2 && e.choices.length <= 4, e.id);
    assert.ok(e.choices.some(c => !c.need), e.id);
    if (e.activity) assert.ok(skills.includes(e.activity), e.id);
    for (const c of e.choices) {
      assert.ok(c.label && c.result, e.id);
      if (c.xp) assert.ok(skills.includes(c.skill) && c.xp > 0, e.id);
      if (c.chance != null) assert.ok(c.chance > 0 && c.chance <= 100, e.id);
      if (c.need) assert.ok(skills.includes(c.need.skill) && c.need.level >= 1 && c.need.level <= 5, e.id);
    }
  }
});

test('o primeiro dia começa livre e cada atividade custa o tempo anunciado', () => {
  for (const [key, hours] of Object.entries({fish:3, duel:2, cook:2, build:3})) {
    const s = Life.start(), l = s.life;
    assert.deepEqual(clock(s), [8, 1, 8]);
    assert.equal(l.event, null);
    assert.equal(l.task, null);
    assert.equal(Life.begin(s, key), true);
    assert.equal(l.task.key, key);
    assert.equal(l.task.left, hours);
    assert.equal(l.task.total, hours);
    reject(s, () => Life.begin(s, 'fish'));
    run(s, hours - 1);
    assert.equal(l.task.left, 1);
    run(s, 1);
    assert.equal(l.task, null);
    assert.deepEqual(clock(s), [8, 1, 8 + hours]);
  }
});

test('cancelar conserva o tempo gasto e libera a próxima atividade', () => {
  const s = Life.start();
  reject(s, () => Life.begin(s, 'inexistente'));
  reject(s, () => Life.begin(s, 'sleep'));
  assert.ok(Life.begin(s, 'fish'));
  run(s, 1);
  assert.ok(Life.cancel(s));
  assert.equal(s.life.task, null);
  assert.deepEqual(clock(s), [8, 1, 9]);
  assert.ok(Life.begin(s, 'cook'));
});

test('restrições de idade e horário, sono e passagem da meia-noite', () => {
  for (const key of ['lead', 'qi', 'trade', 'command']) {
    const s = Life.start();
    reject(s, () => Life.begin(s, key));
    s.life.age = 12;
    assert.ok(Life.begin(s, key), key);
  }
  const s = Life.start();
  s.life.hour = 20;
  reject(s, () => Life.begin(s, 'fish'));
  assert.ok(Life.begin(s, 'duel'));
  run(s, 2);
  assert.deepEqual(clock(s), [8, 1, 22]);
  assert.ok(Life.begin(s, 'sleep'));
  const duration = s.life.task.left;
  assert.ok(duration >= 8 && duration <= 10);
  assert.deepEqual(run(s, duration), []);
  assert.deepEqual(clock(s), [8, 2, duration - 2]);
  assert.equal(s.life.task, null);
});

test('o relógio e a atividade param no encontro, inclusive ao restaurar a partida', () => {
  let s;
  for (let i = 0; i < 512; i++) {
    s = Life.start('Lago-' + i);
    assert.ok(Life.begin(s, 'fish'));
    Life.tick(s);
    if (s.life.event) break;
  }
  assert.ok(Life.current(s), 'nenhum encontro interrompeu a pesca');
  const remaining = s.life.task.left, now = clock(s);
  s = saved(s);
  Life.migrate(s);
  reject(s, () => Life.tick(s));
  reject(s, () => Life.begin(s, 'cook'));
  reject(s, () => Life.cancel(s));
  reject(s, () => Life.next(s));
  assert.equal(Life.choose(s, Life.current(s).choices.findIndex(c => !c.need)), true);
  const result = saved(s.life.result);
  s = saved(s);
  Life.migrate(s);
  assert.deepEqual(s.life.result, result);
  reject(s, () => Life.choose(s, 0));
  reject(s, () => Life.tick(s));
  assert.ok(Life.next(s));
  reject(s, () => Life.next(s));
  assert.deepEqual(clock(s), now);
  assert.equal(s.life.task.left, remaining);
  run(s, remaining);
  assert.equal(s.life.task, null);
  assert.deepEqual(clock(s), [8, 1, 11]);
});

test('opções com requisito bloqueiam o ganho até atingir o nível indicado', () => {
  const s = Life.start();
  s.life.event = 'carpa';
  const idx = Life.current(s).choices.findIndex(c => c.need?.skill === 'fish');
  assert.ok(idx >= 0);
  reject(s, () => Life.choose(s, idx));
  reject(s, () => Life.choose(s, 99));
  s.life.xp.fish = Life.thresholds[1];
  assert.equal(Life.level(s, 'fish'), 1);
  assert.ok(Life.choose(s, idx));
  assert.ok(Life.next(s));
  assert.deepEqual(clock(s), [8, 1, 8]);
});

test('uma escolha neutra registra o ocorrido sem conceder XP, bens ou opinião', () => {
  const s = Life.start(), l = s.life;
  l.event = 'sino';
  const before = saved({xp:l.xp, bag:l.bag, bonds:l.bonds});
  assert.ok(Life.choose(s, 0));
  assert.equal(l.result.xp, 0);
  assert.deepEqual(saved({xp:l.xp, bag:l.bag, bonds:l.bonds}), before);
  assert.ok(l.history.length);
});

test('20% de +1 Liderança tem sucesso e falha, sem sorteio extra ao recarregar', () => {
  const original = Life.start();
  original.life.event = 'carpa';
  const idx = Life.current(original).choices.findIndex(c => c.skill === 'lead' && c.chance === 20 && c.xp === 1);
  assert.ok(idx >= 0);
  let hits = 0;
  for (let i = 0; i < 1000; i++) {
    const s = saved(original);
    s.life.rng = Math.imul(i, 2654435761) >>> 0;
    const restored = saved(s);
    assert.ok(Life.choose(s, idx) && Life.choose(restored, idx));
    assert.deepEqual(restored.life.result, s.life.result);
    const xp = s.life.xp.lead;
    assert.ok(xp === 0 || xp === 1);
    assert.equal(s.life.result.xp, xp);
    hits += xp;
  }
  assert.ok(hits > 160 && hits < 240, hits + ' sucessos em 1000 amostras fixas');
});

test('o mesmo calendário tem dias tranquilos e dias com encontros durante tarefas', () => {
  const a = Life.start('Ponte'), b = Life.start('Ponte'), c = Life.start('Bosque');
  const days = 40, path = run(a, 24 * days, true);
  assert.ok(path.some(e => e.task));
  assert.ok(new Set(path.map(e => e.day)).size < days);
  assert.deepEqual(clock(a), [8, days + 1, 8]);
  const first = run(b, 24 * 15, true);
  const restored = saved(b);
  Life.migrate(restored);
  assert.deepEqual([...first, ...run(restored, 24 * 25, true)], path);
  assert.deepEqual(saved(restored), saved(a));
  assert.notDeepEqual(run(c, 24 * days, true), path);
});

test('uma interação válida ocupa uma hora e não pode ser repetida imediatamente', () => {
  const s = Life.start();
  const find = id => Bonds.profile(s, id)?.actions.find(a => !a.reason);
  const p = s.people.find(p => find(p.id));
  assert.ok(p);
  const key = find(p.id).key;
  reject(s, () => Life.talk(s, p.id, 'inexistente'));
  assert.ok(Life.talk(s, p.id, key));
  assert.deepEqual(clock(s), [8, 1, 9]);
  answer(s);
  reject(s, () => Life.talk(s, p.id, key));
  s.life.hour = 2;
  reject(s, () => Life.talk(s, p.id, key));
});

test('um ano tem 360 dias e só o aniversário muda a idade', () => {
  const s = Life.start();
  run(s, 360 * 24 - 9);
  assert.deepEqual(clock(s), [8, 360, 23]);
  run(s, 1);
  assert.deepEqual(clock(s), [9, 1, 0]);
  assert.equal(s.turn, 0);
  assert.equal(Life.adult(s), false);
});

function heir() {
  const s = Life.start();
  Object.assign(s.life, {age:17, day:360, hour:23});
  Object.assign(s.life.bag, {food:3, gold:5, qi:7});
  for (const k of skills) s.life.xp[k] = Life.thresholds[2];
  return s;
}

test('a chefia recebe bens e os oito bônus uma única vez, aos 18 anos', () => {
  const s = heir(), before = saved(s);
  assert.ok(Life.tick(s));
  assert.equal(Life.adult(s), true);
  assert.deepEqual(clock(s), [18, 1, 0]);
  assert.equal(Jade.chief(s).age, 18);
  assert.equal(s.turn, 0);
  for (const k of Object.keys(before.life.bag)) assert.equal(s[k], before[k] + before.life.bag[k]);
  const base = {...s, legacy:undefined};
  const actual = Eco.plan(s), raw = Eco.plan(base);
  assert.equal(actual.food - raw.food, 2 * (10 + 8));
  assert.equal(actual.gold - raw.gold, 2 * 20);
  assert.equal(actual.repair - raw.repair, 2 * 3);
  assert.equal(actual.capacity - raw.capacity, 2 * 50);
  assert.equal(Jade.passive(s) - Jade.passive(base), 2 * 5);
  assert.equal(Jade.influence(s, 0) - Jade.influence(base, 0), 2 * (8 + 5));
  const restored = saved(s);
  Life.migrate(restored);
  assert.deepEqual(saved(restored), saved(s));
});

test('a economia adulta só avança a cada 90 dias e acompanha os aniversários', () => {
  const s = heir();
  run(s, 1);
  const cities = saved(s.cities);
  for (let season = 1; season <= 4; season++) {
    run(s, 90 * 24 - 1);
    assert.equal(s.turn, season - 1);
    run(s, 1);
    assert.equal(s.turn, season);
    assert.equal(s.life.age, Jade.chief(s).age);
    assert.deepEqual(clock(s), [season === 4 ? 19 : 18, (season * 90) % 360 + 1, 0]);
  }
  assert.notDeepEqual(saved(s.cities), cities);
});

test('a migração preserva os ganhos da versão de três escolhas e pode ser repetida', () => {
  const s = Life.start();
  s.life = {age:11, hour:14, part:2, event:'carpa', result:{i:1, hours:3, up:true},
    history:[{age:11, hour:14, title:'A carpa dourada', text:'Ajudar Bo'}], seen:[], trained:false,
    xp:{fish:0, cook:0, build:0, duel:1, lead:2, command:0, qi:0, trade:0},
    bag:{food:0, gold:3, qi:2}, rng:87921, origin:1};
  const before = saved(s.life);
  Life.migrate(s);
  assert.equal(s.life.age, 11);
  assert.ok(s.life.day >= 1 && s.life.day <= 360);
  for (const k of ['xp', 'bag', 'history']) assert.deepEqual(s.life[k], before[k]);
  const restored = saved(s);
  Life.migrate(restored);
  assert.deepEqual(saved(restored), saved(s));
  answer(restored);
  run(restored, 1);
  assert.equal(restored.life.age, 11);
});

test('o desfecho envolve o membro sorteado e mantém a lembrança após o encontro', () => {
  const s = Life.start(), p = s.people[1], other = s.people[2];
  const first = Bonds.profile(s, p.id), second = Bonds.profile(s, other.id);
  s.life.event = 'pedra-lisa';
  s.life.actor = p.id;
  assert.ok(Life.choose(s, 2));
  assert.ok(s.life.result.text.includes(p.name));
  assert.ok(!s.life.result.text.includes('{nome}'));
  assert.ok(Life.next(s));
  const next = Bonds.profile(s, p.id);
  assert.ok(next.memory);
  assert.equal(next.opinion, first.opinion - 4);
  assert.equal(Bonds.profile(s, other.id).opinion, second.opinion);
});

test('falhar na pescaria especial não entrega a recompensa do acerto', () => {
  const cases = new Set();
  for (let i = 0; i < 60 && cases.size < 2; i++) {
    const s = Life.start('Truta-' + i), l = s.life;
    l.event = 'margem-secreta';
    l.actor = s.people[1].id;
    l.xp.fish = Life.thresholds[1];
    const gold = l.bag.gold, xp = l.xp.fish;
    const choice = Life.current(s).choices[2];
    assert.ok(Life.choose(s, 2));
    const ok = l.xp.fish > xp;
    assert.equal(l.result.text, ok ? choice.result : choice.miss);
    assert.equal(l.bag.gold, gold + (ok ? choice.gold : 0));
    cases.add(ok);
  }
  assert.equal(cases.size, 2);
});

test('adiantar dias reproduz o sorteio hora a hora e para no início da estação', () => {
  const a = Life.start('Calendário'), b = saved(a);
  for (const n of [0, -1, 91, 1.5]) reject(a, () => Life.runDays(a, n));
  assert.ok(Life.runDays(a, 90));
  const hours = 90 * 24 - 8;
  assert.equal(a.life.fast, hours);
  reject(a, () => Life.runDays(a, 1));
  reject(a, () => Life.begin(a, 'cook'));
  reject(a, () => Life.talk(a, 0, 'talk'));
  assert.deepEqual(run(a, hours), run(b, hours));
  assert.equal(a.life.fast, 0);
  assert.deepEqual(clock(a), [8, 91, 0]);
  assert.deepEqual(saved(a), saved(b));
  assert.ok(Life.runDays(a, 1));
  assert.equal(a.life.fast, 24);
  run(a, 7);
  assert.equal(a.life.fast, 17);
  assert.ok(Life.cancel(a));
  assert.equal(a.life.fast, 0);
  assert.deepEqual(clock(a), [8, 91, 7]);
  assert.ok(Life.begin(a, 'duel'));
});

test('um encontro impede que o avanço rápido ultrapasse a hora de decisão', () => {
  const s = Life.start();
  // A sequência com esta semente começa abaixo de 0,1%.
  s.life.rng = 1972;
  assert.ok(Life.runDays(s, 2));
  assert.ok(Life.tick(s));
  assert.ok(Life.current(s));
  assert.equal(s.life.fast, 47);
  reject(s, () => Life.tick(s));
  answer(s);
  assert.deepEqual(clock(s), [8, 1, 9]);
  run(s, 47);
  assert.equal(s.life.fast, 0);
  assert.deepEqual(clock(s), [8, 3, 8]);
});

test('um save adulto antigo mantém os níveis de habilidade e a estação econômica', () => {
  const s = Life.start();
  Jade.chief(s).age = 21;
  s.turn = 14;
  s.life = {age:21, hour:17, part:2, event:'enchente', result:null, history:[], seen:[], trained:true,
    xp:{fish:3, cook:6, build:10, duel:15, lead:2, command:0, qi:0, trade:0},
    bag:{food:1, gold:3, qi:2}, rng:257, origin:0};
  Life.migrate(s);
  assert.deepEqual(clock(s), [21, 181, 17]);
  assert.equal(Life.season(s), Jade.seasons[s.turn % 4]);
  assert.deepEqual(['fish', 'cook', 'build', 'duel'].map(k => Life.level(s, k)), [2, 3, 4, 5]);
  assert.equal(s.legacy.food, 10 * 2 + 8 * 3);
  assert.equal(s.turn, 14);
});

test('reencontros de amizade e rivalidade respeitam o vínculo com o próprio participante', () => {
  for (const [delta, expected] of [[45, 'Amizade'], [-40, 'Rivalidade'], [0, null]]) {
    const s = Life.start();
    Bonds.adjust(s, 3, delta, 'Um dia marcante');
    let seen = 0;
    for (let day = 0; day < 80; day++) {
      s.life.rng = 1972;
      assert.ok(Life.tick(s));
      const e = Life.current(s);
      if (e?.bond) {
        assert.equal(e.bond, expected);
        assert.equal(s.life.actor, 3);
        seen++;
      }
      answer(s);
      run(s, 23);
    }
    assert.equal(seen > 0, expected !== null);
  }
});

test('uma decisão na pesca abre um reencontro exclusivo, uma única vez', () => {
  for (const [choice, allowed, other] of [[0, 'volta', 'bo'], [1, 'bo', 'volta']]) {
    const s = Life.start();
    s.life.event = 'carpa';
    assert.ok(Life.choose(s, choice) && Life.next(s));
    const events = [];
    for (let day = 0; day < 120; day++) {
      assert.ok(Life.begin(s, 'fish'));
      events.push(...run(s, 24));
    }
    assert.equal(events.filter(e => e.id === allowed).length, 1);
    assert.ok(!events.some(e => e.id === other || e.id === 'carpa'));
  }
});

test('a Casa mantém os laços, os guardas e uma árvore conectada quando Yun assume', () => {
  const s = heir(), old = Jade.chief(s);
  Bonds.adjust(s, old.id, 35, 'Uma conversa sobre o vale');
  const opinion = Bonds.profile(s, old.id).opinion;
  const count = s.people.length, soldiers = s.soldiers;
  run(s, 1);
  assert.notEqual(s.chief, old.id);
  assert.equal(Bonds.profile(s, s.chief), null);
  assert.equal(Bonds.profile(s, old.id).opinion, opinion);
  assert.equal(s.people.length, count + 1);
  assert.equal(new Set(s.people.map(p => p.face)).size, s.people.length);
  assert.equal(s.people.reduce((sum, p) => sum + p.guard, 0), soldiers);
  assert.equal(s.people.filter(p => p.parent === null).length, 1);
  for (const p of s.people) {
    const visited = new Set();
    let current = p;
    while (current.id !== s.chief) {
      assert.ok(!visited.has(current.id), 'ciclo na linhagem');
      visited.add(current.id);
      current = Jade.find(s, current.parent);
      assert.ok(current, 'membro sem ligação com a Casa');
    }
  }
});

test('a semente Vale-3 dá acesso ao encontro anunciado sem forçar as demais partidas',()=>{
  const s=Life.start('Vale-3');
  assert.ok(Life.begin(s,'fish'));
  Life.tick(s);
  assert.equal(s.life.hour,9);
  assert.equal(s.life.event,'pedra-lisa');
  assert.equal(Jade.find(s,s.life.actor).name,'Liu Lian');
  const html=LifeView.render(s);
  assert.match(html,/20% de \+1 XP em Liderança/);
  assert.doesNotMatch(html,/\{nome\}|undefined|NaN/);
  assert.match(html,/Árvore da Casa/);
  assert.ok(Life.choose(s,0));
  assert.equal(Bonds.profile(s,s.life.actor).opinion,5);
  assert.ok(Life.next(s));
  assert.equal(s.life.task.left,2);
  run(s,2);
  assert.deepEqual(clock(s),[8,1,11]);
});

test('são exibidas a árvore, as opções e as respostas de todos os encontros',()=>{
  for(const e of JadeStories){
    const s=Life.start('Inverno','<img onerror>');
    s.life.event=e.id;
    s.life.age=e.minAge;
    if(e.text.includes('{nome}'))s.life.actor=3;
    const html=LifeView.render(s);
    assert.match(html,/Árvore da Casa/);
    assert.equal((html.match(/data-action="choose"/g)||[]).length,e.choices.length);
    assert.doesNotMatch(html,/\{nome\}|undefined|NaN|<img onerror>/);
    Object.keys(Life.skills).forEach(k=>s.life.xp[k]=Life.thresholds[4]);
    for(const i in e.choices){
      const state=saved(s);
      Life.choose(state,Number(i));
      const view=LifeView.render(state);
      assert.match(view,/data-action="continue"/);
      assert.doesNotMatch(view,/\{nome\}|undefined|NaN|<img onerror>/);
    }
  }
});

test('a velocidade não muda os eventos nem o saldo dos dias ativos e tranquilos',()=>{
  const states=Life.speeds.map(speed=>{
    const s=Life.start('Vale-3');
    s.life.speed=speed;
    run(s,24*10,true);
    s.life.speed=1;
    return s;
  });
  for(const s of states)assert.deepEqual(s,states[0]);
});
