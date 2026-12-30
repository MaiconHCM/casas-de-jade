// Regras da campanha. O gerador do mapa não consome o estado aleatório da partida.
(() => {
  'use strict';
  const levels=['Refino de Qi','Fundação','Núcleo dourado','Alma nascente','Imortal'];
  const seasons=['Primavera','Verão','Outono','Inverno'];
  const lives=[65,100,160,260,Infinity];
  const names=['Shen','Lin','Han','Wu','Su','Luo','Chen','Liu','Bai','Song','Li','Sun','Zhao','Ning','Fu','Wen'];
  const given=['Xian','Yue','Ming','Yan','Qing','Hua','Lei','Mei','Lan','Tao','Yu','Jin','Zhi','Feng','An','Yun','Min','Lian'];
  const cities=['Ponte de Jade','Porto da Lua','Vale de Âmbar','Lago das Garças','Pico do Céu','Bosque de Sal','Cais do Sul','Rio de Prata','Pedra do Sol','Monte Branco','Costa do Chá','Ponte de Lótus','Baía das Pérolas','Lagoa Azul'];
  const houses=['da Névoa','das Sete Velas','da Brasa Rubra','do Corvo','da Orquídea','do Céu','do Bambu','da Raposa','do Tigre','do Pinheiro','do Gelo','da Pérola','do Salgueiro','da Lua','do Sol','da Chuva','da Garça','de Ônix','de Jade','da Lótus'];
  const emblems=['da Garça','do Grou','da Orquídea','do Pinheiro','da Raposa','do Rio','da Lâmina','do Tigre','da Lua','do Bambu','da Montanha','do Dragão','da Ponte','do Sino','da Fênix','do Salgueiro'];
  const epithets=['de Jade','de Ouro','da Aurora','da Névoa','de Prata','do Oeste','de Ônix','de Âmbar','Celeste','de Bronze','da Serra','do Norte'];
  const relics=['Espelho da Lua','Sino dos Ventos','Lâmina Celeste','Anel de Jade','Escama Solar','Leque de Gelo','Pérola do Rio','Pena de Fênix'];
  const elements=['Madeira','Fogo','Água','Terra','Metal'];
  const ok=msg=>({ok:true,msg}), error=msg=>({ok:false,msg});
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  function rng(s){
    s.rng=(Math.imul(s.rng,1664525)+1013904223)>>>0;
    return s.rng/4294967296;
  }
  const rand=(s,a,b)=>a+Math.floor(rng(s)*(b-a+1));
  const pick=(s,a)=>a[rand(s,0,a.length-1)];
  function shuffled(s,a){
    const list=a.slice();
    for(let i=list.length-1;i>0;i--){
      const j=rand(s,0,i);[list[i],list[j]]=[list[j],list[i]];
    }
    return list;
  }
  function log(s,text){
    s.logs.unshift({turn:s.turn,text});
    s.logs.length=Math.min(100,s.logs.length);
  }
  const date=t=>seasons[t%4]+' · Ano '+(1+Math.floor(t/4));
  const find=(s,id)=>s.people.find(p=>p.id===id);
  const chief=s=>find(s,s.chief);
  const children=(s,id)=>s.people.filter(p=>p.parent===id);
  function person(s,parent,face,level){
    const id=s.nextId++;
    let name;
    do {name=pick(s,names)+' '+pick(s,given)} while(s.people.some(p=>p.name===name));
    const p={id,parent,face,level,name,guard:0,element:rand(s,0,4),age:rand(s,18,32)+level*12,
      loyalty:rand(s,49,94),skill:rand(s,35,97),talent:rand(s,40,98),progress:rand(s,12,74),mode:'free'};
    s.people.push(p);return p;
  }
  function start(seed='Jade-108',houseName=''){
    return createWorld(seed,houseName,false);
  }
  function household(seed='Jade-108',houseName=''){
    return createWorld(seed,houseName,true);
  }
  function createWorld(seed,houseName,rpg){
    const s={version:1,seed:String(seed).trim().slice(0,32)||'Jade-108',rng:17011,turn:0,
      people:[],nextId:0,chief:0,heir:null,home:0,qi:180,logs:[],claims:[],generation:1,
      lastCampaign:-1,gameOver:false,won:false,retired:[]};
    for(const t of s.seed)s.rng=(Math.imul(s.rng^t.codePointAt(0),16777619))>>>0;
    // As três histórias de demonstração mantêm a composição e os sorteios
    // originais. A campanha clássica também conserva suas regras de início.
    const generated=rpg&&!['Jade-108','Rio-31','Lago-0'].includes(s.seed);
    const choices=shuffled(s,houses);
    const input=houseName.trim().replace(/^casa\s+/i,'').slice(0,22).trim();
    const emblem=generated?pick(s,emblems)+' '+pick(s,epithets):null;
    s.name='Casa '+(input||emblem||(s.seed==='Jade-108'?'de Jade':choices.pop()));
    const rivals=choices.filter(x=>('Casa '+x).toLowerCase()!==s.name.toLowerCase());
    const cityBag=shuffled(s,cities), relicBag=shuffled(s,relics);
    // A distância mínima deixa espaço para as legendas e evita centros sobrepostos.
    const spots=[];
    for(let i=0;i<300 && spots.length<5;i++){
      const x=rand(s,112,688),y=rand(s,85,455);
      if(spots.every(v=>Math.hypot(x-v.x,y-v.y)>=210))spots.push({x,y});
    }
    const positions=spots.length===5?spots:shuffled(s,[
      {x:144,y:105},{x:649,y:111},{x:398,y:274},{x:150,y:423},{x:641,y:421}]);
    const leaders=shuffled(s,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]);
    s.cities=positions.map((pos,i)=>({...pos,name:cityBag.pop(),relic:relicBag.pop(),houses:[0,1].map(()=>({
      name:'Casa '+rivals.pop(),face:leaders.pop(),leader:pick(s,names)+' '+pick(s,given)
    }))}));
    const faces=shuffled(s,[1,2,3,4,5,6,7,9,10,11,12,13,14]);
    if(generated)foundHouse(s,faces);
    else classicHouse(s,faces);
    if(rpg)s.mentor??=2;
    Eco.init(s,()=>rng(s));
    log(s,'A '+s.name+' ergueu seu estandarte em '+s.cities[s.home].name+'.');
    return s;
  }
  function classicHouse(s,faces){
    const initial=s.seed==='Jade-108'?[0,1,2,5,7,6,10,9]:[pick(s,[0,8,15]),...faces.slice(0,7)];
    [null,0,0,0,1,1,2,3].forEach((parent,i)=>{
      const p=person(s,parent,initial[i],i===0?2:i<4?1:0);
      if(!i)Object.assign(p,{age:148,progress:62,loyalty:100,skill:82,element:0});
      if(i===1)Object.assign(p,{loyalty:88,element:1});
      if(i===4)p.mode='guide';
      if(s.seed==='Jade-108')p.name=['Shen Yun','Lin Yue','Bai Feng','Han Zhi','Wu Lei','Su Lan','Luo Mei','Chen An'][i];
    });
  }
  function foundHouse(s,faces){
    const count=rand(s,6,10),elders=shuffled(s,[0,8,15]);
    // Mesmo com a perda dos anciãos restam mestres com vagas para os órfãos e Yun.
    const masters=Math.ceil((count-1)/3);
    const senior=rng(s)<.35;
    const leader=person(s,null,elders.pop(),2);
    Object.assign(leader,{age:rand(s,105,158),loyalty:100,skill:rand(s,68,94)});
    const tutors=[leader];
    if(senior){
      const elder=person(s,leader.id,elders.pop(),1);
      elder.age=rand(s,84,97);
      tutors.push(elder);
    }
    for(let i=0;i<masters;i++){
      const candidates=tutors.filter(p=>children(s,p.id).length<3&&depth(s,p)<2);
      const tutor=pick(s,candidates);
      const p=person(s,tutor.id,faces.pop(),1);
      p.age=rand(s,tutor.parent===null?46:36,Math.min(tutor.age-6,75));
      p.loyalty=rand(s,65,94);
      tutors.push(p);
    }
    // Os mais novos podem aprender com qualquer mestre. O limite de três
    // discípulos também conta Yun, desenhado à parte durante a infância.
    s.mentor=pick(s,tutors.filter(p=>p.id!==s.chief&&children(s,p.id).length<3)).id;
    while(s.people.length<count){
      const tutor=pick(s,tutors.filter(p=>children(s,p.id).length<(p.id===s.mentor?2:3)));
      person(s,tutor.id,faces.pop(),0);
    }
    pick(s,s.people.filter(p=>p.level===0)).mode='guide';
  }
  function maxLevel(p){return p.level===levels.length-1}
  function depth(s,p){let d=0;while(p.parent!==null){p=find(s,p.parent);d++}return d}
  // O risco só existe nos seis últimos aniversários antes do limite.
  // A sequência é própria para não alterar colheitas e preços do mercado.
  function dies(s,p,birthday){
    const remaining=lives[p.level]-p.age;
    if(remaining<=0)return true;
    if(!birthday||remaining>6)return false;
    s.aging??={rng:(s.rng^0x375e64f3)>>>0};
    return rng(s.aging)<.05*(7-remaining);
  }
  const eligible=p=>p.level>=1&&p.loyalty>=50&&p.age<lives[p.level];
  // Salvamentos anteriores podem vir sem mestres jovens. A cidade só envia
  // um regente se a criança ficar sem sucessor ou sem espaço para os alunos.
  function regent(s){
    const face=Array.from({length:16},(_,i)=>i).find(f=>!s.people.some(p=>p.face===f));
    const p=person(s,s.chief,face,1);
    p.loyalty=80;
    log(s,p.name+' veio de '+s.cities[s.home].name+' para amparar Yun.');
  }
  function ageHouse(s){
    const losses=[];
    if(s.gameOver)return losses;
    for(const p of s.people)p.age++;
    // Os mestres recebem uma eventual herança só após envelhecerem.
    const ordered=s.people.slice().sort((a,b)=>(a.id===s.chief)-(b.id===s.chief));
    for(const p of ordered){
      if(!dies(s,p,true))continue;
      if(p.id===s.chief&&!s.people.some(q=>q!==p&&eligible(q)))regent(s);
      depart(s,p,'morreu aos '+p.age+' anos');
      losses.push(s.retired[0]);
    }
    if(losses.length){
      if(!s.people.some(p=>p.id!==s.chief&&eligible(p)))regent(s);
      while(s.people.filter(p=>p.level>=1).length*3<s.people.length)regent(s);
      redistribute(s);
      // Yun ainda não pode delegar. A nova chefia cuida dos bens da sede,
      // dividindo a gestão com quem possui maior experiência disponível.
      const managers=s.people.slice().sort((a,b)=>b.skill-a.skill);
      for(const land of s.lands){
        if(land.manager!==null)continue;
        const manager=[chief(s),...managers].find(m=>s.lands.filter(l=>l.manager===m.id).length<2);
        if(manager)land.manager=manager.id;
      }
    }
    const hasRoom=p=>p.level>=1&&children(s,p.id).length<3;
    const mentor=find(s,s.mentor??2);
    s.mentor=(mentor&&hasRoom(mentor)?mentor:s.people.find(hasRoom))?.id??s.chief;
    return losses;
  }
  // Às vezes o novo chefe já tinha três aprendizes e acolheu outro ramo
  // inteiro. Redistribua os excedentes agora que a árvore voltou a ser única.
  function redistribute(s){
    const head=chief(s);
    if(!head)return;
    while(children(s,head.id).length>3){
      const tutor=s.people.find(p=>p.level>=1&&children(s,p.id).length<3);
      if(!tutor)break;
      let branch=tutor;
      while(branch.parent!==head.id)branch=find(s,branch.parent);
      const others=children(s,head.id).filter(p=>p!==branch);
      const student=others.find(p=>p.level===0)||others[0];
      student.parent=tutor.id;
    }
  }
  function addDisciple(s,id){
    const p=find(s,id);
    if(!p||p.level<1)return error('Alcance a Fundação para aceitar discípulos.');
    if(children(s,id).length>=3)return error('Este mestre já tem três discípulos diretos.');
    if(s.people.length>=16)return error('Sua Casa atingiu o limite de 16 membros desta versão.');
    if(s.gold<180)return error('Faltam moedas. A admissão custa 180 de ouro.');
    const faces=Array.from({length:16},(_,i)=>i).filter(f=>!s.people.some(v=>v.face===f));
    const child=person(s,id,pick(s,faces),0);
    child.age=rand(s,18,24);child.progress=0;child.mode='guide';
    s.gold-=180;
    return ok(child.name+' entrou para a Casa sob orientação de '+p.name+'.');
  }
  const passive=s=>12+s.claims.length*8+Eco.plan(s).qi;
  function flow(s){
    return passive(s)+s.people.reduce((q,p)=>q+(p.id===s.chief?0:
      p.mode==='guide'?-8:p.mode==='take'?10:p.level>=1?3:0),0)
  }
  function grow(s,p,amt){
    if(maxLevel(p))return;
    p.progress+=amt;
    if(p.progress>=100){
      p.level++;p.progress=maxLevel(p)?100:p.progress-100;
      if(p.mode==='guide')p.mode='free';
      log(s,p.name+' alcançou '+levels[p.level]+'.');
    }
  }
  function act(s,id,action){
    const p=find(s,id);
    if(!p||s.gameOver)return error('Personagem indisponível.');
    if(action==='join')return addDisciple(s,id);
    if(action==='train'){
      if(maxLevel(p))return error('O cultivo está completo.');
      if(s.qi<40)return error('São necessários 40 de Qi. Avance uma estação.');
      s.qi-=40; grow(s,p,20);
      return ok(p.name+' cultivou com 40 de Qi.');
    }
    if(id===s.chief)return error('Selecione outro membro da Casa.');
    if(action==='heir'){
      if(p.level<1||p.loyalty<50)return error('A sucessão exige Fundação e 50 de lealdade.');
      s.heir=id;return ok('A sucessão da Casa caberá a '+p.name+'.');
    }
    if(action==='gift'){
      if(s.gold<80||p.loyalty>=100)return error('A oferta exige 80 de ouro e lealdade abaixo de 100.');
      s.gold-=80;p.loyalty=clamp(p.loyalty+18,0,100);
      return ok(p.name+' recebeu um presente da Casa.');
    }
    if(['guide','free','take'].includes(action)){
      if(action==='guide'&&maxLevel(p))return error('Este membro já é imortal.');
      p.mode=action;
      return ok(p.name+({guide:' receberá 8 de Qi por estação.',free:' seguirá o próprio caminho.',take:' entregará 10 de Qi por estação.'})[action]);
    }
    return error('Ação desconhecida.');
  }
  // Ao morrer ou sair, um membro deixa vagas reais e os discípulos são acolhidos.
  function depart(s,p,why,deserted=false){
    const isHead=p.id===s.chief;
    // A guarda de quem morre volta à chefia. Desertores levam a própria guarda.
    if(p.guard && !isHead){
      if(deserted){
        log(s,'A guarda de '+p.name+' deixou a Casa com '+p.guard+' soldados.');
        Eco.release(s,p,p.guard);
      }else chief(s).guard+=p.guard;
    }
    s.retired.unshift({id:p.id,name:p.name,age:p.age,face:p.face,why,turn:s.turn});
    s.retired.length=Math.min(s.retired.length,80);
    s.people=s.people.filter(v=>v.id!==p.id);
    if(s.heir===p.id)s.heir=null;
    s.lands.forEach(l=>{if(l.manager===p.id)l.manager=null;});
    log(s,p.name+' '+why+'.');
    if(isHead){
      const candidates=s.people.filter(eligible)
        .sort((a,b)=>b.level-a.level||b.loyalty-a.loyalty);
      const heir=candidates.find(a=>a.id===s.heir)||candidates[0];
      if(!heir){
        s.gameOver=true;log(s,'A Casa ficou sem sucessor leal com Fundação.');return;
      }
      s.chief=heir.id;s.heir=null;s.generation++;
      heir.parent=null;heir.mode='free';heir.loyalty=100;heir.guard+=p.guard;
      log(s,heir.name+' assumiu a chefia da Casa.');
    }
    // Reencaixa ramos sem exceder três discípulos diretos por mestre.
    for(const v of children(s,p.id)){
      const candidates=[find(s,p.parent),chief(s),...s.people].filter(a=>a&&a!==v);
      const tutor=candidates.find(a=>{
        if(a.level<1||children(s,a.id).length>=3)return false;
        let t=a;
        while(t&&t!==v&&t.parent!==null)t=find(s,t.parent);
        return t&&t!==v&&t.id===s.chief;
      });
      v.parent=tutor?tutor.id:s.chief;
    }
  }
  const influence=(s,i)=>Math.round(Eco.strength(s)+(s.legacy?.influence||0)+
    s.lands.filter(l=>l.city===i&&l.manager!==null).length*22+
    s.people.reduce((a,p)=>a+7*p.level,0)+12*s.claims.length);
  const opposition=(s,i)=>Math.max(...s.cities[i].houses.map(h=>h.power));
  const cost=(s,i)=>i===s.home?300:500;
  function campaign(s,i){
    const c=s.cities[i];
    if(!c||s.claims.includes(i))return error('Esta cidade já reconhece a Casa.');
    if(s.lastCampaign===s.turn)return error('Aguarde a próxima estação para outra disputa.');
    if(!s.lands.some(l=>l.city===i&&l.manager!==null))return error('Construa e administre uma propriedade nesta cidade.');
    if(influence(s,i)<opposition(s,i))return error('Supere a influência da Casa rival com tropas, cultivo e propriedades.');
    if(s.gold<cost(s,i))return error('O conselho exige '+cost(s,i)+' de ouro.');
    s.gold-=cost(s,i);s.lastCampaign=s.turn;s.claims.push(i);
    return ok(c.name+' jurou apoio à Casa. Relíquia recebida — '+c.relic+' (+8 Qi por estação).');
  }
  function turn(s){
    if(s.gameOver)return;
    const before=s.logs[0];
    s.turn++;
    s.qi+=passive(s);
    const events=Eco.tick(s,()=>rng(s));
    events.forEach(e=>log(s,e));
    for(const p of s.people){
      if(s.turn%4===0)p.age++;
      const leader=p.id===s.chief;
      if(!leader&&p.mode==='take'){
        s.qi+=10;p.loyalty=Math.max(0,p.loyalty-9);continue;
      }
      let progress=leader ? 0 : Math.floor(p.talent/32)+1;
      if(!leader&&p.mode==='guide'){
        if(s.qi>=8){s.qi-=8;p.loyalty=Math.min(100,p.loyalty+2);progress+=7}
        else log(s,'Faltou Qi para orientar '+p.name+'.');
      }else if(!leader&&p.level>=1)s.qi+=3;
      grow(s,p,progress);
    }
    // Resolva primeiro as baixas entre os membros para que o sucessor seja elegível.
    const ordered=s.people.slice().sort((a,b)=>(a.id===s.chief)-(b.id===s.chief));
    for(const p of ordered){
      if(dies(s,p,!!s.life&&s.turn%4===0))depart(s,p,'morreu aos '+p.age+' anos');
      else if(p.loyalty<20)depart(s,p,'abandonou a Casa por falta de lealdade',true);
      if(s.gameOver)break;
    }
    checkWin(s);
    if(before===s.logs[0])log(s,'A estação transcorreu em paz. Os discípulos avançaram no cultivo.');
  }
  function checkWin(s){
    if(!s.gameOver&&!s.won&&s.claims.length>=3&&s.people.some(p=>p.level>=3)){
      s.won=true;log(s,'Três cidades e uma Alma nascente. A Casa venceu a campanha!');
    }
  }
  globalThis.Jade={start,household,ageHouse,turn,act,date,log,find,chief,children,depth,flow,passive,levels,seasons,lives,
    influence,opposition,cost,campaign,elements,checkWin};
})();
