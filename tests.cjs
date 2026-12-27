// Execute com "node --test tests.cjs". Todos os cenários usam a API pública da campanha.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
require('./economy.js');
require('./game.js');
globalThis.window = {};
require('./map.js');
const { worldMap } = window;
delete globalThis.window;

function success(result) {
  assert.equal(result.ok, true, result.msg);
}
function reject(s, attempt) {
  const before = JSON.stringify(s);
  const result = attempt();
  assert.equal(result.ok, false);
  assert.ok(result.msg);
  assert.equal(JSON.stringify(s), before, 'uma ação recusada alterou a partida');
}
function unique(values) {
  assert.equal(new Set(values).size, values.length);
}
function verify(s) {
  for (const n of [s.gold, s.food, s.kits, s.qi, s.soldiers, s.morale, s.broken]) {
    assert.ok(Number.isInteger(n) && n >= 0);
  }
  assert.ok(s.broken <= s.soldiers && s.morale <= 100);
  unique(s.claims);
  for (const c of s.cities) {
    assert.ok(c.food >= 0 && c.kits >= 0 && c.purse >= 0);
    for (const h of c.houses) assert.ok(h.power > 0 && h.treasury >= 0 && h.soldiers >= 0);
  }
  if (s.gameOver) return;
  assert.equal(s.people.reduce((sum,p)=>sum+p.guard,0),s.soldiers);
  for(const p of s.people)assert.ok(p.guard>=0 && p.guard%50===0);
  assert.equal(s.people.filter(p => p.parent === null).length, 1);
  assert.equal(Jade.chief(s).parent, null);
  assert.ok(s.people.length <= 16);
  unique(s.people.map(p => p.id));
  unique(s.people.map(p => p.face));
  unique(s.people.map(p => p.name));
  for (const land of s.lands) {
    assert.ok(s.cities[land.city] && Eco.buildings[land.type]);
    if (land.manager !== null) assert.ok(Jade.find(s, land.manager));
  }
  for (const person of s.people) {
    assert.ok(person.loyalty >= 0 && person.loyalty <= 100);
    assert.ok(person.progress >= 0 && person.progress <= 100);
    assert.ok(s.lands.filter(l => l.manager === person.id).length <= 2);
    let p = person;
    const path = new Set();
    while (p.parent !== null) {
      assert.ok(!path.has(p.id), 'ciclo na árvore');
      path.add(p.id);
      p = Jade.find(s, p.parent);
      assert.ok(p, 'vínculo com tutor ausente');
    }
    assert.equal(p.id, s.chief);
    assert.equal(Jade.depth(s, person), path.size);
  }
}
function advance(s, n = 1) {
  for (let i = 0; i < n; ++i) {
    Jade.turn(s);
    verify(s);
  }
}

test('a semente determina o mapa e a campanha, sem consumir sorte ao desenhar', () => {
  const a = Jade.start(), b = Jade.start('Jade-108'), c = Jade.start('Solstício');
  const svg = worldMap(a);
  assert.equal((svg.match(/data-action="city"/g) || []).length, 5);
  assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
  assert.notEqual(svg, worldMap(c));
  assert.notEqual(svg, worldMap(a, 1));
  assert.equal(svg, worldMap(b));
  assert.notDeepEqual(a.cities, c.cities);
  assert.deepEqual(a, b);
  advance(a, 15);
  const restored = JSON.parse(JSON.stringify(a));
  advance(restored, 15);
  advance(b, 30);
  assert.deepEqual(restored, b);
});

test('32 mapas possuem cinco cidades, cinco relíquias e dez Casas rivais distintas', () => {
  for (let seed = 0; seed < 32; seed++) {
    const s = Jade.start('Jade-' + seed, 'Casa do Sol');
    assert.equal(s.name, 'Casa do Sol');
    assert.equal(s.cities.length, 5);
    unique(s.cities.map(c => c.name));
    unique(s.cities.map(c => c.relic));
    unique([s.name, ...s.cities.flatMap(c => c.houses.map(h => h.name))]);
    for (const [i, c] of s.cities.entries()) {
      assert.equal(c.houses.length, 2);
      for (const other of s.cities.slice(0, i)) assert.ok(Math.hypot(c.x-other.x, c.y-other.y) >= 210);
    }
    verify(s);
  }
});

test('orientação e cobrança têm efeitos opostos em Qi, progresso e lealdade', () => {
  const guided = Jade.start(), taxed = Jade.start();
  for (const [s, mode] of [[guided, 'guide'], [taxed, 'take']]) {
    success(Jade.act(s, 1, mode));
    const expected = s.qi + Jade.flow(s);
    advance(s);
    assert.equal(s.qi, expected);
  }
  const a = Jade.find(guided, 1), b = Jade.find(taxed, 1);
  assert.equal(taxed.qi - guided.qi, 18);
  assert.equal(a.loyalty - b.loyalty, 11);
  assert.ok(a.progress > b.progress);
  const gold = taxed.gold, loyalty = b.loyalty;
  success(Jade.act(taxed, 1, 'gift'));
  assert.equal(taxed.gold, gold - 80);
  assert.equal(b.loyalty, Math.min(loyalty + 18, 100));
});

test('admissão exige tutor qualificado, vaga e ouro', () => {
  const s = Jade.start();
  reject(s, () => Jade.act(s, 4, 'join'));
  reject(s, () => Jade.act(s, 0, 'join'));
  const gold = s.gold;
  success(Jade.act(s, 1, 'join'));
  assert.equal(s.gold, gold - 180);
  assert.equal(Jade.children(s, 1).length, 3);
  reject(s, () => Jade.act(s, 1, 'join'));
  verify(s);
});

test('o chefe também precisa delegar e um administrador desleal reduz a produção', () => {
  const s = Jade.start();
  reject(s, () => Eco.build(s, 'farm', 0, 0));
  reject(s, () => Eco.assign(s, 2, 0));
  success(Eco.assign(s, 0, 1));
  const start = Eco.plan(s);
  success(Jade.act(s, 1, 'take'));
  advance(s, 5);
  assert.ok(Eco.plan(s).food < start.food && Eco.plan(s).repair < start.repair);
  advance(s, 3);
  assert.equal(Jade.find(s, 1), undefined);
  assert.equal(s.lands[0].manager, null);
  assert.equal(s.lands[2].manager, null);
  assert.equal(Eco.plan(s).repair, 0);
  reject(s, () => Eco.assign(s, 2, 1));
  success(Eco.assign(s, 2, 2));
  assert.ok(Eco.plan(s).repair > 0);
});

test('acolhimento emergencial aceita órfãos além do limite normal de três', () => {
  const s = Jade.start();
  for (const id of [1, 2, 3]) success(Jade.act(s, id, 'take'));
  success(Jade.act(s, 4, 'free'));
  advance(s, 9);
  assert.equal(Jade.children(s, s.chief).length, 4);
  reject(s, () => Jade.act(s, s.chief, 'join'));
});

test('sucessão respeita a indicação e libera os bens do antecessor', () => {
  const s = Jade.start();
  reject(s, () => Jade.act(s, 4, 'heir'));
  success(Jade.act(s, 1, 'heir'));
  advance(s, 47);
  assert.equal(s.generation, 1);
  advance(s);
  assert.equal(s.generation, 2);
  assert.equal(s.chief, 1);
  assert.equal(s.heir, null);
  assert.equal(Jade.find(s, 0), undefined);
  assert.equal(s.lands.filter(l => l.manager === null).length, 2);
  assert.equal(s.gameOver, false);
});

test('a Casa sem herdeiros termina e o tempo para', () => {
  const s = Jade.start();
  for (const p of s.people.slice(1)) success(Jade.act(s, p.id, 'take'));
  advance(s, 48);
  assert.equal(s.gameOver, true);
  const ended = JSON.stringify(s);
  Jade.turn(s);
  assert.equal(JSON.stringify(s), ended);
});

test('desgaste, forja, soldos e rações correspondem ao plano da estação', () => {
  const s = Jade.start();
  success(Eco.enlist(s, 50));
  reject(s, () => Eco.enlist(s, 50));
  success(Eco.build(s, 'barracks', 1, 0));
  success(Eco.enlist(s, 50));
  assert.equal(s.kits, 0);
  const p = Eco.plan(s), {gold, kits, food} = s;
  assert.equal(p.wear, 20);
  advance(s);
  assert.equal(s.gold, gold + p.gold);
  assert.equal(s.food, food + p.food);
  assert.equal(s.kits, kits + p.kits);
  assert.equal(s.broken, Math.max(0, p.wear - p.repair));
  success(Eco.enlist(s, -50));
  assert.equal(s.soldiers, 150);
});

test('sem gestores a tropa perde equipamentos, moral e efetivo', () => {
  const s = Jade.start();
  success(Eco.assign(s, 0, 1));
  success(Eco.assign(s, 1, 2));
  for (const id of [1, 2]) success(Jade.act(s, id, 'take'));
  success(Eco.enlist(s, 50));
  success(Eco.trade(s, 0, 'kits', -50));
  advance(s, 4);
  success(Eco.trade(s, 0, 'kits', -50));
  advance(s, 9);
  assert.ok(s.broken > 0 && s.morale < 100);
  advance(s, 5);
  assert.equal(s.food, 0);
  assert.ok(s.soldiers < 150);
});

test('comércio conserva estoques e moeda, sem ganho na recompra imediata', () => {
  for (const resource of ['food', 'kits']) {
    for (const qty of [50, -50]) {
      const s = Jade.start(), c = s.cities[0];
      const stock = s[resource] + c[resource], money = s.gold + c.purse, gold = s.gold;
      const unit = Eco.price(s, 0, resource)[qty > 0 ? 'buy' : 'sell'];
      success(Eco.trade(s, 0, resource, qty));
      assert.equal(s.gold, gold - qty * unit);
      assert.equal(s[resource] + c[resource], stock);
      assert.equal(s.gold + c.purse, money);
      success(Eco.trade(s, 0, resource, -qty));
      assert.ok(s.gold < gold);
      assert.equal(s.gold + c.purse, money);
      assert.equal(s[resource] + c[resource], stock);
      reject(s, () => Eco.trade(s, 0, resource, 100));
    }
  }
});

test('vitória por decisões de cultivo, delegação, recrutamento e disputas locais', () => {
  const s = Jade.start('Jade-108');
  reject(s, () => Jade.campaign(s, 0));
  reject(s, () => Jade.campaign(s, 1));
  success(Jade.act(s, s.chief, 'train'));
  success(Jade.act(s, s.chief, 'train'));
  assert.equal(Jade.chief(s).level, 3);
  success(Eco.build(s, 'market', 1, 1));
  success(Eco.build(s, 'market', 2, 2));
  success(Eco.enlist(s, 50));
  advance(s, 2);
  success(Eco.build(s, 'barracks', 2, 2));
  success(Eco.enlist(s, 50));
  const production = Jade.passive(s);
  success(Jade.campaign(s, 0));
  assert.equal(Jade.passive(s), production + 8);
  reject(s, () => Jade.campaign(s, 1));
  advance(s);
  reject(s, () => Jade.campaign(s, 0));
  success(Jade.campaign(s, 1));
  advance(s, 2);
  assert.equal(s.won, false);
  success(Jade.campaign(s, 2));
  Jade.checkWin(s);
  assert.deepEqual(s.claims, [0, 1, 2]);
  assert.equal(s.won, true);
  assert.equal(s.gameOver, false);
  verify(s);
});

test('comprar o estoque local encarece kits e limita o recrutamento dos rivais', () => {
  const buyer = Jade.start(), control = Jade.start();
  const initial = Eco.price(buyer, 0, 'kits').buy;
  success(Eco.trade(buyer, 0, 'kits', 50));
  success(Eco.trade(buyer, 0, 'kits', 50));
  assert.ok(Eco.price(buyer, 0, 'kits').buy > initial);
  reject(buyer, () => Eco.trade(buyer, 0, 'kits', 50));
  advance(buyer);
  advance(control);
  const garrison = s => s.cities[0].houses.reduce((sum, h) => sum + h.soldiers, 0);
  assert.ok(garrison(buyer) < garrison(control));
});

test('santuário acrescenta Qi uma só vez e não altera o treinamento do chefe', () => {
  const s = Jade.start();
  const base = Jade.passive(s), progress = Jade.chief(s).progress;
  success(Eco.build(s, 'shrine', 3, 4));
  const added = Eco.plan(s).qi;
  assert.ok(added > 0);
  assert.equal(Jade.passive(s), base + added);
  const expected = s.qi + Jade.flow(s);
  advance(s);
  assert.equal(s.qi, expected);
  assert.equal(Jade.chief(s).progress, progress);
});

test('a árvore continua conectada após sucessão e abandono em diferentes sementes', () => {
  for (let seed = 1; seed <= 12; seed++) {
    const s = Jade.start('Linhagem ' + seed);
    success(Jade.act(s, 1, 'heir'));
    success(Jade.act(s, 2, 'take'));
    success(Jade.act(s, 3, 'join'));
    advance(s, 64);
    assert.equal(s.chief, 1);
    assert.equal(s.generation, 2);
    assert.equal(s.gameOver, false);
  }
});

test('a guarda acompanha o comandante desleal e deixa o quartel sem gestor', () => {
  const s=Jade.start();
  success(Eco.build(s,'barracks',1,0));
  success(Eco.enlist(s,50,1));
  success(Eco.transfer(s,0,1));
  assert.equal(s.people[1].guard,100);
  assert.equal(s.soldiers,150);
  reject(s,()=>Eco.transfer(s,1,1));
  success(Jade.act(s,1,'take'));
  advance(s,7);
  assert.ok(Eco.strength(s)<s.soldiers*0.75);
  advance(s);
  assert.equal(s.soldiers,50);
  assert.equal(Eco.plan(s).capacity,150);
  assert.equal(s.lands.at(-1).manager,null);
  verify(s);
});

test('ampliar quartéis permite superar mil soldados sob um único comando', () => {
  const s=Jade.start();
  success(Eco.build(s,'forge',2,0));
  success(Eco.build(s,'barracks',1,0));
  const i=s.lands.length-1;
  reject(s,()=>Eco.upgrade(s,0));
  advance(s,2);
  success(Eco.build(s,'market',2,1));
  advance(s,38);
  for(let n=0;n<3;n++) success(Eco.upgrade(s,i));
  const before={gold:s.gold,kits:s.kits};
  assert.equal(Eco.limit(s,1),1050);
  assert.equal(Eco.plan(s).capacity,1150);
  for(let n=0;n<21;n++) success(Eco.enlist(s,50,1));
  assert.equal(s.people[1].guard,1050);
  assert.equal(s.kits,before.kits-1050);
  assert.equal(s.gold,before.gold-3150);
  reject(s,()=>Eco.enlist(s,50,1));
  assert.ok(Eco.plan(s).food<0 && Eco.plan(s).gold<0);
  reject(s,()=>Eco.assign(s,i,2));
  success(Eco.assign(s,i,3));
  assert.ok(Eco.strength(s)<=150);
  success(Eco.transfer(s,1,3));
  assert.equal(s.people[3].guard,50);
  verify(s);
});
