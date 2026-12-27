/* Cartography is a view of the world. Its own generator never advances the game RNG. */
(() => {
  const escape = value => String(value).replace(/[&<>"']/g, ch =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[ch]));
  const sq = n => n * n;
  const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
  const round = Math.round;
  const clamp = (x,lo,hi) => Math.min(hi,Math.max(lo,x));
  const point = (x,y) => ({x:round(x), y:round(y)});
  const xy = p => p.x + ',' + p.y;
  const cross = (a,b,c) => (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
  const intersects = (a,b,c,d) => cross(a,b,c)*cross(a,b,d)<0 && cross(c,d,a)*cross(c,d,b)<0;
  const distToSegment = (p,a,b) => {
    const t = clamp(((p.x-a.x)*(b.x-a.x)+(p.y-a.y)*(b.y-a.y)) /
      Math.max(1,sq(b.x-a.x)+sq(b.y-a.y)),0,1);
    return Math.hypot(p.x-a.x-t*(b.x-a.x), p.y-a.y-t*(b.y-a.y));
  };
  function random(seed) {
    let k = 148871;
    for (const c of String(seed)) k = Math.imul(k ^ c.codePointAt(0), 16777619);
    return (a,b) => {
      k = (Math.imul(1664525,k) + 1013904223) >>> 0;
      return a+(b-a)*k/4294967296;
    };
  }
  function curve(pts) {
    let d='M'+xy(pts[0]);
    for (let i=1;i<pts.length-1;i++) {
      const a=pts[i], b=pts[i+1];
      d+='Q'+xy(a)+' '+xy(point((a.x+b.x)/2,(a.y+b.y)/2));
    }
    return d+'L'+xy(pts[pts.length-1]);
  }
  const use = (id,x,y,s=1) =>
    `<use xlink:href="#wm-${id}" transform="translate(${round(x)} ${round(y)}) scale(${+s.toFixed(2)})"/>`;

  // The shortest road network, followed by up to two nearby non-crossing links.
  function roads(cities,rnd) {
    const pairs = [];
    cities.forEach((a,i) => cities.slice(i+1).forEach(b =>
      pairs.push({a,b,len:distance(a,b)})));
    pairs.sort((l,r)=>l.len-r.len);
    const tree=[], joined=new Set([cities[0]]);
    while(joined.size<cities.length) {
      const edge=pairs.find(({a,b})=>joined.has(a)!==joined.has(b));
      joined.add(edge.a); joined.add(edge.b); tree.push(edge);
    }
    for(const e of pairs) {
      if(tree.length>=cities.length+1) break;
      if(tree.includes(e) || e.len>410 || tree.some(f=>intersects(e.a,e.b,f.a,f.b))) continue;
      if(cities.some(c=> c!==e.a && c!==e.b && distToSegment(c,e.a,e.b)<100)) continue;
      tree.push(e);
    }
    return tree.map(({a,b,len})=>{
      const pts=[a];
      const dx=(b.x-a.x)/len, dy=(b.y-a.y)/len;
      const n=Math.ceil(len/52);
      for(let i=1;i<n;i++) {
        const k=i/n, off=rnd(-16,16);
        pts.push(point(a.x+dx*len*k+dy*off,a.y+dy*len*k-dx*off));
      }
      pts.push(b);
      return pts;
    });
  }

  const symbols=`
    <linearGradient id="wm-sea" x1="0" y1="0" x2=".95" y2="1">
      <stop stop-color="#d4e0c8"/><stop offset=".7" stop-color="#b7cfc1"/><stop offset="1" stop-color="#8fb7af"/>
    </linearGradient>
    <radialGradient id="wm-paper" cx=".47" cy=".55" r=".68">
      <stop stop-color="#faf0d3"/><stop offset=".73" stop-color="#f0e3bc"/><stop offset="1" stop-color="#dec897"/>
    </radialGradient>
    <linearGradient id="wm-rise" x1="0" x2="0" y1="0" y2="1">
      <stop stop-color="#758e76"/><stop offset=".65" stop-color="#bfd0ad"/><stop offset="1" stop-color="#dee0bc" stop-opacity=".2"/>
    </linearGradient>
    <linearGradient id="wm-gold" x2=".8" y2=".9">
      <stop stop-color="#a1702c"/><stop offset=".45" stop-color="#ffe4a1"/><stop offset="1" stop-color="#ac7429"/>
    </linearGradient>
    <pattern id="wm-wave" width="46" height="23" patternUnits="userSpaceOnUse">
      <path d="M1 7q6-5 12-1t12 0m-17 5q4 2 10 0m11 8q4-4 12-1" fill="none" stroke="#fff9da" stroke-opacity=".54"/>
    </pattern>
    <pattern id="wm-fields" width="83" height="52" patternUnits="userSpaceOnUse">
      <path d="M3 5l8-1m-4 4h10m29 26l2 2 2-5m5 4l2-2m14-26h5M15 41l3-2m0 7h7" fill="none" stroke="#b09c62" stroke-width=".85" opacity=".52"/>
    </pattern>
    <g id="wm-peak" stroke-linejoin="round">
      <path d="M-49 2l18-20 6-2 9-18 6-4 8-21 6 4 7 15 5 4 9 19 5 4 14 16" fill="url(#wm-rise)"/>
      <path d="M-1-62l7 17-4 5 8 17-3 4 9 15 30 4-17-17-4-4-9-19-5-4-7-15Z" fill="#476960" opacity=".48"/>
      <path d="M-32-14l9-9 8-14 6-5 7-20-1 16-5 6 1 5-9 5-4 11-4-1Z" fill="#fff8de"/>
      <path d="M-47 1l17-19 5-2 9-18 6-4 8-21 6 4 7 15 5 4 9 19 5 4 13 16M-4-46l-5 9 2 4-8 11m17-25 6 14 1-7 8 19 9 8m-49 0 8-13m7 12 6-11 2 4" fill="none" stroke="#385d52" stroke-width="1.35"/>
      <path d="M-11-31l-11 17m15-26-8 12m16-7 5 9m7-11 5 13m-5-6 4 9m-1-2 8 12M-32-6l10-7m23-5 6 9" fill="none" stroke="#526e57" stroke-width=".8"/>
    </g>
    <g id="wm-pine">
      <path d="M0-21l-5 9 3-1-5 7 4-1-5 6 8-1 8 1-5-6 4 1-5-7 3 1Z" fill="#62856b" stroke="#3e624f" stroke-width=".95"/>
      <path d="M0-20v18l8 1-5-6 4 1-5-7 3 1Z" fill="#30594c"/>
      <path d="M0-4v6" stroke="#60462f" stroke-width="2"/>
    </g>
    <g id="wm-boat" stroke="#694729" stroke-linejoin="round">
      <path d="M-17-2q19 3 34 0L10 4H-9Z" fill="#80553b"/>
      <path d="M0-2v-30m3 29V-20" fill="none" stroke-width="1.4"/>
      <path d="M-2-27q-11 5-12 20l12 1ZM5-19l10 12-10 1Z" fill="#f3dfae" stroke-width=".75"/>
      <path d="M-3-19l-5-1m5 7-8-1m12-17 9 2-9 2Z" fill="#ad402a" stroke-width=".7"/>
      <path d="M-21 6h22m5 0h11M-4 9h15" stroke="#537d74" fill="none"/>
    </g>
    <g id="wm-roof" stroke="#423629" stroke-width="1.1" stroke-linejoin="round">
      <path d="M-28-3Q-21 2-11-7L-2-12H2L11-7Q21 2 28-3Q24 3 19 4H-19Q-24 3-28-3Z" fill="currentColor"/>
      <path d="M-26-1Q-15 3-2-9L8-3 2-4M-20 2h40" stroke="#ecc47c" stroke-width=".95" fill="none"/>
    </g>
    <g id="wm-palace" stroke-linejoin="round">
      <path d="M-36 17q35-6 72 0l-8 6h-56Z" fill="#655036" opacity=".25"/>
      <path d="M-29 11h58l6 7H-35Z" fill="#d4bf8a" stroke="#58482f"/>
      <path d="M-10-24h20v13h-20ZM-14-11h28V1h-28ZM-20 0h40v14h-40Z" fill="#f8dfaa" stroke="#503626" stroke-width="1.5"/>
      <path d="M-6-21v8m6-8v8m6-8v8M-10-7v6m6-6v6M4-7v6m6-6v6M-15 3v11M15 3v11" stroke="#a43c25" stroke-width="3"/>
      <path d="M-6 14V9a6 6 0 0 1 12 0v5Z" fill="#503b2c"/>
      <path d="M0-43v11" stroke="#60462e" stroke-width="2"/>
      <circle cy="-41" r="2.3" fill="#d9a94d" stroke="#684523"/>
      <use xlink:href="#wm-roof" transform="translate(0 -23) scale(.61 .82)"/>
      <use xlink:href="#wm-roof" transform="translate(0 -12) scale(.79 .84)"/>
      <use xlink:href="#wm-roof"/>
      <path d="M-21 14h42m-26 0-4 4H9l-4-4m-12 2H7" stroke="#64482b" fill="#e9d4a9"/>
    </g>`;

  function marker(c,i,active) {
    const color=active?'#ad3925':'#164e48';
    const w=clamp(c.name.length*10+36,105,196)/2;
    const fit=c.name.length>14 ? 'textLength="'+(2*w-24)+'" lengthAdjust="spacingAndGlyphs"' : '';
    const name=escape(c.name);
    return `<g transform="translate(${c.x} ${c.y})" id="wm-city-${i}" data-action="city" data-id="${i}"
      class="wm-town" role="button" tabindex="0" aria-pressed="${active}" aria-label="Cidade ${i+1}, ${name}">
      <title>${name}</title>
      <circle cx="0" cy="-8" r="46" fill="#fff7dc" fill-opacity=".001"/>
      <circle class="wm-halo" cy="-8" r="42" fill="#ffee9f" fill-opacity=".35" stroke="url(#wm-gold)" stroke-width="3.5" opacity="${active?1:0}"/>
      <circle cy="-8" r="37.5" stroke="${active?'#a87525':'#938263'}" fill="#fff6d8" fill-opacity=".78"/>
      <use xlink:href="#wm-palace" color="${color}"/>
      <g transform="translate(31 -34)">
        <circle r="13" fill="${color}" stroke="#efd594" stroke-width="2"/>
        <text fill="#fff7d4" text-anchor="middle" font-size="16" y="5.5" font-weight="bold">${i+1}</text>
      </g>
      <path d="M${-w} 25l6-6h${2*w-12}l6 6v20l-6 6h${12-2*w}l-6-6Z" fill="${active?'#174a41':'#fff5d8'}" stroke="${active?'url(#wm-gold)':'#a8854b'}" stroke-width="${active?2.5:1.35}"/>
      <text ${fit} x="0" y="41" font-size="18" font-weight="bold" text-anchor="middle" fill="${active?'#fff1c1':'#33291d'}">${name}</text>
    </g>`;
  }

  let lastKey, base;
  function terrain(cities,seed) {
    const r=random(seed), links=roads(cities,r);
    const coast=[];
    // Wrap the coastline around all settlements, even close to the map edges.
    for(let y=-20;y<=438;y+=14){
      const limit=Math.max(...cities.map(c=>c.x+59-.43*Math.abs(c.y-y)));
      coast.push(point(Math.max(limit, 707+37*Math.cos(y/36)+r(-19,20)),y));
    }
    coast.push(point(758,465),point(740,504));
    for(let x=717;x>=-20;x-=14){
      const limit=Math.max(...cities.map(c=>c.y+55-.33*Math.abs(c.x-x)));
      coast.push(point(x,Math.max(limit, 481+27*Math.sin(x/51)+r(-14,14))));
    }
    const seaEdge=curve(coast);
    const windRose=cities.some(c=>distance(c,{x:51,y:56})<96)
      ? 'translate(40 48) scale(.69)' : 'translate(51 56)';
    const shipY=Array.from({length:7},(_,i)=>102+i*40)
      .sort((a,b)=>distanceToCoast(b)-distanceToCoast(a))[0];
    function distanceToCoast(y) {
      return Math.min(...coast.map(q=>distance(q,{x:766,y})));
    }
    const land=seaEdge+'L-60 512V-40Z';
    const river=[];
    const cx=r(204,556), amp=r(36,86);
    for(let y=-24;y<578;y+=29) {
      let x=cx+amp*Math.cos(y/50)+r(-17,17);
      for(const c of cities) if(Math.abs(c.y-y)<70 && Math.abs(c.x-x)<63)
        x=c.x+(cx<c.x?-64:64);
      river.push(point(x,y));
    }
    const fork=river[round(r(7,13))], branch=[fork];
    for(let x=fork.x-30;x>-65;x-=32) {
      let y=fork.y+31*Math.sin((x-fork.x)/48)+r(-15,15);
      for(const c of cities) if(Math.abs(c.x-x)<86 && Math.abs(c.y-y)<64)
        y=c.y+(fork.y<c.y?-70:70);
      branch.push(point(x,y));
    }
    const rivers=[river,branch];
    const near = (pt,lines,t) => lines.some(pts=>pts.some((a,i)=>i && distToSegment(pt,pts[i-1],a)<t));
    const open = (p,s) => !cities.some(c=>Math.abs(c.x-p.x)<80+s && Math.abs(c.y-p.y)<53+s)
      && !(p.x<98 && p.y<96) && !near(p,links,s*.8+5) && !near(p,rivers,s*.78+6);
    const textures=[];
    for(let i=0;i<12;i++){
      const x=r(-30,760),y=r(-20,545),angle=r(-1.25,1.25);
      for(let j=-3;j<=3;j++){
        const p=point(x+j*42*Math.cos(angle)+r(-11,11),y+j*42*Math.sin(angle)+r(-16,16));
        const size=r(.53,1.14)*(1-Math.abs(j)*.095);
        if(open(p,28*size)) textures.push({p,peak:true,size});
      }
    }
    for(let i=0;i<44;i++){
      const x=r(5,743),y=r(0,522);
      for(let j=0;j<12;j++){
        const p=point(x+r(-34,34),y+r(-25,25));
        if(open(p,6) && !textures.some(o=>distance(p,o.p)<(o.peak?32*o.size:8)))
          textures.push({p,size:r(.48,1)});
      }
    }
    const fills=textures.sort((a,b)=>a.p.y-b.p.y).map(({peak,p,size}) =>
      use(peak?'peak':'pine',p.x,p.y+(peak?26*size:8*size),size)).join('');
    const paths=links.map(curve).join(' ');
    return `<defs>${symbols}
      <clipPath id="wm-land"><path d="${land}"/></clipPath>
    </defs>
    <g pointer-events="none">
      <rect width="800" height="540" fill="url(#wm-sea)" opacity=".86"/>
      <rect width="800" height="540" fill="url(#wm-wave)"/>
      <path d="${seaEdge}" fill="none" stroke="#f9eabe" stroke-opacity=".64" stroke-width="30"/>
      <path d="${seaEdge}" fill="none" stroke="#699e92" stroke-width="25" stroke-opacity=".69"/>
      <path d="${seaEdge}" fill="none" stroke="#fff9da" stroke-width="13"/>
      <path d="${land}" stroke="#7e885e" stroke-width="1.7" fill="url(#wm-paper)" fill-opacity=".96"/>
      <g clip-path="url(#wm-land)">
        <rect width="800" height="540" fill="url(#wm-fields)"/>
        ${rivers.map((pts,i)=>`<path d="${curve(pts)}" stroke="#689b95" stroke-width="${12-i*5}" fill="none"/>
          <path d="${curve(pts)}" stroke="#a7ccbf" stroke-width="${9-i*5}" fill="none"/>`).join('')}
        ${fills}
      </g>
      <path d="${paths}" fill="none" stroke="#f5e4b7" stroke-width="6" stroke-linecap="round"/>
      <path d="${paths}" fill="none" stroke="#9d6230" stroke-width="2.5" stroke-dasharray="5 5" stroke-linecap="round"/>
      ${use('boat',766,shipY,.94)}
      <g transform="${windRose}" stroke="#806234" fill="none">
        <circle r="27"/><circle r="23" stroke-dasharray="1 3"/>
        ${[0,90,180,270].map(a=>`<g transform="rotate(${a})"><path d="M0-32l6 26-6 6-6-6Z" fill="#fff1ce"/><path d="M0-32l6 26-6 6Z" fill="#164e48"/></g>`).join('')}
        <circle r="4" fill="#b1412c"/><text y="-35" fill="#423629" font-size="13" text-anchor="middle" stroke="none" font-weight="bold">N</text>
      </g>
      <rect x="5" y="5" width="790" height="530" fill="none" stroke="#846431" opacity=".67"/>
      ${[[7,7,0],[793,7,90],[793,533,180],[7,533,270]].map(([x,y,a])=>`<path transform="translate(${x} ${y})rotate(${a})" d="M1 30V1H30M7 20V7H20" stroke="#9c7134" fill="none" stroke-width="2"/>`).join('')}
    </g>`;
  }
  window.worldMap=(state, selectedCity=0)=>{
    const cities=state.cities.map(c=>({x:+c.x,y:+c.y,name:String(c.name)}));
    const key=JSON.stringify([state.seed,cities.map(xy)]);
    if(key!==lastKey){base=terrain(cities,state.seed);lastKey=key;}
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 800 540"
      class="world-map" style="display:block;width:100%;height:auto;max-height:100%;font-family:Georgia,Lora,serif"
      aria-label="Mapa das cidades e estradas" role="group" stroke-linecap="round" stroke-linejoin="round">
      <style>.world-map .wm-town{cursor:pointer}.world-map .wm-town:hover .wm-halo,.world-map .wm-town:focus-visible .wm-halo{opacity:1}</style>
      ${base}${cities.map((city,i)=>marker(city,i,i===Number(selectedCity))).join('')}
    </svg>`;
  };
})();
