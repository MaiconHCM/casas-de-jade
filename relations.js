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
  function availability(s,p,r) {
    const l=s.life;
    if(s.gameOver)return 'A campanha terminou';
    if(l.event||l.result)return 'Conclua o encontro';
    if(l.fast)return 'Encerre o avanço dos dias';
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
    add('talk',topic,'+6 de opinião');
    add('boast','Desafiar no pátio',wager+'% de +12 de opinião ou −14');
    if(n<0)add('mend','Pedir desculpas','+10 de opinião');
    add('advice','Pedir conselho',lesson+'% de +1 XP em '+Life.skills[skill][0],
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
    if(diff)notes.push(signed(diff)+' de opinião');
    if(info.bond!==relation(r.opinion))notes.push(relation(r.opinion));
    if(before!==p.loyalty)notes.push(signed(p.loyalty-before)+' de lealdade');
    return {title:p.name,text,note:notes.join(' · ')||'Sem mudanças'};
  }
  globalThis.Bonds={profile,interact,adjust};
})();
