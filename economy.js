// Uma estação. O estoque da Casa é comum, cada cidade tem seu próprio mercado.
(() => {
  'use strict';
  const buildings = {
    farm:     {name: 'Fazenda',    desc: 'Produz 200 de comida por estação.', cost: 400},
    forge:    {name: 'Forja',      desc: 'Produz 25 kits por estação. Cada kit repara um equipamento.', cost: 400},
    market:   {name: 'Entreposto', desc: 'Rende 200 de ouro por estação, conforme o abastecimento local.', cost: 450},
    barracks: {name: 'Quartel',    desc: 'Abriga mais 250 soldados.', cost: 500},
    shrine:   {name: 'Santuário',  desc: 'Produz 30 de Qi por estação.', cost: 550}
  };
  const {min, max, ceil, floor, round} = Math;
  const clamp = (v, lo, hi) => min(hi, max(lo, v));
  const yes = msg => ({ok: true, msg});
  const no = msg => ({ok: false, msg});
  const person = (s, id) => s.people.find(p => p.id === id && p.alive !== false && !p.dead);
  const goods = {food: 'comida', kits: 'kits'};
  const validCity = (s, i) => Number.isInteger(i) && !!s.cities[i];

  function init(s, rand) {
    Object.assign(s, {gold: 1200, food: 450, kits: 100, soldiers: 100, morale: 85, broken: 0});
    person(s,s.chief).guard = s.soldiers;
    const deputy = s.people.find(p => p.id !== s.chief && person(s, p.id));
    s.lands = ['farm', 'market', 'forge'].map((type, i) => ({
      type, manager: i < 2 ? s.chief : (deputy?.id ?? null), city: s.home
    }));
    for (const c of s.cities) {
      for (const h of c.houses) {
        h.soldiers ??= 100 + 50 * floor(rand() * 5);
        h.power = clamp(h.power ?? round(100 + h.soldiers * 0.55 + rand() * 65), 130, 350);
        h.tax = round((h.soldiers + 25) * (4.8 + rand() * 0.7));
        h.treasury = h.tax;
      }
      const troops = c.houses.reduce((n, h) => n + h.soldiers, 0);
      c.civilians = round(160 + rand() * 140);
      c.grainNeed = troops + c.civilians;
      c.gearNeed = ceil(troops / 10) + 10;
      c.harvest = round(c.grainNeed * (1.01 + rand() * 0.16));
      c.workshops = round(c.gearNeed * (1.09 + rand() * 0.12));
      c.food = round(c.grainNeed * (0.70 + rand() * 0.60));
      c.kits = round(c.gearNeed * (2 + rand() * 2));
      c.purse = 2200;
    }
  }

  // Cotação por lote. O comprador seguinte paga mais quando os estoques caem.
  // A revenda usa o estoque após a entrega, evitando lucro ao desfazer uma compra.
  function price(s, cityIndex, resource) {
    if (!validCity(s, cityIndex) || !Object.hasOwn(goods, resource)) return {buy: 0, sell: 0};
    const c = s.cities[cityIndex], grain = resource === 'food';
    const target = grain ? c.grainNeed : 3 * c.gearNeed;
    const freight = cityIndex === s.home ? 0 : 1;
    const value = stock => (grain ? 2.5 : 6) * 1.7 / (0.7 + stock / target);
    return {
      buy: ceil(value(c[resource]) * 1.08) + freight,
      sell: max(0, floor(value(c[resource] + 50) * 0.92) - freight)
    };
  }

  function trade(s, i, resource, qty) {
    if (!validCity(s, i) || !Object.hasOwn(goods, resource) || ![50, -50].includes(qty))
      return no('Escolha uma cidade, mercadoria e lote de 50.');
    const c = s.cities[i], buying = qty > 0;
    const total = price(s, i, resource)[buying ? 'buy' : 'sell'] * 50;
    if (!total) return no('Sem compradores a um preço que cubra o frete.');
    if (buying && c[resource] < 50) return no('Estoque insuficiente na cidade.');
    if (!buying && s[resource] < 50) return no('Estoque insuficiente na Casa.');
    if (buying && s.gold < total) return no('Falta ouro para a compra.');
    if (!buying && c.purse < total) return no('Os mercadores estão sem ouro nesta estação.');
    const payment = buying ? total : -total;
    s.gold -= payment;
    c.purse += payment;
    s[resource] += qty;
    c[resource] -= qty;
    return yes((buying ? 'Compra' : 'Venda') + ' de 50 de ' + goods[resource] + ' por ' + total + ' de ouro.');
  }

  function managerError(s, id, except) {
    const p = person(s, id);
    if (!p) return 'Escolha um administrador vivo.';
    if (s.lands.filter((land, i) => i !== except && land.manager === id).length >= 2)
      return p.name + ' já administra o limite de 2 propriedades por pessoa, inclusive para o chefe.';
  }

  function build(s, type, id, cityIndex) {
    if (!Object.hasOwn(buildings, type) || !validCity(s, cityIndex)) return no('Obra ou cidade inválida.');
    const problem = managerError(s, id);
    if (problem) return no(problem);
    const b = buildings[type];
    if (s.gold < b.cost) return no('A obra exige ' + b.cost + ' de ouro.');
    s.gold -= b.cost;
    s.lands.push({type, manager: id, city: cityIndex});
    return yes(b.name + ' em ' + s.cities[cityIndex].name + ' sob a gestão de ' + person(s, id).name + '.');
  }

  function assign(s, index, id) {
    if (!Number.isInteger(index) || !s.lands[index]) return no('Propriedade inválida.');
    const problem = managerError(s, id, index);
    if (problem) return no(problem);
    s.lands[index].manager = id;
    return yes(person(s, id).name + ' assumiu a gestão.');
  }

  const upgradeCost = land => 300 + 200 * (land.level || 1);
  function upgrade(s, index) {
    const land = s.lands[index];
    if (!land || land.type !== 'barracks') return no('Escolha um quartel.');
    if (!person(s,land.manager)) return no('Nomeie o gestor antes de ampliar o quartel.');
    const cost = upgradeCost(land);
    if (s.gold < cost) return no('A ampliação exige '+cost+' de ouro.');
    s.gold -= cost;
    land.level = (land.level || 1)+1;
    return yes('Quartel ampliado em '+s.cities[land.city].name+'. Mais 250 vagas sob o mesmo comando.');
  }

  function plan(s) {
    const b=s.legacy;
    const p = {food: (b?.food||0)-s.soldiers, gold: (b?.gold||0)-s.soldiers, qi: b?.qi||0, repair: b?.kits||0, capacity: 150+(b?.slots||0)};
    for (const land of s.lands) {
      const m = person(s, land.manager);
      if (!m) continue;
      const loyalty = m.id === s.chief ? 1 : clamp(m.loyalty / 70, 0, 1);
      const yieldRate = (0.75 + m.skill / 200) * (0.45 + 0.55 * loyalty);
      const c = s.cities[land.city];
      switch (land.type) {
        case 'farm': p.food += round(200 * yieldRate); break;
        case 'market': p.gold += round(200 * yieldRate * clamp(c.food / c.grainNeed, 0.70, 1.10)); break;
        case 'forge': p.repair += round(25 * yieldRate); break;
        case 'shrine': p.qi += round(30 * yieldRate); break;
        case 'barracks': p.capacity += 250 * (land.level || 1); break;
      }
    }
    p.wear = ceil(max(0, s.soldiers - s.broken) / 10);
    p.kits = p.repair - min(s.kits + p.repair, s.broken + p.wear);
    return p;
  }

  // Os alojamentos são compartilhados, o comando pertence a cada membro.
  function limit(s, id) {
    const managed = s.lands.reduce((n,l)=>n+(l.manager===id && l.type==='barracks' ? l.level||1 : 0),0);
    return (s.chief === id ? 150+(s.legacy?.slots||0) : 50) + managed * 250;
  }
  function strength(s) {
    if (!s.soldiers) return 0;
    const ready = s.people.reduce((sum, p) => sum +
      min(p.guard, limit(s,p.id)) * (p.id === s.chief ? 1 : min(1, p.loyalty / 70)), 0);
    return ready * (s.soldiers - s.broken) / s.soldiers * s.morale / 100;
  }
  function release(s, p, amount) {
    const damaged = round(s.broken * amount / s.soldiers);
    p.guard -= amount;
    s.soldiers -= amount;
    s.broken = clamp(s.broken - damaged, 0, s.soldiers);
  }
  function transfer(s, from, to) {
    const src = person(s, from), dst = person(s, to);
    if (!src || !dst || src === dst) return no('Escolha dois comandantes diferentes.');
    if (src.guard < 50) return no('A guarda de origem não tem 50 soldados.');
    if (dst.guard + 50 > limit(s,to)) return no('O destino precisa de um quartel ou de vagas no comando.');
    src.guard -= 50;
    dst.guard += 50;
    return yes('50 soldados passaram de '+src.name+' para '+dst.name+'.');
  }
  function enlist(s, n, id) {
    if (![50, -50].includes(n)) return no('Escolha um grupo de 50 soldados.');
    const p = id === undefined
      ? s.people.find(q => n > 0 ? q.guard + n <= limit(s,q.id) : q.guard >= 50)
      : person(s,id);
    if (n < 0) {
      if (!p || p.guard < 50) return no('Esta guarda não tem 50 soldados para dispensar.');
      release(s,p,50);
      return yes('50 soldados dispensados sem reembolso.');
    }
    if (s.soldiers + 50 > plan(s).capacity) return no('Faltam vagas. Construa um quartel.');
    if (!p || p.guard + 50 > limit(s,p.id)) return no('Comando cheio. Escolha outro membro ou delegue um quartel.');
    if (s.gold < 150 || s.kits < 50) return no('Recrutar 50 exige 150 de ouro e 50 kits.');
    s.gold -= 150;
    s.kits -= 50;
    s.soldiers += 50;
    p.guard += 50;
    return yes(p.name+' recebeu 50 soldados. Custo extra de 50 de ouro e 50 de comida por estação.');
  }

  // Os impostos financiam as Casas rivais. Os comerciantes pagam os produtores
  // locais e recebem as compras das guarnições. A prioridade se alterna.
  function marketTurn(s, i, rand, events) {
    const c = s.cities[i];
    const poorHarvest = rand() < 0.10;
    const harvest = round(c.harvest * (poorHarvest ? 0.60 : 0.95 + 0.17 * rand()));
    const output = round(c.workshops * (0.88 + 0.24 * rand()));
    c.food = max(0, floor(c.food * 0.92) + harvest - c.civilians);
    c.kits = max(0, floor(c.kits * 0.97) + output - 10);
    c.purse = clamp(c.purse - harvest - output * 2 + c.civilians, 0, 3600);
    if (poorHarvest && (i === s.home || s.lands.some(l => l.city === i)))
      events.push('Quebra de safra em ' + c.name + '.');
    const houses = c.houses.slice();
    if (s.turn % 2) houses.reverse();
    for (const h of houses) {
      if (!h.soldiers) continue;
      const n = h.soldiers, wear = ceil(n / 10);
      h.treasury += round(h.tax * (0.9 + 0.2 * rand()));
      const paid = min(n, h.treasury);
      h.treasury -= paid;
      function purchase(resource, need) {
        const unit = price(s, i, resource).buy - (i === s.home ? 0 : 1);
        const amount = min(need, c[resource], floor(h.treasury / unit));
        h.treasury -= amount * unit;
        c.purse += amount * unit;
        c[resource] -= amount;
        return amount;
      }
      const fed = purchase('food', n), equipped = purchase('kits', wear);
      const readiness = min(paid / n, fed / n, equipped / wear);
      const previous = h.soldiers;
      if (readiness < 0.90 && n > 50) h.soldiers -= min(50, n - 50);
      else if (readiness === 1 && h.treasury >= 1.25 * h.tax && c.kits >= 50 + 2 * c.gearNeed && c.food >= c.grainNeed && rand() < 0.4) {
        const cost = 150 + 50 * (price(s, i, 'kits').buy - (i === s.home ? 0 : 1));
        if (h.treasury >= cost) {
          h.treasury -= cost;
          c.purse += cost - 150;
          c.kits -= 50;
          h.soldiers += 50;
        }
      }
      h.treasury = min(h.treasury, h.tax * 2);
      const target = 100 + h.soldiers * 0.68 * readiness;
      h.power = clamp(round(h.power + (target - h.power) * 0.13 + 0.32 * (h.soldiers - previous) + rand() * 12 - 6), 70, 475);
      if (i === s.home && h.soldiers !== previous)
        events.push(h.name + (h.soldiers > previous ? ' ampliou a guarda.' : ' perdeu tropas por falta de suprimentos.'));
    }
  }

  function tick(s, rand) {
    const events = [], p = plan(s);
    const unpaid = max(0, -s.gold - p.gold), hunger = max(0, -s.food - p.food);
    s.gold = max(0, s.gold + p.gold);
    s.food = max(0, s.food + p.food);
    s.kits += p.kits;
    s.broken = clamp(s.broken + p.wear - (p.repair - p.kits), 0, s.soldiers);
    if (unpaid) events.push('Faltaram ' + unpaid + ' de ouro para os soldos.');
    if (hunger) events.push('Faltaram ' + hunger + ' rações para a tropa.');
    if (s.broken) events.push(s.broken + ' equipamentos aguardam reparo.');
    const diverted = s.lands.map(l => person(s, l.manager)).find(m => m && m.id !== s.chief && m.loyalty < 45);
    if (diverted && rand() < 0.35) events.push(diverted.name + ' reteve parte da produção.');
    const strain = (unpaid * 30 + hunger * 45 + s.broken * 15) / max(1, s.soldiers);
    const overcrowded = s.soldiers > p.capacity;
    const change = strain || overcrowded ? -ceil(strain) - (overcrowded ? 10 : 0) : 5;
    s.morale = clamp(s.morale + change, 0, 100);
    if (overcrowded) events.push('Quartéis superlotados. A moral caiu.');
    if (s.morale < 25 && s.soldiers >= 50 && (unpaid || hunger || overcrowded)) {
      const commander = s.people.filter(p => p.guard >= 50).sort((a,b) => a.loyalty-b.loyalty)[0];
      release(s,commander,50);
      events.push('50 soldados da guarda de '+commander.name+' desertaram.');
    }
    s.cities.forEach((_, i) => marketTurn(s, i, rand, events));
    return events;
  }

  globalThis.Eco = {init, tick, build, assign, upgrade, upgradeCost, enlist, limit, strength, transfer, release, trade, plan, price, buildings};
})();
