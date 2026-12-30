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
const clock = s => [s.life.age, s.life.day, s.life.period];
const periods = ['Manhã', 'Meio-dia', 'Tarde', 'Pôr do sol', 'Noite', 'Madrugada'];
const rarities = ['common', 'uncommon', 'rare'];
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

// Um encontro interrompe o período atual. Resolver a cena completa esse
// mesmo período. A passagem à chefia acontece no início do novo ano.
function run(s, count) {
  const events = [];
  for (let i = 0; i < count; i++) {
    const {day, period, focus} = s.life;
    assert.equal(Life.tick(s), true);
    const e = Life.current(s);
    if (e && e.id !== 'selo-da-casa' && !e.memorial) {
      assert.ok(period < 4, 'encontro durante o descanso');
      assert.equal(s.life.day, day, e.id);
      assert.equal(s.life.period, period, e.id);
      if (e.activity) assert.equal(e.activity, focus, e.id);
      events.push({day, period, id:e.id, activity:e.activity, rarity:e.rarity, actor:s.life.actor,
        bond:e.bond, currentBond:e.bond?Bonds.profile(s,s.life.actor).bond:null});
    }
    answer(s);
    assert.equal(s.life.period, (period + 1) % periods.length);
    assert.equal(s.life.day, period === 5 ? day % 360 + 1 : day);
  }
  return events;
}

test('cada encontro tem ID único, escolhas livres e requisitos alcançáveis', () => {
  assert.equal(new Set(JadeStories.map(e => e.id)).size, JadeStories.length);
  for (const e of JadeStories) {
    assert.ok(e.choices.length >= 2 && e.choices.length <= 4, e.id);
    assert.ok(e.choices.some(c => !c.need), e.id);
    if (e.choices.some(c => c.opinion || JSON.stringify(c).includes('{nome}'))) {
      assert.ok(e.text.includes('{nome}'), e.id);
    }
    if (e.activity) assert.ok(skills.includes(e.activity), e.id);
    assert.ok(rarities.includes(e.rarity), e.id);
    for (const c of e.choices) {
      assert.ok(c.label && c.result, e.id);
      if (c.xp) assert.ok(skills.includes(c.skill) && c.xp > 0, e.id);
      if (c.chance != null) assert.ok(c.chance > 0 && c.chance <= 100, e.id);
      if (c.need) assert.ok(skills.includes(c.need.skill) && c.need.level >= 1 && c.need.level <= 5, e.id);
    }
  }
});

test('seis períodos em ordem e passagem de dia após a madrugada', () => {
  const s = Life.start();
  assert.deepEqual(clock(s), [8, 1, 0]);
  assert.equal(s.life.event, null);
  assert.equal(s.life.focus, null);
  for (const label of periods) {
    assert.equal(Life.time(s).toLowerCase(), label.toLowerCase());
    const html = LifeView.render(s);
    assert.match(html, /Árvore da Casa/);
    assert.doesNotMatch(html, /data-id="sleep"/i);
    assert.doesNotMatch(html.replace(/<[^>]*>/g, ' '), /\d+\s*h\b|\+1 hora|Dormir/i);
    run(s, 1);
  }
  assert.deepEqual(clock(s), [8, 2, 0]);
});

test('cada foco desbloqueado oferece todas as raridades e continua pelo dia seguinte', () => {
  for (const [index, key] of skills.entries()) {
    const s = Life.start();
    if (index >= 4) {
      reject(s, () => Life.begin(s, key));
      s.life.age = 12;
    }
    const pool = JadeStories.filter(e => e.activity === key && e.minAge <= s.life.age && !e.once);
    for (const rarity of rarities) assert.ok(pool.some(e => e.rarity === rarity), key + ' ' + rarity);
    assert.ok(Life.begin(s, key), key);
    assert.equal(s.life.focus, key);
    run(s, 6 * 2 + 1);
    assert.equal(s.life.focus, key);
    assert.deepEqual(clock(s), [index < 4 ? 8 : 12, 3, 1]);
    assert.ok(s.life.xp[key] > 0, key);
  }
});

test('trocar e cancelar o foco não dá tempo, recursos nem XP extras', () => {
  const s = Life.start();
  reject(s, () => Life.begin(s, 'inexistente'));
  reject(s, () => Life.begin(s, 'sleep'));
  assert.ok(Life.begin(s, 'fish'));
  run(s, 1);
  const {bag, xp} = saved(s.life);
  assert.ok(Life.begin(s, 'cook'));
  assert.equal(s.life.focus, 'cook');
  assert.deepEqual(clock(s), [8, 1, 1]);
  assert.deepEqual(s.life.xp, xp);
  assert.deepEqual(s.life.bag, bag);
  run(s, 1);
  assert.ok(Life.cancel(s));
  assert.equal(s.life.focus, null);
  assert.deepEqual(clock(s), [8, 1, 2]);
});

test('à noite e de madrugada o descanso impede trabalho, conversa e encontros', () => {
  const s = Life.start();
  assert.ok(Life.begin(s, 'fish'));
  run(s, 4);
  assert.deepEqual(clock(s), [8, 1, 4]);
  const before = saved({bag:s.life.bag, xp:s.life.xp});
  for (const period of [4, 5]) {
    assert.equal(s.life.period, period);
    assert.match(LifeView.render(s), /Descanso automático/);
    reject(s, () => Life.talk(s, 0, 'talk'));
    assert.deepEqual(run(s, 1), []);
    assert.deepEqual({bag:s.life.bag, xp:s.life.xp}, before);
    assert.equal(s.life.focus, 'fish');
  }
  assert.deepEqual(clock(s), [8, 2, 0]);
  run(s, 1);
  assert.ok(s.life.bag.food > before.bag.food);
});

test('o relógio espera a decisão, retoma uma única vez e mantém o foco ao recarregar', () => {
  let s = Life.start('Lago');
  assert.ok(Life.begin(s, 'fish'));
  let now;
  for (let i = 0; i < 180 && !s.life.event; i++) {
    now = clock(s);
    assert.ok(Life.tick(s));
  }
  assert.ok(Life.current(s), 'nenhum encontro interrompeu a pesca');
  assert.deepEqual(clock(s), now);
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
  assert.deepEqual(clock(s), now);
  assert.deepEqual(s.life.result, result);
  assert.equal((LifeView.question(s, true).match(/<button/g)||[]).length, 1);
  assert.ok(LifeView.question(s, true).includes(result.close));
  assert.doesNotMatch(LifeView.question(s, true), /Ficar em pausa|Retomar foco/);
  assert.doesNotMatch(LifeView.question(s, false), /Retomar foco/);
  reject(s, () => Life.choose(s, 0));
  reject(s, () => Life.tick(s));
  assert.ok(Life.next(s));
  reject(s, () => Life.next(s));
  assert.deepEqual(clock(s), [now[0], now[1], now[2] + 1]);
  assert.equal(s.life.focus, 'fish');
  assert.match(LifeView.render(s), /data-id="fish" aria-pressed="true"/);
  run(s, 12);
  assert.equal(s.life.focus, 'fish');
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
  assert.equal(s.life.age, 8);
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

test('o calendário combina dias tranquilos e encontros, no máximo um por dia', () => {
  const a = Life.start('Ponte'), b = Life.start('Ponte'), c = Life.start('Bosque');
  for (const s of [a,b,c]) assert.ok(Life.begin(s, 'cook'));
  const days = 40, path = run(a, 6 * days);
  assert.ok(path.some(e => e.activity === 'cook'));
  assert.equal(new Set(path.map(e => e.day)).size, path.length);
  assert.ok(path.length < days);
  assert.deepEqual(clock(a), [8, days + 1, 0]);
  const first = run(b, 6 * 15);
  const restored = saved(b);
  Life.migrate(restored);
  assert.deepEqual([...first, ...run(restored, 6 * 25)], path);
  assert.deepEqual(saved(restored), saved(a));
  assert.notDeepEqual(run(c, 6 * days), path);
});

test('o foco limita os eventos de atividade e os raros são menos frequentes', () => {
  const counts = {common:0, uncommon:0, rare:0};
  for (const key of skills) {
    const s = Life.start('Caminho-' + key);
    s.life.age = 12;
    assert.ok(Life.begin(s, key));
    const events = run(s, 6 * 360);
    const specific = events.filter(e => e.activity === key);
    assert.ok(specific.length > 0, key);
    for (const event of specific) counts[event.rarity]++;
    assert.equal(s.life.focus, key);
  }
  assert.ok(counts.rare > 0 && counts.uncommon > counts.rare && counts.common > counts.uncommon, JSON.stringify(counts));
});

test('uma conversa ocupa um período e mantém o foco sem executar a atividade em paralelo', () => {
  const s = Life.start();
  assert.ok(Life.begin(s, 'fish'));
  const p = s.people.find(p => Bonds.profile(s, p.id)?.available);
  assert.ok(p);
  reject(s, () => Life.talk(s, p.id, 'inexistente'));
  assert.ok(Life.talk(s, p.id, 'talk'));
  assert.ok(s.life.result);
  assert.match(LifeView.question(s), /data-action="continue"/);
  answer(s);
  assert.deepEqual(clock(s), [8, 1, 1]);
  assert.equal(s.life.focus, 'fish');
  assert.equal(s.life.xp.fish, 0);
  assert.equal(s.life.bag.food, 0);
  reject(s, () => Life.talk(s, p.id, 'talk'));
  run(s, 1);
  assert.ok(s.life.bag.food > 0);
});

test('um ano tem 360 dias e só o aniversário muda a idade', () => {
  const s = Life.start();
  run(s, 360 * 6 - 1);
  assert.deepEqual(clock(s), [8, 360, 5]);
  run(s, 1);
  assert.deepEqual(clock(s), [9, 1, 0]);
  assert.equal(s.turn, 0);
  assert.equal(Life.adult(s), false);
});

function heir() {
  const s = Life.start();
  Object.assign(s.life, {age:17, day:360, period:5});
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
    run(s, 90 * 6 - 1);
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
  for (const k of ['xp', 'bag']) assert.deepEqual(s.life[k], before[k]);
  assert.equal(s.life.history[0].text, before.history[0].text);
  assert.doesNotMatch(LifeView.render(s,'memories').replace(/<[^>]*>/g, ' '), /undefined|NaN|\d+\s*h\b/);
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

test('adiantar dias reproduz o sorteio por período e para na mudança de estação', () => {
  const a = Life.start('Calendário');
  assert.ok(Life.begin(a, 'duel'));
  run(a, 2);
  const b = saved(a);
  for (const n of [0, -1, 91, 1.5]) reject(a, () => Life.runDays(a, n));
  assert.ok(Life.runDays(a, 90));
  const count = 90 * 6 - 2;
  assert.equal(a.life.fast, count);
  reject(a, () => Life.runDays(a, 1));
  reject(a, () => Life.talk(a, 0, 'talk'));
  assert.deepEqual(run(a, count), run(b, count));
  assert.equal(a.life.fast, 0);
  assert.deepEqual(clock(a), [8, 91, 0]);
  assert.deepEqual(saved(a), saved(b));
  assert.ok(Life.runDays(a, 1));
  assert.equal(a.life.fast, 6);
  run(a, 3);
  assert.equal(a.life.fast, 3);
  assert.ok(Life.cancel(a));
  assert.equal(a.life.fast, 0);
  assert.equal(a.life.focus, 'duel');
  assert.deepEqual(clock(a), [8, 91, 3]);
});

test('um encontro interrompe inclusive o avanço de vários dias', () => {
  const s = Life.start();
  assert.ok(Life.begin(s, 'build'));
  assert.ok(Life.runDays(s, 60));
  let i = 0;
  while (s.life.fast && !s.life.event) {
    assert.ok(Life.tick(s));
    i++;
  }
  assert.ok(Life.current(s));
  reject(s, () => Life.tick(s));
  answer(s);
  assert.equal(s.life.fast, 60 * 6 - i);
  run(s, s.life.fast);
  assert.equal(s.life.fast, 0);
  assert.equal(s.life.focus, 'build');
  assert.deepEqual(clock(s), [8, 61, 0]);
});

test('a migração converte tarefa em foco, preserva cena e não duplica uma recompensa', () => {
  const s = Life.start();
  delete s.life.period;
  delete s.life.focus;
  Object.assign(s.life, {day:15, hour:8, task:{key:'fish', total:3, left:2}, event:'pedra-lisa', actor:3, met:true});
  s.life.xp.fish = 6;
  s.life.bag.food = 9;
  Life.migrate(s);
  assert.deepEqual(clock(s), [8, 15, 0]);
  assert.equal(s.life.focus, 'fish');
  assert.equal(s.life.xp.fish, 6);
  assert.equal(s.life.event, 'pedra-lisa');
  assert.equal(s.life.actor, 3);
  assert.ok(Life.choose(s, 2));
  assert.equal(s.life.bag.food, 12);
  const restored = saved(s);
  Life.migrate(restored);
  reject(restored, () => Life.choose(restored, 2));
  assert.ok(Life.next(restored));
  assert.equal(restored.life.bag.food, 12);
  assert.equal(restored.life.focus, 'fish');
});

test('migrar o sono antigo não cria um foco manual nem bloqueia a retomada de manhã', () => {
  const s = Life.start();
  delete s.life.period;
  delete s.life.focus;
  Object.assign(s.life, {day:72, hour:23, task:{key:'sleep',total:8,left:7}});
  Life.migrate(s);
  assert.ok([4,5].includes(s.life.period));
  assert.equal(s.life.focus, null);
  run(s, 6 - s.life.period);
  assert.equal(s.life.period, 0);
  assert.ok(Life.begin(s, 'fish'));
});

test('o foco continua na passagem à chefia e a entrega do selo não consome um período extra', () => {
  const s = Life.start('Aniversário');
  s.life.day = 360;
  s.life.age = 17;
  assert.ok(Life.begin(s, 'build'));
  run(s, 5);
  assert.deepEqual(clock(s), [17, 360, 5]);
  assert.ok(Life.tick(s));
  assert.equal(s.life.event, 'selo-da-casa');
  reject(s, () => Life.tick(s));
  answer(s);
  assert.deepEqual(clock(s), [18, 1, 0]);
  assert.equal(s.life.focus, 'build');
  run(s, 6);
  assert.equal(s.life.focus, 'build');
  assert.deepEqual(clock(s), [18, 2, 0]);
});

test('um save adulto antigo mantém os níveis de habilidade e a estação econômica', () => {
  const s = Life.start();
  Jade.chief(s).age = 21;
  s.turn = 14;
  s.life = {age:21, hour:17, part:2, event:'enchente', result:null, history:[], seen:[], trained:true,
    xp:{fish:3, cook:6, build:10, duel:15, lead:2, command:0, qi:0, trade:0},
    bag:{food:1, gold:3, qi:2}, rng:257, origin:0};
  Life.migrate(s);
  assert.deepEqual(clock(s).slice(0,2), [21, 181]);
  assert.ok([2,3].includes(s.life.period));
  assert.equal(Life.season(s), Jade.seasons[s.turn % 4]);
  assert.deepEqual(['fish', 'cook', 'build', 'duel'].map(k => Life.level(s, k)), [2, 3, 4, 5]);
  assert.equal(s.legacy.food, 10 * 2 + 8 * 3);
  assert.equal(s.turn, 14);
});

test('reencontros de amizade e rivalidade respeitam o vínculo com o próprio participante', () => {
  for (const [delta, expected] of [[45, 'Amizade'], [-40, 'Rivalidade'], [0, null]]) {
    const s = Life.start();
    Bonds.adjust(s, 3, delta, 'Um dia marcante');
    Life.begin(s, 'fish');
    const events = run(s, 6 * 360 * 4);
    // Outros moradores podem conquistar a amizade de Yun durante esses quatro anos.
    const bonds = events.filter(event => event.bond);
    if(expected)assert.ok(bonds.some(event=>event.bond===expected&&event.actor===3));
    for (const event of bonds) assert.equal(event.bond,event.currentBond);
  }
});

test('uma decisão na pesca abre um reencontro exclusivo, uma única vez', () => {
  for (const [choice, allowed, other] of [[0, 'volta', 'bo'], [1, 'bo', 'volta']]) {
    const s = Life.start();
    s.life.event = 'carpa';
    assert.ok(Life.choose(s, choice) && Life.next(s));
    assert.ok(Life.begin(s, 'fish'));
    const events = run(s, 6 * 360 * 2);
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

test('são exibidas a árvore, as opções e as respostas de todos os encontros',()=>{
  for(const e of JadeStories){
    const s=Life.start('Inverno','<img onerror>');
    s.life.event=e.id;
    s.life.age=e.minAge;
    if(e.text.includes('{nome}'))s.life.actor=3;
    const html=LifeView.render(s);
    const modal=LifeView.question(s);
    assert.ok(modal.includes(Life.rarities[e.rarity]), e.id);
    if(e.activity) assert.ok(modal.includes(Life.skills[e.activity][0]), e.id);
    assert.doesNotMatch(html,/data-action="choose"/);
    assert.doesNotMatch(modal,/\{nome\}|undefined|NaN|<img onerror>/);
    assert.match(html,/Árvore da Casa/);
    assert.equal((modal.match(/data-action="choose"/g)||[]).length,e.choices.length);
    assert.doesNotMatch(html,/\{nome\}|undefined|NaN|<img onerror>/);
    Object.keys(Life.skills).forEach(k=>s.life.xp[k]=Life.thresholds[4]);
    for(const i in e.choices){
      const state=saved(s);
      Life.choose(state,Number(i));
      const view=LifeView.question(state);
      assert.match(view,/data-action="continue"/);
      assert.doesNotMatch(view,/\{nome\}|undefined|NaN|<img onerror>/);
    }
  }
});

test('a velocidade não muda os eventos nem o saldo dos dias ativos e tranquilos',()=>{
  const states=Life.speeds.map(speed=>{
    const s=Life.start('No vale');
    assert.ok(Life.begin(s, 'cook'));
    s.life.speed=speed;
    run(s, 6 * 40);
    s.life.speed=1;
    return s;
  });
  for(const s of states)assert.deepEqual(s,states[0]);
});

test('alternar focos não duplica a entrega de um mesmo ofício no mesmo dia', () => {
  const s = Life.start();
  const l = s.life;
  l.met = true;
  for (const key of ['fish', 'cook', 'fish', 'cook']) {
    assert.ok(Life.begin(s, key));
    run(s, 1);
  }
  assert.equal(l.bag.food, Life.work.fish.food + Life.work.cook.food);
  assert.deepEqual(clock(s), [8, 1, 4]);
  assert.ok(Life.begin(s, 'build'));
  run(s, 2);
  assert.equal(l.bag.gold, 0);
  assert.equal(l.xp.build, 0);
  assert.equal(l.focus, 'build');
  l.met = true;
  run(s, 1);
  assert.equal(l.bag.gold, Life.work.build.gold);
  assert.equal(l.xp.build, 1);
  assert.ok(Life.begin(s, 'cook'));
  run(s, 1);
  assert.equal(l.bag.food, Life.work.fish.food + 2 * Life.work.cook.food);
});

test('a prática para de gerar XP no nível máximo e o foco continua', () => {
  const s = Life.start();
  s.life.xp.duel = Life.thresholds.at(-1);
  assert.ok(Life.begin(s, 'duel'));
  run(s, 6 * 14);
  assert.equal(s.life.xp.duel, Life.thresholds.at(-1));
  assert.equal(s.life.focus, 'duel');
  assert.equal(Life.level(s, 'duel'), 5);
});

test('uma resposta já paga no relógio antigo não gasta outro período nem recebe outro prêmio', () => {
  const s = Life.start();
  delete s.life.period;
  delete s.life.focus;
  Object.assign(s.life, {
    day:95, hour:12, event:'carpa', met:true, fast:23,
    task:{key:'fish',total:3,left:2},
    result:{i:0, title:'A carpa dourada', text:'Peixes na panela.', xp:1, note:'+3 comida'}
  });
  s.life.bag.food = 3;
  s.life.xp.fish = 1;
  Life.migrate(s);
  assert.deepEqual(clock(s), [8, 95, 1]);
  reject(s, () => Life.choose(s, 0));
  assert.ok(Life.next(s));
  assert.deepEqual(clock(s), [8, 95, 1]);
  assert.equal(s.life.bag.food, 3);
  assert.equal(s.life.xp.fish, 1);
  assert.equal(s.life.focus, 'fish');
});

test('o descanso automático começa após uma conversa ao pôr do sol', () => {
  const s = Life.start();
  s.life.period = 3;
  assert.ok(Life.begin(s, 'build'));
  const p = s.people.find(p => Bonds.profile(s, p.id)?.available);
  assert.ok(Life.talk(s, p.id, 'talk'));
  assert.equal(s.life.period, 3);
  assert.ok(Life.next(s));
  assert.equal(Life.resting(s), true);
  run(s, 2);
  assert.deepEqual(clock(s), [8, 2, 0]);
  assert.equal(s.life.focus, 'build');
  assert.equal(s.life.xp.build, 0);
  assert.ok(!Life.resting(s));
});

test('a frequência de encontros diminui com a rotina e reinicia ao trocar de foco', () => {
  const s = Life.start('Rotina');
  const chance = () => Life.eventChance(s.life);
  assert.equal(chance(), .005);
  Life.begin(s, 'cook');
  for (let i=0; i<32; i++) {
    assert.equal(s.life.streak, i);
    assert.equal(chance(), i<7 ? .09 : i<30 ? .03 : .015);
    run(s, 6);
  }
  Life.begin(s, 'cook');
  assert.equal(chance(), .015);
  Life.begin(s, 'fish');
  assert.equal(chance(), .09);
  Life.cancel(s);
  assert.equal(chance(), .005);
});

test('a bolsa limita a prática, preserva excedentes e permite ganhar prêmios', () => {
  const s = Life.start('Rio-31'), l = s.life;
  l.bag.food = Life.reserves.food - 1;
  Life.begin(s, 'fish');
  Life.tick(s);
  assert.equal(l.bag.food, Life.reserves.food);
  assert.equal(l.event, 'carpa');
  assert.equal(Life.current(s).rarity, 'rare');
  assert.equal(Life.choose(s, 0), true);
  assert.equal(l.bag.food, Life.reserves.food + 3);
  assert.equal((LifeView.question(s,true).match(/<button/g)||[]).length, 1);
  Life.next(s);
  run(s,5);
  l.met = true;
  run(s,6);
  assert.equal(l.bag.food, Life.reserves.food + 3);
  assert.equal(l.focus,'fish');
});

test('ouro e Qi da prática respeitam a capacidade de criança sem afetar a chefia', () => {
  for (const [focus,key] of [['build','gold'],['duel','qi']]) {
    const s = Life.start(), l = s.life;
    l.bag[key]=Life.reserves[key];
    Life.begin(s,focus);
    l.met=true;
    run(s,6);
    assert.equal(l.bag[key],Life.reserves[key]);
    l.age=18;
    l.met=true;
    const total=s[key];
    run(s,6);
    assert.equal(s[key],total+Life.work[focus][key]);
  }
});
