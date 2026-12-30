// Opinião entre pessoas e lealdade à Casa são distintas. Amizades e
// rivalidades mudam as duas, mas só a lealdade pesa na gestão e na guarda.
(() => {
  'use strict';
  const traits = [
    // traço, especialidade, assunto, resposta, conselho
    ['Serenidade','lead','Falar dos antigos mestres','“O melhor deles sabia o nome de cada aprendiz.”','“Peça a opinião de quem ficou em silêncio.”'],
    ['Franqueza','duel','Falar de derrotas','“Na minha estreia, perdi a luta e uma sandália.”','“Olhe para os ombros. A ponta da espada pode mentir.”'],
    ['Paciência','fish','Falar do rio','“Já esperei uma manhã inteira por uma carpa azul.”','“Procure a sombra das raízes. É onde os peixes se escondem.”'],
    ['Generosidade','cook','Trocar receitas','“O segredo do caldo da avó era dividir a panela.”','“Toste o gengibre antes de juntar a água.”'],
    ['Disciplina','command','Falar da guarda','“A sentinela mais jovem ouviu o sino antes de todos.”','“Conte as rações antes de escolher o caminho.”'],
    ['Ambição','trade','Falar de fortunas','“Comecei com uma moeda e uma cesta de ameixas.”','“Veja o que falta na feira antes de abrir a banca.”'],
    ['Curiosidade','qi','Falar de espíritos','“O sino do templo tocou sozinho. Você ouviu?”','“Siga o som do sino até não restar nem o eco.”'],
    ['Inventividade','build','Falar de invenções','“A primeira roda que fiz era quase quadrada.”','“Encaixe as vigas antes de erguer o telhado.”']
  ];
  // Os assuntos avançam com as conversas, mesmo com vários dias de intervalo.
  const topics = [
    [['Falar de aprendizes','“Um deles me ensinou a pedir desculpas.”'],['Lembrar a primeira aula','“Falei a manhã inteira. Ninguém voltou no dia seguinte.”']],
    [['Falar de vitórias','“Ganhei meu primeiro duelo sem tirar a espada da bainha.”'],['Comparar cicatrizes','“Esta aqui foi um gato. Não conte aos guardas.”']],
    [['Mostrar uma isca','“A truta do lago ignora tudo, menos pão de milho.”'],['Procurar a carpa azul','“Olhe ali, perto da ponte! Ah... era um sapato.”']],
    [['Planejar um banquete','“Se cada pessoa trouxer um ingrediente, teremos uma bela surpresa.”'],['Provar o caldo','“É a primeira vez que acerto o ponto sem a avó.”']],
    [['Discutir uma emboscada','“Eu esconderia os arqueiros depois da curva.”'],['Ouvir histórias da ronda','“O pior susto da noite foi um ganso.”']],
    [['Falar de barganhas','“Eu aceitaria duas peças de seda e um pedido de desculpas.”'],['Imaginar uma viagem','“Um dia quero vender chá do outro lado do mar.”']],
    [['Comparar sonhos','“Também sonhei com o templo vazio. Quem tocou o sino?”'],['Ouvir o vento','“Acho que o mistério se resolveu. Uma andorinha fez ninho no sino.”']],
    [['Esboçar uma ponte','“Troque as vigas por arcos e ela aguenta uma carroça.”'],['Examinar uma roda','“Experimente girar. Nem um rangido!”']]
  ];
  function subject(p,r) {
    const i=p.face%traits.length, index=(r.talks||0)%3;
    return index ? topics[i][index-1] : traits[i].slice(2,4);
  }
  const stamp = l => l.age*360+l.day;
  const purse = s => Life.adult(s) ? s : s.life.bag;
  const target = (s,id) => s.life && Number.isInteger(id) && !(Life.adult(s) && s.chief===id) && Jade.find(s,id);
  const relation = n => n>=30 ? 'Amizade' : n<=-25 ? 'Rivalidade' : n>=10 ? 'Simpatia' : n<0 ? 'Atrito' : 'Conhecidos';
  const support = n => n>=30 ? 6 : n<=-25 ? -6 : 0;
  const signed = n => n>0 ? '+'+n : String(n);
  const opinion = (s,id) => s.life.bonds?.[id]?.opinion ?? (id===s.chief ? 10 : 0);

  // Início inclusivo e fim exclusivo. Os turnos da guarda se alternam.
  function duty(s,p) {
    if(p.id===s.chief)return [1,3,'No conselho'];
    if(p.guard>0)return p.id%2 ? [0,1,'De guarda'] : [2,4,'De guarda'];
    if(s.lands.some(v=>v.manager===p.id))return [0,2,'Em serviço'];
    if(p.mode==='guide')return [0,1,'Em aula'];
    if(p.mode==='take')return [3,4,'Entregando Qi'];
    return p.id%2 ? [2,3,'Em treino'] : [1,2,'Em meditação'];
  }
  // Usada também para desenhar a árvore. Consultar é gratuito e não altera
  // os sorteios. Uma conversa pode ocupar o lugar da prática de um período.
  function availability(s,p,r,ignoreFast=false) {
    const l=s.life;
    if(s.gameOver)return 'A campanha terminou';
    if(l.event||l.result)return 'Conclua o encontro';
    if(l.effort&&l.period<4)return 'Ocupado neste período';
    if(l.fast&&!ignoreFast)return 'Encerre o avanço dos dias';
    const [start,end,job]=duty(s,p);
    const freeAt=['pela manhã','ao meio-dia','à tarde','ao pôr do sol'];
    const tomorrow='amanhã '+freeAt[start===0?end:0];
    if(l.period>=4)return 'Dormindo · Volta '+tomorrow;
    if(r.last===stamp(l))return 'Conversem de novo '+tomorrow;
    if(l.period>=start&&l.period<end)return job+' · Volta '+(end===4?tomorrow:freeAt[end]);
    return '';
  }

  function profile(s,id) {
    const p=target(s,id);
    if(!p)return null;
    const l=s.life,r=l.bonds?.[id]||{},n=opinion(s,id);
    const [trait,skill]=traits[p.face%traits.length];
    const [topic]=subject(p,r);
    const blocked=availability(s,p,r),actions=[];
    function add(key,label,hint,reason=''){
      actions.push({key,label,hint,reason:blocked||reason});
    }
    const lesson=n>=30?40:20;
    const wager=Math.min(90,30+10*Life.level(s,'duel')+(['Franqueza','Ambição'].includes(trait)?15:0));
    const wait=7-(stamp(l)-(r.helpDay??-7));
    add('talk',topic,n===100?'+1 inspiração':'+'+Math.min(6,100-n)+' de opinião');
    add('boast','Desafiar no pátio',wager+'% de +12 de opinião. Se perder, −14 e '+(Life.level(s,'duel')<5?'+1 XP em Duelos':'+1 inspiração'));
    if(n<0)add('mend','Pedir desculpas','+10 de opinião');
    add('advice','Pedir conselho',lesson+'% de +1 XP em '+Life.skills[skill][0]+' ou +1 inspiração',
      n<10?'Exige 10 de opinião':Life.level(s,skill)>=5?'Habilidade no máximo':'');
    add('gift','Dividir um lanche','−2 de comida · +10 de opinião',
      purse(s).food<2?'Exige 2 de comida':n===100?'Opinião no máximo':'');
    add('help','Pedir mantimentos','+4 de comida · −4 de opinião',
      n<30?'Exige amizade (+30)':wait>0?'Aguarde '+wait+(wait===1?' dia':' dias'):'');
    return {trait,opinion:n,bond:relation(n),available:!blocked,status:blocked||'Livre agora',
      memory:r.memory||'',actions,lesson,wager};
  }

  function adjust(s,id,delta,text) {
    const p=target(s,id);
    if(!p||!Number.isFinite(delta))return 0;
    const before=opinion(s,id),after=Math.max(-100,Math.min(100,before+Math.round(delta)));
    const bonds=s.life.bonds??={};
    const r=bonds[id]??={};
    r.opinion=after;
    if(text)r.memory=text;
    if(id!==s.chief && support(after)!==support(before)){
      const base=p.loyalty-(r.bonus??support(before));
      p.loyalty=Math.max(0,Math.min(100,base+support(after)));
      r.bonus=p.loyalty-base;
    }
    return after-before;
  }

  function interact(s,id,key) {
    const info=profile(s,id);
    const action=info?.actions.find(a=>a.key===key);
    if(!action||action.reason)return null;
    const p=Jade.find(s,id),l=s.life,b=purse(s),before=p.loyalty;
    const [,skill,,,advice]=traits[p.face%traits.length];
    const notes=[];
    let change=0,text;
    switch(key) {
      case 'talk':
        change=6;text=subject(p,l.bonds?.[id]||{})[1];
        break;
      case 'boast': {
        const win=Life.random(l)*100<info.wager;
        text=win?'“Você me desarmou! Amanhã quero uma revanche.”':'“Provocar é fácil. Aprenda a segurar a vara primeiro.”';
        change=win?12:-14;
        if(!win&&Life.gain(s,'duel',1))notes.push('+1 XP em Duelos');
        break;
      }
      case 'mend':
        text='“Que bom que você veio. Vamos começar de novo.”';change=10;
        break;
      case 'advice':
        text=advice;
        if(Life.random(l)*100<info.lesson && Life.gain(s,skill,1))notes.push('+1 XP em '+Life.skills[skill][0]);
        break;
      case 'gift':
        b.food-=2;notes.push('−2 de comida');
        text='“Você guardou um bolinho para mim?”';change=10;
        break;
      case 'help':
        b.food+=4;notes.push('+4 de comida');
        text='“Leve esta cesta. Na próxima é a sua vez de ajudar.”';change=-4;
        break;
    }
    const diff=adjust(s,id,change,text),r=l.bonds[id];
    r.last=stamp(l);
    if(key==='help')r.helpDay=r.last;
    if(key==='talk')r.talks=(r.talks||0)+1;
    if(diff<=0&&!notes.length){
      l.insight=(l.insight||0)+1;
      notes.push('+1 inspiração');
    }
    if(diff)notes.push(signed(diff)+' de opinião');
    if(info.bond!==relation(r.opinion))notes.push(relation(r.opinion));
    if(before!==p.loyalty)notes.push(signed(p.loyalty-before)+' de lealdade');
    return {title:p.name,text,note:notes.join(' · '),insight:notes.includes('+1 inspiração')};
  }
  function topic(s,id) {
    const p=target(s,id);
    return p ? [...subject(p,s.life.bonds?.[id]||{})] : null;
  }
  function freeNow(s,id){
    const p=target(s,id);
    return !!p&&!availability(s,p,s.life.bonds?.[id]||{},true);
  }
  function focus(s,id){
    return target(s,id) ? s.life.routines?.members[id]?.focus??null : null;
  }

  // A vida da Casa usa sua própria sequência de sorteios. Abrir um retrato,
  // contratar um discípulo ou mudar o foco não muda a sorte do jogador.
  const basic=['fish','cook','build','duel'];
  const specialty=p=>traits[p.face%traits.length][1];
  const roll=state=>Life.random(state);
  const pick=(state,options)=>options[Math.floor(roll(state)*options.length)];
  const rank=xp=>Life.thresholds.filter(min=>xp>=min).length-1;
  const duration=state=>12+Math.floor(roll(state)*15);
  const free=(s,p,period)=>{
    const [start,end]=duty(s,p);
    return period<start||period>=end;
  };

  // Distribui os quatro ofícios entre quem pode receber Yun de manhã.
  // As especialidades têm prioridade e pelo menos uma dupla pratica junta.
  function firstMorning(s,state,people){
    const available=people.filter(p=>free(s,p,0));
    for(const key of basic){
      if(!available.length)break;
      const p=available.find(p=>specialty(p)===key)
        ||available.find(p=>!basic.includes(specialty(p))&&p.id!==s.chief)
        ||available[0];
      state.members[p.id].focus=key;
      available.splice(available.indexOf(p),1);
    }
    if(available.length&&!available.some(p=>basic.includes(specialty(p)))){
      const partner=available.find(p=>p.id!==s.chief)||available[0];
      state.members[partner.id].focus='fish';
    }
  }
  function ensure(s){
    const l=s.life;
    if(!l)return s;
    const first=!l.routines;
    const state=l.routines??={rng:(s.rng^0x8173f1b5)>>>0,members:{},links:{},days:0,lastMeeting:null};
    const people=s.people.filter(p=>!Life.adult(s)||p.id!==s.chief);
    const live=new Set(people.map(p=>p.id));
    for(const id in state.members)if(!live.has(Number(id)))delete state.members[id];
    for(const key in state.links){
      const link=state.links[key];
      if(!live.has(link.a)||!live.has(link.b))delete state.links[key];
    }
    for(const p of people){
      if(state.members[p.id])continue;
      const focus=specialty(p),xp=Object.fromEntries(Object.keys(Life.skills).map(k=>[k,0]));
      xp[focus]=Life.thresholds[Math.min(3,1+p.level)];
      state.members[p.id]={focus,xp,memory:'',remaining:duration(state)};
    }
    if(first)firstMorning(s,state,people);
    return s;
  }

  // Cada dupla tem uma única opinião mútua, independente da opinião sobre Yun.
  function routine(s,id){
    const state=s.life?.routines,r=state?.members[id];
    if(!r||!target(s,id))return null;
    const peers=[];
    for(const key in state.links){
      const {a,b,opinion,memory}=state.links[key];
      if(a===id||b===id)peers.push({id:a===id?b:a,opinion,bond:relation(opinion),memory});
    }
    peers.sort((a,b)=>Math.abs(b.opinion)-Math.abs(a.opinion)||a.id-b.id);
    return {focus:r.focus,xp:{...r.xp},level:rank(r.xp[r.focus]),memory:r.memory,peers};
  }
  function learn(s,id,skill,amount=1){
    const r=s.life?.routines?.members[id];
    if(!r||!target(s,id)||!Object.hasOwn(Life.skills,skill)||!Number.isInteger(amount)||amount<=0)return 0;
    const add=Math.min(amount,Life.thresholds.at(-1)-r.xp[skill]);
    r.xp[skill]+=add;
    return add;
  }
  function remember(s,id,text){
    const r=s.life?.routines?.members[id];
    if(!r||!target(s,id)||!text)return false;
    r.memory=text;
    return true;
  }

  const scenes={
    fish:['pescaram na mesma canoa','trocaram iscas no rio','embaraçaram as linhas e discutiram'],
    cook:['fizeram bolinhos de arroz','prepararam uma sopa para a Casa','se desentenderam sobre o tempero'],
    build:['repararam a ponte','ergueram um abrigo de bambu','discutiram sobre a planta da ponte'],
    duel:['treinaram com espadas de madeira','trocaram golpes no pátio','contestaram o resultado de um duelo'],
    lead:['organizaram um mutirão','resolveram uma disputa na vila','brigaram pela liderança do grupo'],
    command:['conduziram a marcha da guarda','planejaram a ronda do vale','discordaram sobre a defesa do portão'],
    qi:['meditaram junto à cachoeira','treinaram a respiração no bosque','disputaram um lugar no santuário'],
    trade:['montaram uma banca de frutas','negociaram seda na feira','discutiram a divisão do lucro']
  };
  const opposites={Fogo:'Água',Água:'Fogo',Metal:'Madeira',Madeira:'Metal'};
  const pairKey=(p,q)=>Math.min(p.id,q.id)+'-'+Math.max(p.id,q.id);

  // A atividade da notícia é a do encontro. Um dos dois pode já ter trocado
  // de ofício quando o jogador abre o diálogo ou carrega a partida.
  const argumentsBySkill={
    fish:(a,b)=>({
      title:'Um peixe, dois anzóis',
      text:`As linhas se cruzaram. ${a} sentiu o primeiro puxão, mas foi ${b} quem trouxe a carpa até a margem. De quem é a pesca?`,
      first:`${a} ergue a carpa. ${b} recolhe a rede e vai embora sem esperar pelo jantar.`,
      second:`${b} leva a carpa. ${a} desenrola a linha e mostra a você o anzol torto de tanto puxar.`,
      truce:'Soltar a carpa',
      settle:'Você manda soltar a carpa. Os dois reclamam, mas saem correndo juntos quando ela salta outra vez.',
      offer:'Assar a carpa com seu arroz',
      peace:`Você traz arroz e mostra como dividir o filé. ${a} dá a primeira porção a ${b}.`,
      close:['O primeiro puxão conta.','A rede fez a diferença.','A carpa ganhou essa.','Tem lugar para todos à mesa.']
    }),
    cook:(a,b)=>({
      title:'O último punhado de sal',
      text:`${a} quer salgar o caldo agora. ${b} diz que a panela vai secar e o sal vai ficar. Os convidados já estão sentados.`,
      first:`${a} acerta o tempero da primeira tigela. Na última, ${b} precisa trazer um jarro de água.`,
      second:`${b} espera o caldo engrossar. ${a} serve a primeira mesa em silêncio, ouvindo os pedidos de sal.`,
      truce:'Pôr o sal na mesa',
      settle:'Você põe o sal na mesa. Os dois acham uma afronta, até uma criança pedir a receita do caldo.',
      offer:'Usar seus legumes em outra panela',
      peace:`Com seus legumes, você faz uma segunda porção. ${a} e ${b} provam as duas e resolvem misturar os caldos.`,
      close:['A primeira tigela ficou perfeita.','Valeu a pena esperar.','Cada um sabe do seu prato.','Juntos acertamos o ponto.']
    }),
    build:(a,b)=>({
      title:'A ponte e a figueira',
      text:`${a} risca no chão uma ponte reta que corta a figueira. ${b} desenha uma curva por fora das raízes. O carro de bois espera na outra margem.`,
      first:`${a} finca as estacas em linha reta. ${b} recolhe uma muda antes da primeira machadada.`,
      second:`${b} protege as raízes. ${a} passa a tarde medindo a curva para que a carroça consiga virar.`,
      truce:'Pedir uma planta em conjunto',
      settle:'Você adia a obra até os dois trazerem um só desenho. Saem resmungando e voltam com a mesma régua.',
      offer:'Dividir o almoço e refazer a planta',
      peace:`Você abre a marmita e usa os palitos para mostrar um arco sobre as raízes. ${a} e ${b} correm buscar madeira.`,
      close:['A travessia ficou mais curta.','A figueira continua em pé.','Duas mãos na mesma régua.','Até os palitos ajudaram.']
    }),
    duel:(a,b)=>({
      title:'Depois do gongo',
      text:`${a} exige o ponto da vitória. ${b} jura que o gongo soou antes do golpe. A turma inteira se volta para você.`,
      first:`${a} recebe a fita da vitória. ${b} bate de novo no gongo, só para você ouvir quanto tempo o som dura.`,
      second:`${b} guarda a espada, aliviando a pressão na mão. ${a} treina o mesmo golpe até escurecer.`,
      truce:'Anular o duelo',
      settle:'Você anula o duelo. A dupla protesta em coro e, pela primeira vez, concorda em alguma coisa.',
      offer:'Oferecer um lanche e rever o golpe',
      peace:`Depois do lanche, você repete a sequência devagar. ${a} e ${b} descobrem que o golpe e o gongo coincidiram. Empate.`,
      close:['O toque foi preciso.','O tempo também decide.','Pelo menos nisso concordaram.','A próxima luta desempata.']
    }),
    lead:(a,b)=>({
      title:'Quem guia o mutirão?',
      text:`${a} reuniu a turma para consertar o telhado. ${b} já trouxe as telhas e distribuiu as tarefas. Agora dão ordens opostas.`,
      first:`${a} organiza o grupo por fileiras. ${b} entrega a lista de tarefas e pega a escada mais distante.`,
      second:`${b} põe todos em ação. ${a} fica no portão explicando por que os planos mudaram.`,
      truce:'Deixar a turma votar',
      settle:'Você pede que a turma vote. Os dois perdem a chefia e acabam no telhado, passando telhas de mão em mão.',
      offer:'Reunir a equipe para um lanche',
      peace:`Entre dois bolinhos, você sugere que ${a} organize as pessoas e ${b} cuide do material. O telhado fica pronto antes da chuva.`,
      close:['Reunir gente já é liderar.','Um bom plano faz falta.','A turma teve a palavra.','Cada um tinha seu lugar.']
    }),
    command:(a,b)=>({
      title:'A vigília do portão',
      text:`${a} quer fechar o portão antes da neblina. ${b} insiste em esperar a última caravana. A guarda aguarda uma única ordem.`,
      first:`A tranca desliza. ${a} agradece o apoio. ${b} olha pelas frestas, procurando a luz das carroças.`,
      second:`${b} acende as lanternas. ${a} dobra a ronda até o último viajante entrar.`,
      truce:'Consultar a guarda',
      settle:'Você chama a guarda para decidir. Os dois se ressentem da interrupção, mas concordam em seguir o capitão da ronda.',
      offer:'Levar rações à ronda de escolta',
      peace:`Com as rações que você trouxe, ${b} pode sair em escolta. ${a} fecha o portão e só abre ao ouvir o sinal combinado.`,
      close:['Primeiro, a segurança da Casa.','Ninguém ficou do lado de fora.','Uma só ordem para a guarda.','A escolta voltou em segurança.']
    }),
    qi:(a,b)=>({
      title:'Um único lugar ao sol',
      text:`${a} deixou uma almofada no ponto mais quente do santuário. ${b} chegou primeiro para meditar. Nenhum dos dois cede.`,
      first:`${a} recupera a almofada. ${b} escolhe um canto frio e passa a sessão esfregando as mãos.`,
      second:`${b} fecha os olhos ao sol. ${a} leva a almofada embora com um suspiro que ecoa por todo o salão.`,
      truce:'Fechar a cortina',
      settle:'Você fecha a cortina. A dupla reclama da sombra, mas logo encontra o mesmo ritmo de respiração.',
      offer:'Preparar chá e guiar a respiração',
      peace:`Você divide o chá e ensina uma prática em dupla. Quando termina, o sol já alcançou os pés de ${a} e ${b}.`,
      close:['A almofada guardou o lugar.','Chegar cedo valeu o esforço.','Até a sombra trouxe paz.','O calor se espalhou.']
    }),
    trade:(a,b)=>({
      title:'As três moedas que sobraram',
      text:`${a} comprou as peras por uma pechincha. ${b} vendeu tudo antes do almoço. Cada um reclama para si as três moedas de lucro.`,
      first:`${a} guarda as moedas para a próxima compra. ${b} fecha a banca e deixa o caixote para você carregar.`,
      second:`${b} conta as moedas com orgulho. ${a} dobra o recibo e diz que a próxima compra fica por sua conta.`,
      truce:'Reinvestir as três moedas',
      settle:'Você manda devolver o lucro ao caixa. Os dois reclamam, depois começam a planejar juntos a próxima feira.',
      offer:'Dividir um lanche e conferir as contas',
      peace:`Sobre a toalha do lanche, você separa uma moeda para cada pessoa e uma para a banca. ${a} e ${b} assinam o acordo.`,
      close:['O lucro começou na compra.','Vender também é uma arte.','A banca ganhou mais um dia.','Contas claras, parceiros em paz.']
    })
  };
  function dispute(s,a,b,skill){
    const left=target(s,a),right=target(s,b);
    if(a===b||!left||!right||typeof skill!=='string'||!Object.hasOwn(argumentsBySkill,skill))return null;
    const scene=argumentsBySkill[skill](left.name,right.name);
    return {
      id:'discussao-'+skill,dispute:true,rarity:'uncommon',minAge:8,
      title:scene.title,text:scene.text,scene:Life.work[skill].scene,
      choices:[
        {label:'Apoiar '+left.name,result:scene.first,close:scene.close[0],opinion:5,other:-3,mutual:-2,skill,xp:1},
        {label:'Apoiar '+right.name,result:scene.second,close:scene.close[1],opinion:-3,other:5,mutual:-2,skill,xp:1},
        {label:scene.truce,result:scene.settle,close:scene.close[2],opinion:-1,other:-1,mutual:8,skill:'lead',xp:1},
        {label:scene.offer,result:scene.peace,close:scene.close[3],opinion:3,other:3,mutual:10,food:-2,need:{skill,level:2}}
      ]
    };
  }
  // A intervenção altera o desfecho de uma conversa já ocorrida. Não avança
  // o dia, não gasta outro encontro e não modifica a opinião sobre o jogador.
  function resolvePair(s,a,b,delta,text){
    const left=target(s,a),right=target(s,b),state=s.life?.routines;
    if(!state||!left||!right||a===b||!Number.isFinite(delta))return 0;
    const link=state.links[pairKey(left,right)];
    if(!link||!state.members[a]||!state.members[b])return 0;
    const before=link.opinion;
    link.opinion=Math.max(-100,Math.min(100,before+Math.round(delta)));
    if(text)link.memory=state.members[a].memory=state.members[b].memory=text;
    return link.opinion-before;
  }
  function meet(s,state,p,q){
    const a=Math.min(p.id,q.id),b=Math.max(p.id,q.id);
    const link=state.links[pairKey(p,q)]??={a,b,opinion:0};
    const left=state.members[p.id],right=state.members[q.id],key=left.focus;
    const before=link.opinion;
    // Afinidade elemental e desavenças antigas alteram as chances de atrito.
    const opposing=opposites[Jade.elements[p.element]]===Jade.elements[q.element];
    const conflict=p.element===q.element ? .21 : opposing ? .47 : .34;
    const clash=roll(state)<conflict+(before<=-10 ? .08 : before>=30 ? -.05 : 0);
    const delta=clash ? -4 : 3;
    const phrase=scenes[key][clash ? 2 : roll(state)<.5 ? 0 : 1];
    const text=p.name+' e '+q.name+' '+phrase+'.';
    link.opinion=Math.max(-100,Math.min(100,before+delta));
    link.memory=left.memory=right.memory=text;
    link.last=state.lastMeeting=state.days;
    // Um colega mais experiente às vezes ensina algo ao outro.
    const gap=rank(left.xp[key])-rank(right.xp[key]);
    if(!clash&&gap&&roll(state)<.25)learn(s,gap>0?q.id:p.id,key);
    return {a,b,text,delta:link.opinion-before,clash,skill:key};
  }
  function changeFocus(state,p){
    const r=state.members[p.id],options=Object.keys(Life.skills);
    options.push(specialty(p),specialty(p),specialty(p));
    for(const k in state.links){
      const {a,b,opinion}=state.links[k];
      if(opinion>=10&&(p.id===a||p.id===b))options.push(state.members[p.id===a?b:a].focus);
    }
    const next=options.filter(k=>k!==r.focus&&r.xp[k]<Life.thresholds.at(-1));
    r.focus=pick(state,next.length?next:options);
    r.remaining=duration(state);
  }
  function simulate(s,occupiedId=null){
    const l=s.life;
    if(!l||s.gameOver||Life.resting(s))return [];
    if(!l.routines)ensure(s);
    const state=l.routines,active=[],pairs=[],events=[];
    // Um contador próprio não volta atrás se a chefia mudar de idade.
    if(l.period===0)state.days++;
    const social=state.lastMeeting!==state.days;
    for(const p of s.people){
      const r=state.members[p.id];
      if(!r||p.id===occupiedId||(Life.adult(s)&&p.id===s.chief)||!free(s,p,l.period))continue;
      const key=r.focus,chance=Life.practiceChance[rank(r.xp[key])];
      if(chance===100||chance>0&&roll(state)*100<chance)learn(s,p.id,key);
      if(social)for(const q of active){
        if(state.members[q.id].focus!==key)continue;
        const last=state.links[pairKey(p,q)]?.last;
        if(last==null||state.days-last>=4)pairs.push([p,q]);
      }
      active.push(p);
    }
    if(pairs.length&&roll(state)<.30)events.push(meet(s,state,...pick(state,pairs)));
    for(const p of active)if(--state.members[p.id].remaining<=0)changeFocus(state,p);
    return events;
  }
  globalThis.Bonds={profile,interact,adjust,topic,stamp,freeNow,focus,ensure,routine,learn,remember,simulate,dispute,resolvePair};
})();
