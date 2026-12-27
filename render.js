// Renderização 2D da linhagem e da moldura do jogo. Cada controle também
// gera um retângulo para um botão acessível na camada HTML.
(() => {
  const ink='#252d23', jade='#14574a', teal='#259d85', gold='#ac782e', darkGold='#80581e',
        ivory='#fff7e2', red='#973c2c', olive='#4b5935';
  const palette=['#1e7652','#ba442a','#287a9c','#966a2c','#65708c'];
  const glyphs=[
    'M0 9C-15 0 -6 -6 8 -10C10 0 8 8 0 6M-6 10L4 -4',
    'M0 -11Q5 -6 3 0L7 -4Q13 10 0 11Q-11 9 -7 -2L-5 2Q-5 -3 0 -11M0 3Q5 8 0 10Q-5 7 0 3',
    'M0 -11Q16 6 0 10Q-16 7 0 -11M-4 2Q-4 6 0 6',
    'M-11 6L-3 -8L2 2L6 -4L11 6ZM-6 -2L-3 -1L-1 -3',
    'M0 -11L9 -3L6 8L-6 8L-9 -3ZM0 -11L-3 -2L0 8L3 -2ZM-9 -3L9 -3'
  ];
  const emblems={
    coin:'M-4 -4H4V4H-4ZM-9 -9Q0 -16 9 -9M-9 9Q0 15 9 9',
    grain:'M-11 14L8 -9M-5 6Q0 8 6 4Q1 3 -5 6M-2 2Q0 -4 -3 -9Q-6 -1 -2 2M2 -2Q2 -10 6 -14Q7 -7 2 -2M-1 1Q6 2 11 -2Q4 -3 -1 1M5 -5Q14 -6 13 -14Q6 -12 5 -5M-7 7Q-6 1 -10 -4Q-12 3 -7 7',
    helm:'M-13 4 Q-11 -10 0 -11Q11 -11 13 4L10 5L13 13L6 10L6 3L2 4L0 12L-2 4L-6 3L-6 10L-13 13L-10 5ZM-13 2Q0 -2 13 2M0 -15V4',
    crystal:'M-9 4L-6 -8L5 -15L11 -6L8 7L-3 15ZM-6 -8L0 -5L5 -15M11 -6L0 -5L-3 15M0 -5L-9 4L8 7',
    menu:'M-10 -7H10M-10 0H10M-10 7H10',
    branch:'M-10 10V4H10V10M0 -2V4M-3 -8L0 -11L3 -8L0 -5ZM-13 10L-10 7L-7 10L-10 13ZM7 10L10 7L13 10L10 13Z',
    scroll:'M-9 -10H10Q15 -10 13 -5H8V8Q8 12 4 12H-11Q-16 10 -13 6H4Q3 12 6 11M-9 6V-7Q-9 -10 -6 -10M-5 -4H5M-5 0H3',
    lotus:'M0 9Q-8 0 0 -11Q8 0 0 9M0 9Q-10 8 -11 -6Q-4 -4 0 9Q5 -4 11 -6Q10 8 0 9M-9 1L-14 1Q-12 10 0 9Q12 10 14 1L9 1',
    flag:'M-8 12V-12M-8 -10Q-4 -13 0 -10Q4 -7 10 -10V2Q4 5 0 2Q-4 0 -8 2',
    next:'M-8 -9L4 0L-8 9ZM8 -9V9',
    play:'M-6 -9L9 0L-6 9Z', pause:'M-7 -8H-3V8H-7ZM3 -8H7V8H3Z',
    center:'M-10 -3V-10H-3M3 -10H10V-3M10 3V10H3M-3 10H-10V3M-3 0H3M0 -3V3'
  };
  const num=n=>n.toLocaleString('pt-BR');
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const pathCache=new Map();
  function paint(ctx,w,h,s,u,art){
    const wide=w>=520&&h<606, mobile=w<800&&!wide, tiny=w<365, touch=mobile||wide;
    const short=mobile&&h<685, hits=[];
    const button=(x,y,bw,bh,action,label,id='')=>hits.push({x,y,w:bw,h:bh,action,label,id});
    function rect(x,y,bw,bh,color){ctx.fillStyle=color;ctx.fillRect(x,y,bw,bh)}
    function stroke(x,y,bw,bh,color,sw=1){ctx.lineWidth=sw;ctx.strokeStyle=color;ctx.strokeRect(x,y,bw,bh)}
    function line(x,y,X,Y,col=gold,sw=1){
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.strokeStyle=col;ctx.lineWidth=sw;ctx.stroke();
    }
    function circle(x,y,r,color,border,sw=1){
      ctx.beginPath();ctx.arc(x,y,Math.max(.1,r),0,Math.PI*2);
      if(color){ctx.fillStyle=color;ctx.fill()}
      if(border){ctx.strokeStyle=border;ctx.lineWidth=sw;ctx.stroke()}
    }
    function grad(x,y,X,Y,colors){const g=ctx.createLinearGradient(x,y,X,Y);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
    function txt(t,x,y,size,c=ink,align='center',font='normal',max=9999,halo=false){
      ctx.textAlign=align;ctx.textBaseline='middle';
      ctx.font=font==='sans'||font==='boldsans'?(font==='boldsans'?'bold ':'')+size+'px Arial, sans-serif':
        font+' '+size+'px Georgia, "Times New Roman", serif';
      if(halo){ctx.strokeStyle='#fff2d9e8';ctx.lineWidth=4;ctx.lineJoin='round';ctx.strokeText(String(t),x,y,max)}
      ctx.fillStyle=c;ctx.fillText(String(t),x,y,max);
    }
    function icon(t,x,y,k,co,fill,sw=1.65){
      const data=emblems[t]||t;
      let path=pathCache.get(data);
      if(!path){path=new Path2D(data);pathCache.set(data,path)}
      ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.lineJoin='round';ctx.lineCap='round';
      if(fill){ctx.fillStyle=fill;ctx.fill(path)}
      if(co){ctx.lineWidth=sw;ctx.strokeStyle=co;ctx.stroke(path)}
      ctx.restore();
    }
    function gem(x,y,r,co=gold){
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);
      rect(-r,-r,2*r,2*r,co);rect(-r*.49,-r*.49,r*.98,r*.98,ivory);ctx.restore();
    }
    function divider(x,y,len){
      line(x,y,x+len,y,grad(x,y,x+len,y,['#b6813000',gold,gold,'#b6813000']));
      gem(x+len/2,y,3.5);
    }
    function frame(x,y,bw,bh){
      stroke(x,y,bw,bh,'#976627ab');stroke(x+4,y+4,bw-8,bh-8,'#bd9b586e');
      for(const a of [0,1])for(const b of [0,1]){
        ctx.save();ctx.translate(x+bw*a,y+bh*b);ctx.scale(a?-1:1,b?-1:1);
        icon('M-2 23V-2H23M3 17H11V3H18V10H14V7M3 13H7V3H3V7',0,0,1,gold,null,1.6);ctx.restore();
      }
    }
    function box(x,y,bw,bh,label,action,primary=false,sym=null,id=''){
      const cy=y+bh/2,cx=x+bw/2;
      ctx.save();ctx.beginPath();
      const cut=6;
      ctx.moveTo(x+cut,y);ctx.lineTo(x+bw-cut,y);ctx.lineTo(x+bw,y+cut);ctx.lineTo(x+bw,y+bh-cut);
      ctx.lineTo(x+bw-cut,y+bh);ctx.lineTo(x+cut,y+bh);ctx.lineTo(x,y+bh-cut);ctx.lineTo(x,y+cut);ctx.closePath();
      ctx.fillStyle=primary?grad(x,y,x,y+bh,['#26705a','#10463e']):'#fff5e1ce';
      ctx.fill();ctx.lineWidth=1;ctx.strokeStyle=darkGold;ctx.stroke();ctx.clip();
      stroke(x+3,y+3,bw-6,bh-6,primary?'#e7c578':'#ceb483',.85);
      if(sym)icon(sym,cx-Math.min(bw*.36,77),cy,.74,primary?'#f9db99':darkGold);
      txt(label,cx+(sym?11:0),cy+.6,Math.min(primary?21:17,Math.max(bh*.43,14)),primary?ivory:ink,'center',primary?'bold':'normal',bw-(sym?56:14));
      ctx.restore();button(x,y,bw,bh,action,label,id);
    }
    function portrait(p,x,y,r,selected){
      const fr=p.young?art.yun:art.faces,sz=fr.width/(p.young?2:4);
      const metal=grad(x-r,y-r,x+r,y+r,['#835315','#eeb349','#fff7be','#a2651e','#e8be61']);
      ctx.save();ctx.shadowColor='#4b351245';ctx.shadowOffsetY=3;ctx.shadowBlur=7;
      circle(x,y,r+2,ivory,metal,2);ctx.restore();
      if(selected){
        circle(x,y,r+7,null,gold,1.4);circle(x,y,r+5,null,'#fff9d7',2);
        for(let a=0;a<4;a++)gem(x+Math.cos(a*Math.PI/2)*(r+7),y+Math.sin(a*Math.PI/2)*(r+7),3.4,jade);
      }
      circle(x,y,r,metal);
      ctx.save();circle(x,y,r-3);ctx.clip();
      ctx.drawImage(fr,(p.young?1:p.face%4)*sz+2,(p.young?1:Math.floor(p.face/4))*sz+2,sz-4,sz-4,x-r,y-r,r*2,r*2);
      ctx.restore();circle(x,y,r-3,null,'#735029',.8);
      const size=clamp(r*.196,8.6,16);
      circle(x,y+r,size+1,ivory,'#7e5219',1);circle(x,y+r,size,palette[p.element],metal,1.6);
      icon(glyphs[p.element],x,y+r,size/14,ivory,null,1.9);
      if(s.heir===p.id){
        const a=x+r*.72,b=y-r*.7;circle(a,b,10,jade,'#e7bc60',1.7);
        icon('M-6 4L-7 -4L-3 0L0 -6L3 0L7 -4L6 4Z',a,b,1,'#fee39d','#fee39d',1);
      }
    }
    const top=wide?44:mobile?80:62,navH=touch?44:47,bar=top+navH;
    const foot=h-(wide?50:mobile?(short?54:88):62);
    const mainRight=mobile?w:w-(wide?clamp(w*.29,176,260):clamp(w*.247,265,385));
    const yEnd=mobile?foot-(short?98:108):foot;
    const sceneH=yEnd-bar;
    const base=art.bg;
    ctx.save();ctx.imageSmoothingQuality="high";rect(0,0,w,h,ivory);ctx.drawImage(base,0,0,w,h);
    // Margens de leitura do cabeçalho e do calendário.
    rect(0,0,w,top,'#fffaece0');line(0,top,w,top,'#9e783f');
    const lx=wide?21:mobile?26:41,ly=touch?22:31;
    ctx.save();ctx.translate(lx,ly);ctx.rotate(-Math.PI/4);
    for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);icon('M-1 -3V-15H-12V-6H-7V-10',0,0,wide?.65:mobile?.76:1.06,'#194c3f',null,3)}
    ctx.restore();
    txt('Casas de Jade',wide?42:mobile?51:79,ly+1,wide?18:mobile?24:clamp(w*.028,26,37),ink,'left','bold',wide?121:mobile?w-111:9999);
    icon('menu',w-27,ly,.94,jade,null,2);button(w-51,0,51,mobile?44:top,'menu','Menu da campanha');
    const rw=mobile?w:Math.min(w-(wide?224:354),635),rx=mobile?0:w-rw-51,ry=mobile?61:ly;
    [['coin',s.gold,'Ouro'],['grain',s.food,'Comida'],['helm',s.soldiers,'Soldados'],['crystal',s.qi,'Qi']].forEach(([sym,val,n],i)=>{
      const block=rw/4,x=rx+block*(i+.5),k=touch?.78:1.06,b=x-block*.31;
      if(i)line(x-block/2,ry-10,x-block/2,ry+10,'#af8a50b3');
      if(i===0){circle(b,ry,14*k,'#e3aa43','#81521a',1.3);circle(b,ry,11*k,null,'#ffed8a',1.5)}
      icon(sym,b,ry,k,['#81521a','#a56a15','#494439','#167062'][i],['#ffe895','#e7ab3e','#938774','#5bd7ba'][i],1.45);
      txt(num(val),x+12*k,ry+1,touch?(tiny?14:16):21,ink,'center','bold',block*.58);
      button(x-block/2,mobile?42:ry-22,block,mobile?38:44,'balances',n+' — '+val);
    });
    rect(0,top,w,navH,'#fff7e7d7');line(0,bar,w,bar,'#c0a274');
    const nw=Math.min(w,735)/4;
    ['Linhagem','Mundo','Domínios','Mercado'].forEach((t,i)=>{
      const x=w/2+(i-1.5)*nw;
      txt(t,x,top+navH/2,touch?(tiny?14:17):21,i===u.tab?jade:ink,'center',i===u.tab?'bold':'normal',nw-6);
      if(i===u.tab){line(x-nw*.39,bar-2,x+nw*.39,bar-2,gold,2.4);gem(x,bar-2,4)}
      button(x-nw/2,top,nw,navH,'tab',t,i);
    });
    if(w>955)for(const sign of [-1,1]){
      ctx.save();ctx.translate(w/2+sign*385,top+navH/2);ctx.scale(sign,1);
      icon('M0 0H65M18 -4H-2Q-10 -4 -7 2Q-5 6 2 5H27Q34 7 25 10',0,0,1,'#a37b41',null,1);ctx.restore()
    }
    const p=Jade.find(s,u.person)||Jade.chief(s);
    if(s.gameOver){
      txt('Fim da linhagem',w/2,h*.41,29,ink,'center','bold');
      txt('Não restou um sucessor elegível.',w/2,h*.49,17,ink);
      box(w/2-110,h*.56,220,48,'Novo mundo','new',true);
    }else if(u.tab===0){
      const yy=bar+6, HH=sceneH-10, WW=mainRight;
      ctx.save();ctx.beginPath();ctx.rect(0,bar+1,WW,sceneH-1);ctx.clip();
      const nodes=[];let leaf=0,deep=0;
      function branch(q,d){
        const n={p:q,d};nodes.push(n);deep=Math.max(d,deep);
        n.kids=Jade.children(s,q.id).map(v=>branch(v,d+1));
        n.slot=n.kids.length?(n.kids[0].slot+n.kids.at(-1).slot)/2:leaf++;
        return n;
      }
      const root=branch(Jade.chief(s),0);
      const rowCount=deep+1,compact=touch&&HH<282, mini=compact&&HH<210;
      const rowH=Math.max(touch?(mini?52:compact?69:94):142,HH/Math.max(2,rowCount));
      const naturalW=Math.max(WW,leaf*(touch?78:130)), naturalH=rowH*rowCount;
      const halfGap=naturalW/leaf/2;
      const zoom=u.zoom;
      const maxX=Math.max(0,(naturalW*zoom-WW)/2+12),maxY=Math.max(0,(naturalH*zoom-HH)/2+8);
      u.dx=clamp(u.dx,-maxX,maxX);u.dy=clamp(u.dy,-maxY,maxY);
      const x0=WW/2+u.dx,y0=yy+HH/2+u.dy;
      const small=touch?12:13.5,big=touch?(compact?13:15):19;
      const labelH=mini?0:compact?23:touch?38:49;
      const baseR=Math.min(halfGap-8,(rowH-labelH-(compact?17:23))/2,touch?47:76,WW*.104);
      nodes.forEach(n=>{
        const {d}=n;
        const r=n.r=Math.max(mini?14:17,Math.min((rowH-labelH-18)/2,baseR*(d===0?1.19:d===1?.95:.85)));
        n.x=((n.slot+.5)*naturalW/leaf-naturalW/2);
        if(rowCount===3&&leaf===4&&root.kids.length===3&&d===1)n.x=(root.kids.indexOf(n)-1)*naturalW*.303;
        // A raiz fica no centro mesmo quando um dos ramos tem mais descendentes.
        if(n===root)n.x=0;
        n.y=-naturalH/2+(d+.5)*rowH-labelH/2;
        n.bottom=n.y+r+labelH+4;
      });
      ctx.translate(x0,y0);ctx.scale(zoom,zoom);
      nodes.forEach(n=>n.kids.forEach(k=>{
        const from=n.bottom,to=k.y-k.r-5,mid=(from+to)/2;
        const co=k.p.mode==='take'?red:k.p.mode==='guide'?jade:'#696032';
        ctx.beginPath();ctx.moveTo(n.x,from);
        ctx.bezierCurveTo(n.x,mid+5,n.x,mid,k.x*.5+n.x*.5,mid);
        ctx.bezierCurveTo(k.x,mid,k.x,mid-4,k.x,to);
        ctx.lineWidth=mobile?1.35:1.75;ctx.strokeStyle=co;ctx.stroke();
        const gx=(n.x+k.x)/2;
        gem(gx,mid,2.7,co);
        if(k.p.mode!=='free'){
          const t=(Math.sin(u.phase*1.7)+1)/2;
          circle(gx+(k.x-n.x)*.25*t,mid,3.3,k.p.mode==='take'?'#ed7d41':'#159f88',ivory,1);
        }
      }));
      for(const n of nodes){
        const q=n.p,{x,y,r}=n;
        portrait(q,x,y,r,p.id===q.id);
        const nameY=y+r+(touch?18:23),max=halfGap*2-5;
        if(!mini)txt(q.name,x,nameY,big+(n===root?2:0),ink,'center','bold',max,true);
        if(!compact)txt(Jade.levels[q.level],x,nameY+(touch?14:18),small,jade,'center','bold',max,true);
        const X=x0+x*zoom,Y=y0+y*zoom,bw=Math.min(Math.max(44,(r*2+24)*zoom),halfGap*2*zoom);
        const l=Math.max(0,X-bw/2),t=Math.max(bar,Y-Math.max(22,(r+6)*zoom));
        const right=Math.min(WW,X+bw/2),bottom=Math.min(yEnd,Math.max(Y+22,y0+n.bottom*zoom));
        if(right>l&&bottom>t)button(l,t,right-l,bottom-t,'select',q.name+', '+Jade.levels[q.level],q.id);
      }
      ctx.restore();
      const controlY=bar+24;
      const controls=[['−','Diminuir','out'],['center','Recentrar','center'],['+','Ampliar','in']];
      controls.forEach(([sym,label,action],i)=>{
        const x=touch?[WW-70,25,WW-25][i]:24+i*35;
        circle(x,controlY,touch?17:15,'#fff6e0ed','#99834d',1);
        if(sym==='center')icon(sym,x,controlY,.74,jade);else txt(sym,x,controlY,21,jade);
        const half=touch?22:17;
        button(x-half,controlY-half,half*2,half*2,action,label)
      });
      if(wide){
        const bx=mainRight+7,bw=w-bx-7,by=bar+6,bh=foot-by-6,cx=bx+bw/2;
        rect(bx,by,bw,bh,'#fff7e8ed');frame(bx,by,bw,bh);
        const room=Math.max(26,bh-101);
        txt(p.name,cx,by+room*.32,clamp(room*.3,16,23),jade,'center','bold',bw-18);
        if(room>51)txt(Jade.levels[p.level]+' · '+p.progress+'%',cx,by+room*.7,14,ink,'center','bold',bw-18);
        if(room>100)txt(p.age+' anos  ·  '+(p.id===s.chief?'Chefia':'Lealdade '+p.loyalty+'%'),cx,by+room*.9,13,olive,'center','sans',bw-18);
        const bhit=Math.min(44,Math.max(32,(bh-37)/2));
        box(bx+10,by+bh-14-bhit*2,bw-20,bhit,'Cultivar','train',true,'lotus');
        box(bx+10,by+bh-9-bhit,bw-20,bhit,'Ver membro','person');
      }else if(mobile){
        const card=foot-yEnd,edge=Math.round(w*.54);
        rect(0,yEnd,w,card,'#fff6e4ee');line(0,yEnd,w,yEnd,gold);
        txt(p.name,15,yEnd+24,21,jade,'left','bold',edge-20);
        txt(Jade.levels[p.level]+'  ·  '+p.progress+'%',15,yEnd+49,14,ink,'left','bold',edge-19);
        txt(p.age+' anos  ·  '+(p.id===s.chief?'Chefia':'Lealdade '+p.loyalty+'%'),15,yEnd+76,13,olive,'left','sans',edge-18);
        button(0,yEnd,edge,card,'person','Ver '+p.name);
        box(edge,yEnd+card/2-46,w-edge-10,44,'Cultivar','train',true,'lotus');
        box(edge,yEnd+card/2+2,w-edge-10,44,'Ver membro','person',false);
      }else{
        const x=mainRight+6,y=bar+16,bw=w-x-20,bh=foot-y-14,cx=x+bw/2,inner=bw-42;
        const k=clamp(bh/660,.50,1.15);
        rect(x,y,bw,bh,'#fff6e4ef');frame(x,y,bw,bh);
        const role=p.id===s.chief?'Chefia':p.id===s.heir?'Herdeiro':Jade.children(s,p.id).length?'Mestre':'Discípulo';
        txt(p.name,cx,y+41*k,30*k,ink,'center','bold',inner);
        rect(x+26,y+66*k,inner-10,26*k,jade);stroke(x+26,y+66*k,inner-10,26*k,gold);
        txt(s.name,cx,y+79*k,16*k,ivory,'center','bold',inner-22);
        txt(role+'  ·  '+Jade.elements[p.element],cx,y+120*k,17*k,ink,'center','italic',inner);
        const explanation=p.id===s.chief?'Conduz a '+s.generation+'ª geração da Casa.':p.mode==='guide'?'Recebe 8 de Qi por estação.':p.mode==='take'?'Cede 10 de Qi por estação.':'Segue seu próprio caminho.';
        txt(explanation,cx,y+145*k,15.5*k,olive,'center','italic',inner);
        divider(x+18,y+166*k,bw-36);
        const lines=[['Estágio',Jade.levels[p.level]],['Idade',p.age+' / '+(Jade.lives[p.level]===Infinity?'∞':Jade.lives[p.level])+' anos'],['Gestão',p.skill+' / 100'],['Discípulos',String(Jade.children(s,p.id).length)]];
        lines.forEach(([a,b],i)=>{
          const sy=y+(192+31*i)*k;
          gem(x+25,sy,3,darkGold);txt(a,x+36,sy,Math.max(13,15*k),ink,'left','bold',inner*.4);
          txt(b,x+bw-22,sy,Math.max(13,15*k),jade,'right','normal',inner*.59);
          if(i<3)line(x+21,sy+15*k,x+bw-21,sy+15*k,'#b1a17676',.7);
        });
        divider(x+18,y+310*k,bw-36);
        [['Cultivo',p.progress],['Talento',p.talent],['Lealdade',p.loyalty]].forEach(([n,v],i)=>{
          const gy=y+(334+i*46)*k;
          txt(n,x+22,gy,Math.max(13,15.4*k),ink,'left','bold');
          txt(v+'%',x+bw-22,gy,Math.max(13,15.4*k),jade,'right','normal');
          rect(x+21,gy+12*k,inner,9*k,'#dfd3b2');
          rect(x+21,gy+12*k,inner*v/100,9*k,grad(x+21,gy,x+bw,gy,[jade,teal,'#65c4a6']));
          stroke(x+21,gy+12*k,inner,9*k,'#a48346',.6);
        });
        const by=y+478*k;
        box(x+20,by,bw-40,49*k,'Cultivar','train',true,'lotus');
        box(x+20,by+61*k,bw-40,43*k,'Gerir membro','person',false,'scroll');
        txt('40 Qi por treino  ·  +20 de cultivo',cx,by+130*k,Math.max(12,13*k),olive,'center','sans',inner);
        divider(x+28,Math.min(y+bh-16,by+157*k),bw-56);
      }
    }
    rect(0,foot,w,h-foot,'#fff6e6f2');line(0,foot,w,foot,gold,1);line(0,foot+3,w,foot+3,'#c8a66b87');
    const cy=foot+(wide?26:mobile?27:32),start=touch?12:25;
    txt(Jade.seasons[s.turn%4],start,cy-8,touch?15:18,jade,'left','bold',tiny?77:touch?89:125);
    txt('Ano '+(Math.floor(s.turn/4)+1),start,cy+11,mobile?13:15,ink,'left');
    if(s.life&&!s.gameOver){
      const bx=touch?111:140,bw=Math.min(210,w-bx-10);
      box(bx,cy-21,bw,42,'Voltar ao dia','journey',true);
      if(w-bx-bw>200)txt('Dia '+s.life.day+' · '+Life.time(s)+' · Tempo pausado',bx+bw+20,cy,15,ink,'left','italic',w-bx-bw-34);
      else if(mobile&&!short)txt('Dia '+s.life.day+' · '+Life.time(s)+' · Tempo pausado',w/2,foot+66,14,ink);
      ctx.restore();return {hits,bar,foot,mainRight,yEnd};
    }
    const playX=touch?(tiny?115:mobile?Math.max(125,w/2-66):131):170;
    circle(playX,cy,18,jade,gold,1.6);circle(playX,cy,15,null,'#d5be78');
    icon(u.running?'pause':'play',playX,cy,.78,ivory,ivory);
    button(playX-22,cy-22,44,44,'play',u.running?'Pausar':'Iniciar tempo');
    const speedW=mobile?clamp((w-playX-76)/3,35,46):44;
    [1,2,4].forEach((a,i)=>{
      const left=playX+27+i*speedW;
      if(u.speed===a)rect(left,cy-15,speedW,30,'#eddcb3');
      stroke(left,cy-15,speedW,30,u.speed===a?gold:'#c0ab80');
      txt(a+'×',left+speedW/2,cy+1,15,ink,'center',u.speed===a?'bold':'normal');
      button(left,cy-22,speedW,44,'speed','Velocidade '+a+' vezes',a)
    });
    const next=playX+27+speedW*3+25;
    icon('next',next,cy,.78,jade,null,2.25);button(next-22,cy-22,44,44,'step','Avançar uma estação');
    if(short){
      button(0,foot,playX-25,h-foot,'log','Ver crônica');
    }else{
    const logX=mobile?15:next+36,logY=mobile?foot+66:cy;
    if(!mobile)line(logX-14,cy-15,logX-14,cy+15,gold);
    icon('scroll',logX+10,logY,.75,darkGold);
    const ellipsis=(t,max)=>{
      ctx.font='italic '+(mobile?13:15)+'px Georgia, serif';
      if(ctx.measureText(t).width<=max)return t;
      while(t.length&&ctx.measureText(t+'…').width>max)t=t.slice(0,-1);
      return t+'…';
    };
    txt(ellipsis(s.logs[0]?.text||'',w-logX-42),logX+29,logY,mobile?13:15,ink,'left','italic',w-logX-40);
    button(logX,logY-18,w-logX,36,'log','Ver crônica');
    }
    ctx.restore();
    return {hits,bar,foot,mainRight,yEnd};
  }
  globalThis.paint=paint;
})();
