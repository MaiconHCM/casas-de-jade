// O sorteio usa os identificadores estáveis. Uma atividade explícita limita a cena ao trabalho em curso.
globalThis.JadeStories = [
  {
    id: 'carpa', rarity: 'rare', activity: 'fish', title: 'A carpa dourada', scene: 'river', minAge: 8,
    text: 'Uma carpa dourada salta junto ao salgueiro. Bo prendeu a linha numa raiz e pede ajuda.',
    choices: [
      {label: 'Tentar pescar', skill: 'fish', xp: 1, chance: 35, food: 3, result: 'A dourada escapa, mas três peixinhos vão para a panela de casa.'},
      {label: 'Ajudar Bo', skill: 'lead', xp: 1, chance: 20, qi: 2, result: 'Bo divide a vara com você. Vocês pescam juntos, de pés no rio.'},
      {label: 'Fisgar a carpa', skill: 'fish', xp: 2, chance: 75, qi: 7, need: {skill: 'fish', level: 1}, result: 'Ao voltar à água, a carpa deixa uma escama quente na palma da sua mão.'}
    ]
  },
  {
    id: 'bolinhos', rarity: 'common', activity: 'cook', title: 'O bolinho fugitivo', scene: 'kitchen', minAge: 8,
    text: 'Um bolinho de arroz rola para baixo do armário. O gato volta de lá com três. A avó olha para você.',
    choices: [
      {label: 'Refazer a porção da avó', skill: 'cook', xp: 1, chance: 25, food: 3, result: 'Ela morde um bolinho ainda quente e sopra pela boca, rindo.'},
      {label: 'Fechar a fresta com uma tábua', skill: 'build', xp: 1, chance: 40, gold: 4, result: 'O gato ronda o armário. A avó paga pelo serviço com moedas de cobre.'},
      {label: 'Rechear os novos com gergelim', skill: 'cook', xp: 2, chance: 70, food: 7, need: {skill: 'cook', level: 1}, result: 'O aroma traz gente até a janela. A avó abre espaço no caderno de receitas.'}
    ]
  },
  {
    id: 'forte', rarity: 'uncommon', title: 'O forte de chinelos', scene: 'yard', minAge: 8,
    text: 'As crianças empilham chinelos na escada e cobram um caqui de quem quiser passar. A tia está quase chegando.',
    choices: [
      {label: 'Armar uma distração no portão', skill: 'command', xp: 1, chance: 40, food: 2, result: 'Os guardas correm atrás de um pião e a pequena Mei recupera os caquis.'},
      {label: 'Negociar passagem para todos', skill: 'trade', xp: 1, chance: 30, gold: 4, result: 'As crianças aceitam cobrar só pela vista do alto. A tia compra um ingresso.'},
      {label: 'Cercar o forte com dois times', skill: 'command', xp: 2, chance: 60, food: 6, need: {skill: 'command', level: 1}, result: 'O forte se rende em troca de uma anistia. Cada criança recebe um caqui.'}
    ]
  },
  {
    id: 'bambu', rarity: 'common', activity: 'duel', title: 'Duas varas de bambu', scene: 'yard', minAge: 8,
    text: 'A mestra traça um círculo no chão. A vara de Mei é tão comprida que ela quase derruba uma lanterna.',
    choices: [
      {label: 'Treinar os passos com Mei', skill: 'duel', xp: 1, chance: 40, qi: 3, result: 'Mei acerta seu ombro de leve. Na segunda rodada, seus pés já sabem recuar.'},
      {label: 'Ajustar as varas ao mesmo peso', skill: 'build', xp: 1, chance: 30, gold: 5, result: 'A mestra testa o par e encomenda outras duas varas para a turma.'},
      {label: 'Desviar a ponta com o punho', skill: 'duel', xp: 2, chance: 65, qi: 6, need: {skill: 'duel', level: 1}, result: 'O bambu assobia no ar. Sua vara toca a faixa de Mei sem desfazer o laço.'}
    ]
  },
  {
    id: 'sino', rarity: 'common', title: 'O sino depois do sino', scene: 'hall', minAge: 8,
    text: 'O velho mestre pede que todos ergam a mão quando o sino parar de soar. Faz tempo que ele mesmo ergueu a sua.',
    choices: [
      {label: 'Escutar de olhos fechados', result: 'Um último tremor atravessa seus joelhos antes de sumir entre as tábuas.'},
      {label: 'Convidar a turma a tentar junto', skill: 'lead', xp: 1, chance: 20, qi: 2, result: 'Cinco mãos sobem juntas. A sexta é do mestre, que pediu outra rodada.'}
    ]
  },
  {
    id: 'ameixas', rarity: 'common', title: 'O preço das ameixas', scene: 'village', minAge: 8,
    text: 'O vendedor oferece duas ameixas por uma moeda ou cinco por três. Bo já tira as moedas do bolso.',
    choices: [
      {label: 'Comprar dois pares e dividir', result: 'Bo refaz as contas nos dedos e guarda a terceira moeda.'},
      {label: 'Preparar chá com as amassadas', skill: 'cook', xp: 1, chance: 35, qi: 3, result: 'O vendedor serve seu chá gelado na sombra e pede mais uma jarra.'},
      {label: 'Propor um preço pela cesta', skill: 'trade', xp: 2, chance: 70, gold: 12, food: 5, need: {skill: 'trade', level: 1}, result: 'Os vizinhos compram em conjunto. Você recebe a comissão e as frutas maduras.'}
    ]
  },
  {
    id: 'pipa', rarity: 'uncommon', activity: 'build', title: 'A pipa e o pinheiro', scene: 'forest', minAge: 8,
    text: 'A pipa de Bo enganchou no alto de um pinheiro. Ele diz que passou três noites pintando os olhos do dragão.',
    choices: [
      {label: 'Montar um gancho de bambu', skill: 'build', xp: 1, chance: 40, gold: 4, result: 'O gancho traz a pipa e um galho. Bo lhe dá a moeda da sorte que levava.'},
      {label: 'Pescar a rabiola com a linha', skill: 'fish', xp: 1, chance: 25, qi: 2, result: 'Você laça a fita com uma chumbada. É o primeiro dragão que pesca em terra.'},
      {label: 'Erguer uma vara telescópica', skill: 'build', xp: 2, chance: 75, gold: 11, need: {skill: 'build', level: 1}, result: 'A pipa volta inteira. O pomareiro compra sua vara para colher peras.'}
    ]
  },
  {
    id: 'patos', rarity: 'common', activity: 'fish', title: 'O desfile dos patos', scene: 'river', minAge: 8,
    text: 'Sete patos da tia escaparam. Seis seguem você de perto. O sétimo parece convencido de que é um peixe.',
    choices: [
      {label: 'Guiar o bando com um assobio', skill: 'lead', xp: 1, chance: 25, food: 3, result: 'O sétimo ouve os irmãos e volta. A tia separa três ovos para você.'},
      {label: 'Dividir a turma pelas margens', skill: 'command', xp: 1, chance: 35, gold: 5, result: 'Cada equipe fecha uma saída. A tia paga a recompensa pelo bando completo.'}
    ]
  },
  {
    id: 'nevoa', rarity: 'uncommon', title: 'Pegadas na névoa', scene: 'forest', minAge: 8,
    text: 'No caminho de casa, uma névoa cobre os degraus. Um aprendiz menor segura a barra da sua túnica.',
    choices: [
      {label: 'Voltar de mãos dadas', result: 'O menino começa a cantar para espantar o medo. Na ponte, você canta também.'},
      {label: 'Seguir o som do riacho', skill: 'qi', xp: 1, chance: 35, qi: 4, result: 'Entre duas respirações, você ouve o moinho que fica ao lado do portão.'},
      {label: 'Sentir o calor das pedras', skill: 'qi', xp: 2, chance: 60, qi: 8, need: {skill: 'qi', level: 1}, result: 'As lajes do pátio ainda estão quentes. Vocês chegam ao portão.'}
    ]
  },
  {
    id: 'panela', rarity: 'uncommon', activity: 'cook', title: 'Uma panela para nove', scene: 'kitchen', minAge: 8,
    text: 'Chegaram três primos de surpresa e o arroz só dá para seis. O menor já se sentou com os pauzinhos na mão.',
    choices: [
      {label: 'Fazer mingau com abóbora', skill: 'cook', xp: 1, chance: 40, food: 4, result: 'A abóbora engrossa o caldo. O primo menor pede a receita para a mãe.'},
      {label: 'Trocar lenha por dois nabos', skill: 'trade', xp: 1, chance: 15, food: 3, result: 'A vizinha manda também as folhas, que dão um refogado para a mesa.'},
      {label: 'Organizar um jantar coletivo', skill: 'lead', xp: 2, chance: 75, food: 8, need: {skill: 'lead', level: 1}, result: 'Cada primo traz um prato da bagagem. Ainda sobra comida para o vigia.'}
    ]
  },
  {
    id: 'barcos', rarity: 'uncommon', activity: 'fish', title: 'A regata de cascas', scene: 'river', minAge: 8,
    text: 'Barcos de casca de noz aguardam a largada. Uma correnteza leva todos os favoritos para a mesma pedra.',
    choices: [
      {label: 'Lançar os barcos em duas alas', skill: 'command', xp: 1, chance: 30, gold: 5, result: 'Uma ala encalha. A outra leva a primeira bandeira e o prêmio de cobre.'},
      {label: 'Ler as bolhas na água', skill: 'fish', xp: 1, chance: 35, food: 3, result: 'As bolhas denunciam um cardume. Os barcos perdem a corrida, mas há jantar.'},
      {label: 'Instalar uma quilha de osso', skill: 'build', xp: 2, chance: 70, gold: 12, need: {skill: 'build', level: 1}, result: 'A noz cruza a linha de lado e ganha. Agora todos querem uma quilha igual.'}
    ]
  },
  {
    id: 'sombra', rarity: 'uncommon', activity: 'duel', title: 'O rival da parede', scene: 'yard', minAge: 8,
    text: 'Sua sombra parece ter uma espada maior que a sua. O mestre dá uma vara de bambu a você e manda vencer.',
    choices: [
      {label: 'Ensaiar golpes sem parar', skill: 'duel', xp: 1, chance: 35, qi: 3, result: 'Uma nuvem cobre o sol. O rival some. O mestre declara vitória por desistência.'},
      {label: 'Ficar imóvel e respirar', result: 'A sombra baixa a guarda junto com você. O mestre sorri e guarda a vara.'}
    ]
  },
  {
    id: 'sopa', rarity: 'uncommon', activity: 'cook', title: 'A sopa do dragão', scene: 'kitchen', minAge: 8,
    text: 'Bo confundiu pimenta com páprica. A primeira pessoa a provar a sopa não para de soluçar.',
    choices: [
      {label: 'Diluir o caldo com legumes', skill: 'cook', xp: 1, chance: 25, food: 3, result: 'A panela pequena enche duas grandes. O provador já consegue falar.'},
      {label: 'Levar uma tigela ao ferreiro', gold: 5, result: 'Ele acha o tempero suave e compra outra tigela para o ajudante.'},
      {label: 'Transformar a sopa em molho', skill: 'cook', xp: 2, chance: 70, gold: 9, food: 4, need: {skill: 'cook', level: 1}, result: 'Uma colher basta por prato. A cozinha vende seis potes de Fogo do Vale.'}
    ]
  },
  {
    id: 'varal', rarity: 'uncommon', activity: 'duel', title: 'A bandeira mais alta', scene: 'yard', minAge: 8,
    text: 'O time de Mei prendeu a bandeira no varal. Quem derrubar uma túnica vai ter que lavar a roupa da semana.',
    choices: [
      {label: 'Desafiar Mei com o bambu', skill: 'duel', xp: 1, chance: 35, qi: 3, result: 'Você toca a fita do braço de Mei. Ela entrega a bandeira e salva as túnicas.'},
      {label: 'Enviar Bo pelo outro lado', skill: 'command', xp: 1, chance: 20, qi: 2, result: 'Enquanto você discute as regras, Bo tira a bandeira sem mexer no varal.'},
      {label: 'Cortar o laço num só movimento', skill: 'duel', xp: 2, chance: 70, qi: 7, need: {skill: 'duel', level: 1}, result: 'A ponta do bambu desfaz o nó. Até o time de Mei pede outra demonstração.'}
    ]
  },
  {
    id: 'grilo', rarity: 'common', title: 'O grilo do conselho', scene: 'hall', minAge: 8,
    text: 'Um grilo canta toda vez que o ancião começa a discursar. A família inteira evita olhar para a mesma bota.',
    choices: [
      {label: 'Localizar o grilo pelo som', result: 'Você respira devagar e escuta o grilo no forro. A bota era inocente.'},
      {label: 'Fazer uma gaiola de palha', skill: 'build', xp: 1, chance: 40, gold: 5, result: 'O ancião leva o cantor para o jardim e deixa uma moeda no seu lugar.'}
    ]
  },
  {
    id: 'ponte', rarity: 'uncommon', title: 'A ponte dos pedágios', scene: 'village', minAge: 8,
    text: 'Dois grupos de crianças se declaram donos da ponte de tábuas. Cada um cobra uma castanha pela passagem.',
    choices: [
      {label: 'Propor uma guarda por turnos', skill: 'lead', xp: 1, chance: 20, food: 3, result: 'A primeira troca de guarda termina em piquenique no meio da ponte.'},
      {label: 'Vender passes de ida e volta', skill: 'trade', xp: 1, chance: 35, gold: 5, result: 'As duas margens aceitam seu passe. O barqueiro compra o primeiro por graça.'},
      {label: 'Organizar uma travessia falsa', skill: 'command', xp: 2, chance: 75, food: 7, need: {skill: 'command', level: 1}, result: 'Uma jangada de palha distrai a guarda. Sua equipe passa com as castanhas.'}
    ]
  },
  {
    id: 'lago', rarity: 'common', activity: 'fish', title: 'O anzol sem isca', scene: 'river', minAge: 8,
    text: 'O avô esqueceu as iscas em casa. Diz que um bom pescador consegue o jantar até com os bolsos vazios.',
    choices: [
      {label: 'Procurar minhocas na margem', skill: 'fish', xp: 1, chance: 40, food: 4, result: 'O avô pega o primeiro peixe. Você tira da água o maior deles.'},
      {label: 'Cozinhar raízes de lótus', skill: 'cook', xp: 1, chance: 25, food: 3, result: 'O avô examina a tigela e admite que esqueceu de dizer qual seria o jantar.'}
    ]
  },
  {
    id: 'peras', rarity: 'common', activity: 'duel', title: 'A pera do vencedor', scene: 'forest', minAge: 8,
    text: 'A última pera pende sobre o caminho. Sua turma quer usá-la como prêmio no treino de bambu.',
    choices: [
      {label: 'Competir no duelo de toques', skill: 'duel', xp: 1, chance: 35, qi: 3, result: 'Você tenta uma finta. Bo ganha de surpresa com um toque no cotovelo.'},
      {label: 'Repartir a pera entre a turma', result: 'Mei guarda as sementes para que os próximos aprendizes tenham um pomar.'}
    ]
  },
  {
    id: 'redes', rarity: 'uncommon', activity: 'fish', title: 'A festa das lanternas', scene: 'river', minAge: 12,
    text: 'As lanternas da festa se prendem às redes do pescador. A correnteza empurra mais luzes para a armadilha.',
    choices: [
      {label: 'Recolher os peixes à mão', skill: 'fish', xp: 1, chance: 45, food: 5, result: 'As mangas ficam ensopadas. O pescador separa uma truta para sua família.'},
      {label: 'Guiar os barcos para o cais', skill: 'lead', xp: 1, chance: 20, gold: 7, result: 'Os remadores param de lançar lanternas e ajudam a recolher os papéis.'},
      {label: 'Soltar o cabo contra a corrente', skill: 'fish', xp: 2, chance: 80, food: 9, gold: 6, need: {skill: 'fish', level: 2}, result: 'A rede vira uma bolsa. As lanternas seguem viagem e a pesca fica a salvo.'}
    ]
  },
  {
    id: 'moinho', rarity: 'uncommon', activity: 'build', title: 'O dente do moinho', scene: 'village', minAge: 12,
    text: 'A roda do moinho pula um dente a cada volta. Já há cinco sacos esperando e uma fila de gente com fome.',
    choices: [
      {label: 'Ajustar uma cunha de madeira', skill: 'build', xp: 1, chance: 25, gold: 8, result: 'A roda volta a girar devagar. O moleiro lhe paga pelo conserto provisório.'},
      {label: 'Assar os grãos em fogo baixo', skill: 'cook', xp: 1, chance: 35, food: 5, result: 'Os grãos tostados estalam. A primeira família leva um saquinho pelo caminho.'},
      {label: 'Entalhar um dente sob medida', skill: 'build', xp: 2, chance: 75, gold: 17, food: 3, need: {skill: 'build', level: 2}, result: 'A roda gira sem um salto. O último saco vira farinha antes da chuva.'}
    ]
  },
  {
    id: 'go', rarity: 'common', title: 'Uma pedra no tabuleiro', scene: 'hall', minAge: 12,
    text: 'A avó cerca seu grupo de pedras no jogo de go. Ela faz uma pausa para servir chá e deixa a saída aberta.',
    choices: [
      {label: 'Salvar as pedras do canto', skill: 'command', xp: 1, chance: 30, qi: 4, result: 'Você escapa do cerco e perde o centro. A avó vira o tabuleiro para explicar.'},
      {label: 'Perguntar por que ela recuou', result: 'A avó revela sua armadilha e o convida a ensinar as regras aos pequenos.'},
      {label: 'Trocar o canto pelo centro', skill: 'command', xp: 2, chance: 70, qi: 8, need: {skill: 'command', level: 2}, result: 'A avó larga o bule. Pela primeira vez, ela precisa contar os pontos no fim.'}
    ]
  },
  {
    id: 'jade', rarity: 'uncommon', title: 'Uma pedra muito verde', scene: 'village', minAge: 12,
    text: 'O mascate garante que sua pedra é jade imperial. Na chuva, um fio de tinta verde escorre pelo seu dedo.',
    choices: [
      {label: 'Pedir o dinheiro de volta', skill: 'trade', xp: 1, chance: 35, gold: 8, result: 'O mascate devolve as moedas e muda o nome da banca para Pedras Pintadas.'},
      {label: 'Chamar os outros compradores', skill: 'lead', xp: 1, chance: 20, gold: 6, result: 'A fila de queixas dobra a esquina. A primeira cliente divide o reembolso.'},
      {label: 'Testar as pedras pelo Qi', skill: 'qi', xp: 2, chance: 70, qi: 7, gold: 10, need: {skill: 'qi', level: 2}, result: 'Uma lasca sem tinta vibra em sua mão. O artesão confirma que é jade de rio.'}
    ]
  },
  {
    id: 'tambor', rarity: 'uncommon', activity: 'duel', title: 'O tambor rachado', scene: 'yard', minAge: 12,
    text: 'Na véspera da exibição, o tambor de treino racha. A turma perde o compasso e dois bastões se enroscam.',
    choices: [
      {label: 'Marcar o ritmo com os pés', skill: 'duel', xp: 1, chance: 35, qi: 4, result: 'O som das sandálias vira parte da exibição. O público acompanha com palmas.'},
      {label: 'Dar os sinais com bandeiras', skill: 'command', xp: 1, chance: 40, gold: 8, result: 'A última fileira enxerga as cores. O capitão encomenda um par de bandeiras.'}
    ]
  },
  {
    id: 'caravana', rarity: 'uncommon', title: 'O carro atolado', scene: 'forest', minAge: 12,
    text: 'Uma carroça de chá afundou até o eixo. O condutor oferece a primeira caixa a quem tirar a roda da lama.',
    choices: [
      {label: 'Calçar a roda com galhos', skill: 'build', xp: 1, chance: 35, gold: 9, result: 'O cavalo encontra apoio. O condutor compra de volta uma parte do seu chá.'},
      {label: 'Distribuir a carga em cestos', skill: 'lead', xp: 1, chance: 20, food: 5, result: 'Os viajantes aceitam levar um cesto cada e oferecem um almoço na parada.'},
      {label: 'Negociar a entrega do chá', skill: 'trade', xp: 2, chance: 70, gold: 18, need: {skill: 'trade', level: 2}, result: 'A estalagem manda mulas buscar a carga. Você recebe pela entrega antecipada.'}
    ]
  },
  {
    id: 'peixe', rarity: 'uncommon', activity: 'cook', title: 'Um peixe para o mestre', scene: 'kitchen', minAge: 12,
    text: 'O mestre recebe um peixe enorme e anuncia que vai cozinhar. A avó lhe entrega um avental e sussurra “socorro”.',
    choices: [
      {label: 'Ensinar o corte das postas', skill: 'cook', xp: 1, chance: 40, food: 5, result: 'O mestre aceita ser aprendiz por uma tarde. A avó enfim se senta para comer.'},
      {label: 'Separar as ovas para o viveiro', skill: 'fish', xp: 1, chance: 30, food: 4, result: 'O pescador leva as ovas ao tanque e deixa uma cesta de camarões.'}
    ]
  },
  {
    id: 'vigilia', rarity: 'uncommon', title: 'Vigília no santuário', scene: 'hall', minAge: 12,
    text: 'Você e Mei devem manter a chama acesa até a troca da guarda. Ela está dormindo com a testa encostada no sino.',
    choices: [
      {label: 'Meditar ao lado da chama', skill: 'qi', xp: 1, chance: 40, qi: 5, result: 'A chama se curva no ritmo da sua respiração. O sino não toca uma única vez.'},
      {label: 'Acordar Mei e dividir a vigília', result: 'Mei assume a vigília e deixa chá quente para você.'}
    ]
  },
  {
    id: 'faixa', rarity: 'uncommon', activity: 'duel', title: 'Uma faixa emprestada', scene: 'yard', minAge: 16,
    text: 'Seu adversário esqueceu a faixa exigida no torneio. O juiz já se prepara para lhe entregar a vitória.',
    choices: [
      {label: 'Emprestar sua faixa reserva', skill: 'duel', xp: 1, chance: 35, qi: 5, result: 'O duelo dura sete rodadas. No fim, ele mostra como leu a sua primeira finta.'},
      {label: 'Aceitar o prêmio e sair', gold: 13, result: 'Você leva a bolsa inteira. Na arquibancada, ninguém se levanta para aplaudir.'},
      {label: 'Propor uma luta de exibição', skill: 'duel', xp: 2, chance: 65, qi: 8, gold: 10, need: {skill: 'duel', level: 2}, result: 'O juiz autoriza bastões de treino. A plateia paga para ver a revanche.'}
    ]
  },
  {
    id: 'sal', rarity: 'uncommon', activity: 'cook', title: 'O último saco de sal', scene: 'kitchen', minAge: 16,
    text: 'A estrada fechou e o peixe do mercado vai estragar. O sal da Casa só basta para metade da pesca.',
    choices: [
      {label: 'Escolher os peixes mais frescos', skill: 'fish', xp: 1, chance: 35, food: 6, result: 'Você salva os lotes da manhã e devolve os menores ao viveiro.'},
      {label: 'Vender sal ao dono da pousada', gold: 14, result: 'A pousada mantém o peixe no cardápio. As bancas menores fecham cedo.'},
      {label: 'Defumar a pesca com chá seco', skill: 'cook', xp: 2, chance: 80, food: 12, gold: 5, need: {skill: 'cook', level: 2}, result: 'O peixe dura até a estrada reabrir. O perfume de chá fica nas suas mangas.'}
    ]
  },
  {
    id: 'vau', rarity: 'rare', title: 'A bandeira no vau', scene: 'river', minAge: 16,
    text: 'Uma chuva súbita corta a rota de treino. Aprendizes da Casa rival esperam do outro lado, sem capas.',
    choices: [
      {label: 'Montar um abrigo na margem', skill: 'build', xp: 1, chance: 40, gold: 10, result: 'O abrigo resiste à chuva. Os viajantes pagam pela madeira.'},
      {label: 'Mandar a patrulha buscar ajuda', skill: 'command', xp: 1, chance: 40, qi: 5, result: 'A equipe volta com cordas e lanternas. Todos cruzam pela ponte do norte.'},
      {label: 'Unir as duas patrulhas', skill: 'lead', xp: 2, chance: 75, gold: 17, food: 7, need: {skill: 'lead', level: 2}, result: 'Vocês abrem uma trilha segura. A Casa rival envia provisões em agradecimento.'}
    ]
  },
  {
    id: 'escriba', rarity: 'rare', title: 'O nome que faltava', scene: 'hall', minAge: 16,
    text: 'A lista dos que ergueram o celeiro omite a família do pedreiro. Amanhã a inscrição será gravada em pedra.',
    choices: [
      {label: 'Contestar a lista no conselho', skill: 'lead', xp: 1, chance: 20, qi: 5, result: 'A viúva do pedreiro vê o nome dos filhos entrar na última linha.'},
      {label: 'Preparar uma placa de madeira', skill: 'build', xp: 1, chance: 40, gold: 11, result: 'Os artesãos pagam pela placa e a penduram logo acima da porta do celeiro.'}
    ]
  },
  {
    id: 'garca', rarity: 'uncommon', title: 'A garça de uma asa', scene: 'forest', minAge: 16,
    text: 'Uma garça se debate numa linha de pesca abandonada. O capim ao redor já esconde o fio quase inteiro.',
    choices: [
      {label: 'Desfazer os nós da linha', result: 'A ave lhe dá uma bicada de despedida e alça voo por entre os pinheiros.'},
      {label: 'Cobrir a ave para acalmá-la', skill: 'qi', xp: 1, chance: 30, qi: 6, result: 'Seu pulso desacelera junto com o dela. A guardiã chega com uma tesoura.'},
      {label: 'Guiar o Qi pela asa presa', skill: 'qi', xp: 2, chance: 75, qi: 10, need: {skill: 'qi', level: 2}, result: 'A asa relaxa e desliza para fora do laço. Uma pena prateada fica no chão.'}
    ]
  },
  {
    id: 'cozinha', rarity: 'uncommon', title: 'A troca da guarda', scene: 'village', minAge: 16,
    text: 'A guarda trocou de turno sem comer. O novo capitão quer que a patrulha saia antes que o portão feche.',
    choices: [
      {label: 'Preparar pães para a ronda', skill: 'cook', xp: 1, chance: 40, food: 6, result: 'Os guardas partem com pães quentes nas mangas. O forno ainda rende uma leva.'},
      {label: 'Revezar duplas na muralha', skill: 'command', xp: 1, chance: 35, gold: 11, result: 'Todas as duplas comem sem deixar postos vazios. O capitão paga pela escala.'}
    ]
  },
  {
    id: 'enchente', rarity: 'rare', title: 'A água no celeiro', scene: 'village', minAge: 18,
    text: 'A enchente ameaça os grãos da Casa e as casas do bairro baixo. O conselho põe a chave do celeiro em sua mão.',
    choices: [
      {label: 'Abrir o celeiro aos moradores', skill: 'lead', xp: 1, chance: 35, qi: 6, result: 'As famílias sobem ao sótão e levam os sacos de grãos com elas.'},
      {label: 'Levar os grãos ao templo', skill: 'command', xp: 1, chance: 40, food: 8, result: 'A guarda resgata as sacas. Os moradores se reúnem no pátio do templo.'},
      {label: 'Desviar a água pelo canal velho', skill: 'build', xp: 2, chance: 80, food: 12, gold: 15, need: {skill: 'build', level: 3}, result: 'A comporta cede no ponto certo. A água passa longe das casas e do celeiro.'}
    ]
  },
  {
    id: 'selo', rarity: 'rare', title: 'O selo de duas Casas', scene: 'hall', minAge: 18,
    text: 'Duas Casas reclamam a renda da mesma ponte. Seu nome aparece na ata como responsável por mediar a disputa.',
    choices: [
      {label: 'Propor a divisão do pedágio', skill: 'trade', xp: 1, chance: 40, gold: 15, result: 'A primeira renda é dividida em três bolsas. A menor paga sua mediação.'},
      {label: 'Ouvir primeiro os barqueiros', skill: 'lead', xp: 1, chance: 20, qi: 6, result: 'Os barqueiros mostram o antigo acordo. Os anciãos devolvem a palavra a você.'},
      {label: 'Firmar um pacto de manutenção', skill: 'lead', xp: 2, chance: 75, gold: 25, qi: 7, need: {skill: 'lead', level: 3}, result: 'As Casas assinam juntas. Seu selo fica entre os dois no livro do conselho.'}
    ]
  },
  {
    id: 'passo', rarity: 'rare', title: 'As fogueiras do desfiladeiro', scene: 'forest', minAge: 18,
    text: 'Há vinte fogueiras na trilha e só quatro tigelas no acampamento. Seus batedores aguardam uma ordem.',
    choices: [
      {label: 'Chamar o líder para um duelo', skill: 'duel', xp: 1, chance: 40, qi: 7, result: 'O líder aceita bastões sem lâmina. Ao terceiro toque, libera a passagem.'},
      {label: 'Oferecer comida aos viajantes', skill: 'cook', xp: 1, chance: 35, gold: 14, result: 'São mercadores assustados com lobos. Eles pagam pelo jantar e pela escolta.'},
      {label: 'Reconhecer a falsa guarnição', skill: 'command', xp: 2, chance: 80, gold: 23, food: 9, need: {skill: 'command', level: 3}, result: 'A patrulha encontra quatro mercadores e guia a carga de volta ao vale.'}
    ]
  },
  {
    id: 'chaves', rarity: 'uncommon', title: 'O peso das chaves', scene: 'yard', minAge: 18,
    text: 'O ancião lhe entrega as chaves dos portões por um dia. Seu primeiro pedido vem de um rival ferido no treino.',
    choices: [
      {label: 'Recebê-lo sob sua proteção', skill: 'lead', xp: 1, chance: 20, qi: 7, result: 'Ao devolver as chaves, você encontra seu nome na carta de agradecimento da Casa rival.'},
      {label: 'Acompanhar o rival até a vila', skill: 'duel', xp: 1, chance: 40, gold: 14, result: 'Ele ensina uma guarda no caminho. A família paga a escolta até a enfermaria.'}
    ]
  }
];

// A volta ao rio depende da escolha na primeira pescaria com a carpa. Aos 18 o conselho entrega o selo.
JadeStories[0].once=true;
JadeStories.push(
  {id:'volta', rarity: 'rare', activity: 'fish',once:true,minAge:8,scene:'river',title:'Uma velha conhecida',
    text:'Você reconhece um brilho dourado entre os juncos. A carpa voltou! Bo segura a rede.',
    choices:[
      {label:'Pedir a ajuda de Bo',skill:'lead',xp:1, chance: 20,food:4,result:'Bo cerca os peixes pequenos. Vocês repartem a pesca com a cozinha.'},
      {label:'Soltar a rede no rio',skill:'build',xp:1, chance: 35,qi:2,result:'O nó que você dá no cabo segura a rede contra a corrente.'},
      {label:'Seguir as bolhas da carpa',skill:'fish',xp:2, chance: 65,qi:9,need:{skill:'fish',level:1},result:'Você a alcança e a solta. Uma escama de ouro fica em sua mão.'}
    ]},
  {id:'bo', rarity: 'rare', activity: 'fish',once:true,minAge:8,scene:'river',title:'A promessa de Bo',
    text:'Bo guardou a linha que você soltou da raiz. Hoje ele trouxe duas varas e um mapa.',
    choices:[
      {label:'Lançar o anzol com Bo',skill:'fish',xp:1, chance: 35,food:5,result:'Dois peixes na mesma linha! Bo ri até quase cair na água.'},
      {label:'Fazer a isca de arroz',skill:'cook',xp:1, chance: 30,food:3,result:'A carpa leva a isca. Bo pede a receita para o jantar.'},
      {label:'Guiar Bo pelo atalho',skill:'lead',xp:2, chance: 65,gold:12,need:{skill:'lead',level:1},result:'Atrás dos juncos, vocês encontram uma balsa e ganham um dia de trabalho.'}
    ]},
  {id:'selo-da-casa', rarity: 'rare',once:true,minAge:18,scene:'hall',title:'O selo é seu',
    text:'Aos 18 anos, você assume a Casa. Seus bens e talentos já ajudam o vale. Qual será sua primeira ordem?',
    choices:[
      {label:'Reunir os moradores',skill:'lead',xp:1, chance: 50,gold:15,result:'Os moradores oferecem madeira para as primeiras obras.'},
      {label:'Inspecionar o celeiro',skill:'cook',xp:1, chance: 50,food:12,result:'Há arroz suficiente para oferecer uma ceia aos guardas.'},
      {label:'Treinar os capitães',skill:'command',xp:2,qi:10,need:{skill:'command',level:2},result:'O primeiro exercício termina sem uma única bandeira perdida.'},
      {label:'Negociar com os vizinhos',skill:'trade',xp:2,gold:25,need:{skill:'trade',level:2},result:'Duas caravanas fazem a primeira encomenda à sua Casa.'}
    ]}
);

// Nas cenas com {nome}, a pessoa sorteada é um membro da árvore da Casa.
// A mudança de opinião independe do teste de habilidade.
JadeStories.push(
  {
    id: 'pedra-lisa', rarity: 'common', activity: 'fish', scene: 'river', minAge: 8, title: 'A pedra lisa',
    text: 'Você prometeu guardar o melhor lugar para {nome}. Agora dois meninos estão pescando lá. Um deles acaba de fisgar uma truta.',
    choices: [
      {label: 'Ceder meu lugar a {nome}', opinion: 5, result: 'Vocês se apertam na margem. Um par de sandálias acaba dentro do rio.'},
      {label: 'Pedir que todos se revezem', skill: 'lead', xp: 1, chance: 20, result: 'Cada pessoa tem direito a três lançamentos. Os meninos fazem a contagem em voz alta.', miss: 'Ninguém concorda sobre a ordem. Quando vocês chegam a um acordo, as trutas já sumiram.'},
      {label: 'Ficar com o cardume', opinion: -4, food: 3, result: 'Você enche o cesto, mas {nome} recolhe a vara e vai embora sem se despedir.'}
    ]
  },
  {
    id: 'anel-na-linha', rarity: 'uncommon', activity: 'fish', scene: 'river', minAge: 8, title: 'O anel do rio',
    text: 'Seu anzol traz um anel de cobre. {nome} reconhece a inscrição e pede segredo. A família acredita que a joia foi roubada.',
    choices: [
      {label: 'Devolver em segredo', opinion: 6, result: 'O anel desaparece numa manga. “Vou contar a verdade quando servirem o chá.”'},
      {label: 'Levar o anel ao conselho', opinion: -5, gold: 4, result: 'O conselho retira a acusação e paga a recompensa. {nome} evita seu olhar.'},
      {label: 'Pedir que {nome} conte agora', opinion: 2, skill: 'lead', xp: 1, chance: 60, need: {skill: 'lead', level: 1}, result: '“Eu perdi o anel.” A confissão mal termina e a turma já está de volta ao rio.', miss: 'Vocês ensaiam a frase três vezes. {nome} ainda precisa de tempo.'}
    ]
  },
  {
    id: 'margem-secreta', rarity: 'uncommon', activity: 'fish', scene: 'river', minAge: 8, title: 'O segredo dos juncos',
    text: '{nome} marcou um pesqueiro secreto com uma fita azul. Um barqueiro oferece cinco moedas para saber onde ficam os peixes.',
    choices: [
      {label: 'Recusar a oferta', opinion: 3, result: 'O barco segue viagem. Do outro lado dos juncos, {nome} ergue a mão em agradecimento.'},
      {label: 'Apontar a fita', opinion: -7, gold: 5, result: 'As moedas tilintam na sua mão. {nome} desamarra a fita e guarda o cesto vazio.'},
      {label: 'Procurar outro cardume', skill: 'fish', xp: 1, chance: 70, gold: 5, need: {skill: 'fish', level: 1}, result: 'Você vê três caudas junto à ponte. O barqueiro paga sem pedir detalhes.', miss: 'Era só uma folha de lótus dobrada. O barqueiro ri e guarda as moedas.'}
    ]
  },
  {
    id: 'boia-vermelha', rarity: 'common', activity: 'fish', scene: 'river', minAge: 8, title: 'A boia vermelha',
    text: 'A boia afunda. Uma tartaruga põe a cabeça para fora e apoia o queixo nela.',
    choices: [
      {label: 'Deixar a boia de travesseiro', result: 'A tartaruga fecha os olhos. Você também cochila um pouco.'},
      {label: 'Puxar a linha devagar', result: 'Ela pega carona até a margem, desce da boia e vai embora.'}
    ]
  },
  {
    id: 'risco-na-areia', rarity: 'uncommon', activity: 'duel', scene: 'yard', minAge: 8, title: 'Um pé fora',
    text: 'A turma aplaude sua vitória sobre {nome}. Só vocês dois viram seu calcanhar sair do círculo antes do golpe final.',
    choices: [
      {label: 'Admitir que pisei fora', opinion: 6, result: '{nome} ergue seu braço mesmo assim. A turma pede outra rodada.'},
      {label: 'Aceitar o prêmio em silêncio', gold: 3, opinion: -6, result: 'O juiz entrega a bolsa. {nome} apaga a marca do seu calcanhar com a ponta do pé.'},
      {label: 'Pedir uma revanche', skill: 'duel', xp: 1, chance: 45, opinion: 2, result: 'Desta vez você vence com os dois pés bem no centro.', miss: 'Na primeira finta, você pisa além da linha. A turma inteira vê.'}
    ]
  },
  {
    id: 'golpe-esquecido', rarity: 'uncommon', activity: 'duel', scene: 'yard', minAge: 8, title: 'O passo esquecido',
    text: '{nome} esquece o último passo da demonstração. A primeira fila começa a rir. Você ainda está com o bastão no ar.',
    choices: [
      {label: 'Fingir que errei também', opinion: 4, result: 'A turma ri da dupla. De perto, você ouve um “obrigado”.'},
      {label: 'Terminar a sequência a sós', skill: 'duel', xp: 1, chance: 50, opinion: -3, result: 'A plateia aplaude. {nome} sai do círculo sem fazer a saudação.', miss: 'Você esquece o passo seguinte e precisa pedir ajuda à mestra.'},
      {label: 'Voltar um passo e dar o sinal', skill: 'duel', xp: 1, chance: 70, need: {skill: 'duel', level: 1}, opinion: 5, result: 'Os dois bastões tocam o chão ao mesmo tempo. A turma pede bis.'}
    ]
  },
  {
    id: 'fita-amarela', rarity: 'common', activity: 'duel', scene: 'yard', minAge: 8, title: 'A fita amarela',
    text: 'Seu time já está completo. {nome} chega para treinar com uma fita amarela, igual à sua. Ainda falta alguém na equipe rival.',
    choices: [
      {label: 'Trocar de equipe com {nome}', opinion: 4, result: 'Você recebe uma fita azul. Do lado amarelo, {nome} faz uma reverência.'},
      {label: 'Mandar {nome} para o outro time', opinion: -2, skill: 'command', xp: 1, chance: 30, result: 'O duelo começa. É difícil defender a bandeira de alguém que conhece todos os seus sinais.'},
      {label: 'Montar três equipes menores', skill: 'command', xp: 1, chance: 60, need: {skill: 'command', level: 1}, result: 'Agora há três bandeiras para defender. A mestra corre para buscar uma fita verde.'}
    ]
  },
  {
    id: 'palha-no-chao', rarity: 'common', activity: 'duel', scene: 'yard', minAge: 8, title: 'Rendição inesperada',
    text: 'Antes mesmo do primeiro golpe, o boneco de treino se dobra ao meio numa reverência perfeita.',
    choices: [
      {label: 'Retribuir a reverência', result: 'Bo anuncia o primeiro empate da turma contra um monte de palha.'},
      {label: 'Endireitar o boneco', result: 'O boneco fica em pé. A cabeça rola pelo pátio.'}
    ]
  },
  {
    id: 'tigela-lascada', rarity: 'uncommon', activity: 'cook', scene: 'kitchen', minAge: 8, title: 'A tigela lascada',
    text: 'A visita de honra pede a tigela azul. {nome} pede que você a guarde. É a última peça pintada pela avó.',
    choices: [
      {label: 'Guardar a tigela no armário', opinion: 5, result: 'A visita recebe uma tigela branca. {nome} embrulha a azul num pano macio.'},
      {label: 'Servir na tigela azul', opinion: -3, gold: 3, result: 'A visita elogia a pintura e deixa uma gorjeta. {nome} confere cada lasca na borda.'},
      {label: 'Pintar flores de molho no prato', skill: 'cook', xp: 1, chance: 65, need: {skill: 'cook', level: 1}, opinion: 3, result: 'A visita pede uma segunda flor para o pão. A tigela azul fica na prateleira.', miss: 'As pétalas se juntam numa poça. A visita pede uma colher.'}
    ]
  },
  {
    id: 'receita-dobrada', rarity: 'uncommon', activity: 'cook', scene: 'kitchen', minAge: 8, title: 'A receita dobrada',
    text: '{nome} emprestou uma receita com o pedido de não fazer cópias. A dona da pousada quer servir esses bolinhos na festa.',
    choices: [
      {label: 'Convidar {nome} para cozinhar', opinion: 5, skill: 'lead', xp: 1, chance: 20, result: 'A pousadeira abre a cozinha para vocês. A receita volta ao bolso de quem a escreveu.'},
      {label: 'Vender uma cópia', opinion: -8, gold: 7, result: 'A pousada anuncia os bolinhos na janela. {nome} pede a receita de volta.'},
      {label: 'Oferecer outra receita', skill: 'cook', xp: 1, chance: 40, gold: 4, result: 'A pousadeira experimenta sua versão com gengibre e faz uma encomenda.', miss: 'Ela prova uma ponta e devolve o prato. “Prefiro os de antes.”'}
    ]
  },
  {
    id: 'prato-vazio', rarity: 'common', activity: 'cook', scene: 'kitchen', minAge: 8, title: 'O lugar vazio',
    text: 'Você reservou o último pão para {nome}. Um aprendiz faminto aparece à porta. A cesta já está vazia.',
    choices: [
      {label: 'Cumprir a promessa', opinion: 3, result: '{nome} chega a tempo de comer o pão ainda quente. O aprendiz segue para o pomar.'},
      {label: 'Entregar o pão ao aprendiz', opinion: -3, result: 'O aprendiz come até a última migalha. Mais tarde, {nome} pergunta por que você não avisou.'},
      {label: 'Dividir e completar com caldo', skill: 'cook', xp: 1, chance: 35, result: 'Sobram duas tigelas vazias e uma discussão sobre quem vai lavá-las.'}
    ]
  },
  {
    id: 'nuvem-farinha', rarity: 'common', activity: 'cook', scene: 'kitchen', minAge: 8, title: 'Pegadas de farinha',
    text: 'Uma nuvem de farinha cobre a bancada. Quatro pegadas minúsculas atravessam a massa e somem atrás do pote de mel.',
    choices: [
      {label: 'Espiar atrás do pote', result: 'Um lagarto branco de farinha espirra e volta a ser verde.'},
      {label: 'Alisar a massa', result: 'Você passa o rolo. Quando olha de novo, há mais quatro pegadas.'}
    ]
  },
  {
    id: 'nomes-no-banco', rarity: 'common', activity: 'build', scene: 'yard', minAge: 8, title: 'Dois nomes no banco',
    text: 'Só há espaço para uma assinatura no banco que você e {nome} montaram. Amanhã ele vai para o salão.',
    choices: [
      {label: 'Oferecer o espaço a {nome}', opinion: 5, result: '{nome} grava uma letra bem pequena e deixa o resto para você.'},
      {label: 'Assinar e cobrar pelo banco', gold: 5, opinion: -5, result: 'A oficina paga pela peça. {nome} recolhe as ferramentas sem dizer palavra.'},
      {label: 'Entalhar as duas iniciais', skill: 'build', xp: 1, chance: 65, opinion: 3, need: {skill: 'build', level: 1}, result: 'As letras dividem o mesmo traço. O banco ganha a primeira marca da dupla.', miss: 'As letras parecem uma garça torta. Vocês decidem adotar a garça.'}
    ]
  },
  {
    id: 'tabua-de-cedro', rarity: 'uncommon', activity: 'build', scene: 'forest', minAge: 8, title: 'A última tábua',
    text: 'Você marcou a última tábua de cedro para fazer um carrinho. {nome} quer usá-la para consertar a ponte do jardim.',
    choices: [
      {label: 'Ceder a madeira para a ponte', opinion: 4, result: '{nome} conserta a passagem. O primeiro a testar a tábua é um gato.'},
      {label: 'Fazer meu carrinho', opinion: -2, skill: 'build', xp: 1, chance: 40, result: 'As rodas giram bem. Ao chegar à ponte, você precisa dar meia-volta.'},
      {label: 'Fazer rodas com as sobras', opinion: 3, skill: 'build', xp: 1, chance: 55, result: 'O carrinho cruza a ponte nova com quatro rodas de cedro.', miss: 'A ponte fica pronta, mas o carrinho só sabe andar em círculos.'}
    ]
  },
  {
    id: 'chave-da-oficina', rarity: 'uncommon', activity: 'build', scene: 'yard', minAge: 8, title: 'A chave da oficina',
    text: 'Você encontra a chave da oficina no chão. {nome} perdeu a chave e pede que você a devolva sem contar a ninguém.',
    choices: [
      {label: 'Pendurar a chave de volta', opinion: 4, result: 'A chave volta ao gancho. {nome} respira fundo e confere os bolsos outra vez.'},
      {label: 'Contar ao mestre da oficina', opinion: -4, gold: 2, result: 'O mestre paga pela busca. {nome} agora precisa conferir as chaves de toda a Casa.'},
      {label: 'Fazer um chaveiro de madeira', opinion: 2, skill: 'build', xp: 1, chance: 45, result: 'O peixe de madeira é grande demais para cair pelo buraco no bolso.'}
    ]
  },
  {
    id: 'janela-torta', rarity: 'common', activity: 'build', scene: 'yard', minAge: 8, title: 'A janela torta',
    text: 'Pela janela de papel que você acabou de montar, o pico da montanha parece usar um chapéu de nuvens.',
    choices: [
      {label: 'Chamar a turma para ver', result: 'Quando todos chegam, o chapéu já virou um bigode.'},
      {label: 'Apreciar a vista em silêncio', result: 'O vento leva o chapéu de uma montanha para outra.'}
    ]
  }
);

// Uma relação estabelecida também pode voltar à cena, sem novo sorteio de opinião.
JadeStories.push(
  {id:'capa', rarity: 'uncommon',minAge:8,bond:'Amizade',scene:'forest',title:'Uma capa para dois',
    text:'A chuva engrossa. {nome} atravessou o pátio para trazer sua capa, mas agora precisa voltar até a ponte.',
    choices:[
      {label:'Voltar junto debaixo da capa',opinion:4,result:'Com quatro pés e uma capa só, vocês chegam à ponte aos tropeços, rindo.'},
      {label:'Oferecer a capa e correr',skill:'duel',xp:1,chance:25,result:'Você salta as poças. Na última, perde uma sandália. {nome} volta para buscá-la.'},
      {label:'Guardar a capa só para mim',opinion:-8,result:'Do outro lado da ponte, {nome} torce as mangas em silêncio.'}
    ]},
  {id:'desagravo', rarity: 'uncommon',minAge:8,bond:'Rivalidade',scene:'hall',title:'Um nome a menos',
    text:'Seu nome sumiu da lista da festa. {nome} ainda tem tinta na ponta dos dedos. O salão inteiro está ouvindo.',
    choices:[
      {label:'Pedir uma trégua em particular',opinion:9,result:'Quando você volta, há dois lugares na ponta da mesa. É um começo.'},
      {label:'Sair sem dizer nada',result:'Lá fora, os músicos ensaiam. Você ouve o primeiro número antes de todos.'},
      {label:'Propor uma mesa sem lugares marcados',need:{skill:'lead',level:1},skill:'lead',chance:50,xp:1,opinion:3,result:'A primeira pessoa a se sentar ao seu lado é {nome}.'}
    ]}
);

// Cada atividade tem cenas das três raridades mesmo sem ninguém livre na Casa.
// Os encontros com {nome} acrescentam dilemas sociais quando há companhia.
JadeStories.push(
  {
    id:'cesto-lontra', activity:'fish', rarity:'uncommon', minAge:8, scene:'river', title:'A sócia de bigodes',
    text:'Uma lontra deixou uma concha no seu cesto e levou uma truta. Agora ela voltou com outra concha.',
    choices:[
      {label:'Aceitar a troca',qi:4,result:'Por dentro, as duas conchas têm a mesma espiral azul. A lontra abre a boca, satisfeita.'},
      {label:'Observar onde ela mergulha',skill:'fish',xp:1,chance:40,food:4,result:'Sob um tronco caído, uma dúzia de peixes aguarda a vez de passar.'},
      {label:'Oferecer uma isca em troca',need:{skill:'fish',level:1},skill:'fish',xp:2,chance:65,food:7,result:'A lontra leva a isca até a correnteza. Um cardume inteiro vem atrás dela.',miss:'A lontra leva a isca, a truta e, por precaução, as duas conchas.'}
    ]
  },
  {
    id:'sino-submerso', activity:'fish', rarity:'rare', minAge:8, scene:'river', title:'Um sino no fundo do rio',
    text:'A linha vibra. Sob a água, um sino de bronze toca sozinho. Um cardume de peixes prateados entra e sai pela boca do sino.',
    choices:[
      {label:'Seguir o ritmo com a vara',skill:'fish',xp:2,chance:45,food:10,result:'A cada badalada, um peixe salta direto para o seu cesto.'},
      {label:'Soltar a linha e escutar',qi:12,result:'O sino se cala. A nota mais grave continua vibrando em seu peito.'},
      {label:'Passar a linha pela argola',need:{skill:'fish',level:2},skill:'fish',xp:3,chance:70,qi:20,result:'O sino sobe e vira uma concha de jade. O rio inteiro fica em silêncio.',miss:'A argola se abre e o sino desce até onde a luz não chega.'}
    ]
  },
  {
    id:'brasas', activity:'cook', rarity:'common', minAge:8, scene:'kitchen', title:'A crosta de arroz',
    text:'O arroz grudou no fundo da panela. Há uma fila de gente esperando a parte crocante.',
    choices:[
      {label:'Repartir em lascas',food:2,result:'As lascas estalam tão alto que o gato se esconde.'},
      {label:'Virar a crosta inteira num prato',skill:'cook',xp:1,chance:35,result:'Por um instante, você segura uma lua dourada. Todo mundo bate palmas.'}
    ]
  },
  {
    id:'pessego', activity:'cook', rarity:'rare', minAge:8, scene:'kitchen', title:'O pêssego de inverno',
    text:'Uma viajante traz um pêssego coberto de geada. Cada vez que a faca toca a fruta, o vapor da cozinha vira neve.',
    choices:[
      {label:'Servir fatias bem finas',food:12,result:'O pêssego rende uma fatia para cada pessoa. Até a viajante pede mais.'},
      {label:'Devolver o caroço à viajante',qi:10,result:'Ela abre o caroço. Lá dentro há uma flor minúscula, ainda gelada.'},
      {label:'Preparar uma compota de neve',need:{skill:'cook',level:2},skill:'cook',xp:3,chance:75,food:18,qi:8,result:'Ao abrir o primeiro pote, você sente o perfume de um pomar em flor.',miss:'O gelo derrete num piscar de olhos. Sobra apenas uma calda rala.'}
    ]
  },
  {
    id:'terceiro-golpe', activity:'duel', rarity:'rare', minAge:8, scene:'yard', title:'O terceiro golpe',
    text:'Uma espadachim de passagem oferece uma aula. Ela dá dois golpes no ar. O terceiro corta uma folha atrás de você, com a espada já na bainha.',
    choices:[
      {label:'Pedir outra demonstração',skill:'duel',xp:2,chance:50,result:'Desta vez você vê o movimento do pulso. A folha demora a perceber que foi cortada.'},
      {label:'Procurar a folha',qi:12,result:'As duas metades ainda flutuam juntas. Você as guarda entre as páginas do diário.'},
      {label:'Repetir a sequência com bambu',skill:'duel',xp:3,chance:75,need:{skill:'duel',level:2},qi:15,result:'A espadachim apanha as duas metades de uma pétala e faz uma reverência.',miss:'O bambu assovia. A pétala pousa inteira sobre seu nariz.'}
    ]
  },
  {
    id:'caixa-pes', activity:'build', rarity:'common', minAge:8, scene:'yard', title:'O baú manco',
    text:'Três pés do baú encostam no chão. O quarto bate nas tábuas sempre que alguém abre a tampa.',
    choices:[
      {label:'Ajustar um calço de madeira',skill:'build',xp:1,chance:35,gold:2,result:'O baú se aquieta. Ao arrastá-lo, você acha duas moedas na fresta.'},
      {label:'Virar o baú de lado',result:'Agora ele balança na outra direção. O gato aprova.'}
    ]
  },
  {
    id:'roda-carro', activity:'build', rarity:'common', minAge:8, scene:'village', title:'Uma roda barulhenta',
    text:'A roda do carrinho de frutas chia tanto que os fregueses já sabem quando o vendedor se aproxima.',
    choices:[
      {label:'Lubrificar o eixo',gold:3,result:'O vendedor paga pelo conserto. Na esquina, precisa anunciar as frutas pela primeira vez.'},
      {label:'Instalar um sino no carrinho',skill:'build',xp:1,chance:30,result:'O sino toca a cada volta da roda. Os fregueses reconhecem o novo som.'}
    ]
  },
  {
    id:'balsa-em-duas', activity:'build', rarity:'uncommon', minAge:8, scene:'river', title:'A balsa partida',
    text:'A balsa de bambu se abriu no meio. De um lado do rio há um cesto de cordas. Do outro, o barqueiro segura as duas metades.',
    choices:[
      {label:'Lançar a corda com uma pedra',skill:'build',xp:1,chance:40,gold:5,result:'A ponta da corda cai na água. O barqueiro a pesca com o remo e paga pela ajuda.'},
      {label:'Pedir ajuda na ponte',skill:'lead',xp:1,chance:20,result:'O padeiro e o peixeiro puxam juntos. Agora os dois querem ser os primeiros a embarcar.'},
      {label:'Trançar uma esteira de ligação',skill:'build',xp:2,chance:65,need:{skill:'build',level:1},gold:9,result:'O barqueiro atravessa em pé sobre a emenda. Já quer outra esteira de reserva.',miss:'A esteira desmancha. Os bambus vão dar na mesma margem.'}
    ]
  },
  {
    id:'templo-sem-prego', activity:'build', rarity:'rare', minAge:8, scene:'forest', title:'Um templo sem pregos',
    text:'Dentro de uma viga oca há a miniatura de um templo. Uma coluna solta revela que tudo se sustenta por encaixes.',
    choices:[
      {label:'Estudar a coluna',skill:'build',xp:2,chance:50,qi:5,result:'O encaixe tem a forma de uma cauda de andorinha. Você o desenha no diário.'},
      {label:'Levar a peça ao santuário',gold:15,result:'O guardião abre um nicho vazio. O nome do templo já está gravado na pedra.'},
      {label:'Recolocar a coluna',skill:'build',xp:3,chance:70,need:{skill:'build',level:2},gold:20,qi:8,result:'Quando a coluna encaixa, as portas se abrem. Um minúsculo cofre desliza para fora.',miss:'O telhado inclina para a esquerda. Você guarda a coluna para tentar outro dia.'}
    ]
  }
);

JadeStories.push(
  {
    id:'ordem-fala', activity:'lead', rarity:'common', minAge:12, scene:'hall', title:'Quem fala primeiro?',
    text:'Duas pessoas começam a falar ao mesmo tempo. Ambas param, fazem uma reverência e começam de novo.',
    choices:[
      {label:'Passar o leque a quem vai falar',skill:'lead',xp:1,chance:35,result:'A reunião prossegue. O último a falar esquece de devolver o leque.'},
      {label:'Esperar que se entendam',result:'Na quarta reverência, os dois caem na risada.'}
    ]
  },
  {
    id:'vassouras', activity:'lead', rarity:'common', minAge:12, scene:'yard', title:'Doze mãos e uma vassoura',
    text:'Você reuniu seis voluntários para limpar o pátio. Alguém trancou o depósito das vassouras.',
    choices:[
      {label:'Dividir o trabalho por etapas',skill:'lead',xp:1,chance:30,result:'Três juntam as folhas, dois carregam os cestos e um varre o caminho.'},
      {label:'Fazer vassouras de galhos',skill:'build',xp:1,chance:25,result:'Sobram galhos para uma vassoura pequena. A criança da portaria leva de presente.'}
    ]
  },
  {
    id:'anuncio', activity:'lead', rarity:'common', minAge:12, scene:'village', title:'O aviso de cabeça para baixo',
    text:'A fila para ler seu aviso já chega à esquina. O papel foi pendurado de cabeça para baixo.',
    choices:[
      {label:'Subir no banco e ler em voz alta',skill:'lead',xp:1,chance:25,result:'Todos ouvem o recado. Da última fileira, pedem que você anuncie também o cardápio.'},
      {label:'Virar o papel e sair de fininho',result:'O primeiro da fila continua com o pescoço torto por um bom tempo.'}
    ]
  },
  {
    id:'vez-da-ponte', activity:'lead', rarity:'uncommon', minAge:12, scene:'river', title:'Uma ponte, duas filas',
    text:'Dois cortejos querem cruzar a ponte estreita. Em uma margem há tambores, na outra há flautas. Ninguém escuta suas instruções.',
    choices:[
      {label:'Usar um lenço para dar os sinais',skill:'command',xp:1,chance:40,result:'Os músicos obedecem ao lenço. Por engano, os dançarinos também.'},
      {label:'Pedir uma canção em conjunto',skill:'lead',xp:1,chance:45,gold:5,result:'Um grupo acompanha o outro até a praça. O público atira moedas para você.'},
      {label:'Conduzir os grupos em pares',need:{skill:'lead',level:1},skill:'lead',xp:2,chance:60,qi:6,result:'Cada flautista ganha um parceiro de tambor. A música continua até a outra margem.',miss:'O primeiro par para no meio para discutir o ritmo.'}
    ]
  },
  {
    id:'voto-secreto', activity:'lead', rarity:'uncommon', minAge:12, scene:'hall', title:'A pedra que falta',
    text:'Na votação para escolher o novo pomar, faltou uma pedra. Uma voz baixinha diz que nenhuma das terras tem água.',
    choices:[
      {label:'Dar a palavra a quem se absteve',skill:'lead',xp:1,chance:45,result:'A sala se inclina para ouvir. Um mapa desenhado na poeira mostra o antigo canal.'},
      {label:'Ir conferir o terreno',skill:'build',xp:1,chance:35,food:4,result:'A vala está cheia de raízes de lótus. Pelo menos o jantar está resolvido.'}
    ]
  },
  {
    id:'carta-aberta', activity:'lead', rarity:'common', minAge:12, scene:'hall', title:'A carta aberta',
    text:'{nome} quer fazer uma queixa ao conselho, mas perde a voz diante da mesa cheia. A carta acaba em suas mãos.',
    choices:[
      {label:'Ler apenas o trecho marcado',opinion:5,result:'Ao ouvir a própria frase, {nome} toma coragem para terminar.'},
      {label:'Contar a história toda',opinion:-4,skill:'lead',xp:1,chance:30,result:'Os conselheiros fazem perguntas. {nome} dobra a carta e vai embora.'},
      {label:'Pedir uma conversa reservada',opinion:3,skill:'lead',xp:1,chance:20,result:'O conselho esvazia o salão. Sobram três cadeiras e um bule de chá.'}
    ]
  },
  {
    id:'selo-de-barro', activity:'lead', rarity:'rare', minAge:12, scene:'hall', title:'O selo de barro',
    text:'Os representantes de duas Casas rivais deixam seus selos sobre a mesa. Aceitarão que você decida o destino do celeiro da fronteira.',
    choices:[
      {label:'Abrir as portas para a vila',food:15,result:'A primeira família leva trigo. A última deixa sementes para a próxima colheita.'},
      {label:'Pedir um guardião de cada Casa',skill:'lead',xp:2,chance:55,result:'Cada guardião recebe metade da chave. Para abrir o celeiro, precisam conversar.'},
      {label:'Escrever um acordo de partilha',need:{skill:'lead',level:2},skill:'lead',xp:3,chance:75,gold:18,food:9,result:'Os dois selos cabem no mesmo pedaço de barro. Cada Casa envia sua parte do primeiro lote.',miss:'As duas Casas exigem a primeira assinatura. Falta espaço no barro.'}
    ]
  },
  {
    id:'estandarte-branco', activity:'lead', rarity:'rare', minAge:12, scene:'yard', title:'A bandeira sem brasão',
    text:'Uma multidão chega com uma bandeira branca. Quer que você pinte o símbolo da vila. Só {nome} conhece o desenho antigo.',
    choices:[
      {label:'Entregar o pincel a {nome}',opinion:12,result:'Uma garça aparece sobre as ondas. Da primeira fila, uma senhora começa a cantar.'},
      {label:'Desenhar um símbolo novo',opinion:-5,gold:14,result:'O conselho compra o desenho. {nome} recolhe a tinta e guarda o velho brasão.'},
      {label:'Pintar a garça a quatro mãos',opinion:8,skill:'lead',xp:2,chance:60,result:'Você pinta a água. {nome} estende as asas da garça até as bordas da bandeira.'}
    ]
  }
);

JadeStories.push(
  {
    id:'ordem-eco', activity:'command', rarity:'common', minAge:12, scene:'yard', title:'A ordem que voltou',
    text:'Você dá a ordem de marcha. O eco devolve a última sílaba e a fileira de trás dá um passo a mais.',
    choices:[
      {label:'Marcar a cadência com palmas',skill:'command',xp:1,chance:30,result:'A tropa cruza o pátio no mesmo passo. O eco vem por último.'},
      {label:'Mandar todos descansar',result:'O eco concorda. Ninguém se levanta para conferir.'}
    ]
  },
  {
    id:'turno-portao', activity:'command', rarity:'common', minAge:12, scene:'village', title:'Duas sentinelas',
    text:'O portão leste ficou com duas sentinelas e o oeste, com um cachorro. A escala tem uma mancha de chá.',
    choices:[
      {label:'Refazer a escala com desenhos',skill:'command',xp:1,chance:35,result:'Nasce um sol no portão leste e uma lua no oeste. O cachorro ganha os dois turnos.'},
      {label:'Acompanhar a troca de posto',skill:'lead',xp:1,chance:20,result:'No caminho você descobre de quem era o chá.'}
    ]
  },
  {
    id:'mapa-areia', activity:'command', rarity:'common', minAge:12, scene:'yard', title:'Um rio fora do lugar',
    text:'No mapa de areia, uma goteira desviou o rio para dentro do seu acampamento.',
    choices:[
      {label:'Levar o acampamento para a colina',skill:'command',xp:1,chance:30,result:'Na goteira seguinte, as barracas de papel ficam secas.'},
      {label:'Desenhar peixes na areia',result:'O instrutor acrescenta um barquinho e encerra o exercício.'}
    ]
  },
  {
    id:'lacos-patrulha', activity:'command', rarity:'common', minAge:12, scene:'forest', title:'O último da fila',
    text:'A patrulha volta do treino. {nome} chega por último, puxando um carrinho com as mochilas dos outros.',
    choices:[
      {label:'Reconhecer a ajuda diante da tropa',opinion:5,result:'Na próxima saída, três pessoas se oferecem para puxar o carrinho.'},
      {label:'Cobrar pontualidade',opinion:-5,skill:'command',xp:1,chance:30,result:'{nome} entrega as alças do carrinho a você. As mochilas pesam mais do que parecia.'}
    ]
  },
  {
    id:'ponte-falsa', activity:'command', rarity:'uncommon', minAge:12, scene:'river', title:'A ponte de papel',
    text:'Na simulação de cerco, só pode atravessar quem conservar seca uma tira de papel. O vento muda e começa a chover.',
    choices:[
      {label:'Proteger os papéis dentro das botas',skill:'command',xp:1,chance:40,result:'Os papéis chegam quase secos. Os juízes resolvem não cheirá-los.'},
      {label:'Fazer tubos de bambu',skill:'build',xp:1,chance:35,result:'A outra equipe pede o material emprestado para voltar.'},
      {label:'Avançar sob os escudos',need:{skill:'command',level:1},skill:'command',xp:2,chance:65,qi:7,result:'A formação atravessa inteira. Nem uma gota de tinta escorre.',miss:'Um escudo se inclina. A última tira de papel vira um borrão azul.'}
    ]
  },
  {
    id:'dois-tambores', activity:'command', rarity:'uncommon', minAge:12, scene:'forest', title:'Dois tambores',
    text:'Do outro lado da mata, um tambor manda avançar. O tambor do seu grupo está guardado aos seus pés.',
    choices:[
      {label:'Mandar um batedor conferir',skill:'command',xp:1,chance:45,result:'Ele volta com um pica-pau no encalço. A ave ainda insiste em avançar.'},
      {label:'Responder com o sinal de pausa',result:'O som se cala. Duas pinhas caem perto do seu pé.'}
    ]
  },
  {
    id:'miniaturas', activity:'command', rarity:'rare', minAge:12, scene:'hall', title:'Os soldados de argila',
    text:'Na mesa do antigo marechal, as miniaturas marcham sozinhas. Um cavaleiro de argila ergue a bandeira e aguarda sua ordem.',
    choices:[
      {label:'Mandar a tropa voltar para casa',qi:14,result:'As miniaturas deixam as armas no campo e se reúnem em volta de pequenas fogueiras.'},
      {label:'Estudar a formação',skill:'command',xp:2,chance:55,result:'A cavalaria abre espaço para os arqueiros. Você grava o desenho na memória.'},
      {label:'Ordenar uma retirada em arco',need:{skill:'command',level:2},skill:'command',xp:3,chance:70,qi:18,result:'O arco se fecha em volta da bandeira inimiga. O marechal de argila lhe faz uma saudação.',miss:'O cavaleiro hesita. Antes que você repita a ordem, ele volta a ser só argila.'}
    ]
  }
);

JadeStories.push(
  {
    id:'folha-nariz', activity:'qi', rarity:'common', minAge:12, scene:'forest', title:'Um peso no nariz',
    text:'No meio da meditação, algo pousa em seu nariz. Você sente seis pés fazendo cócegas.',
    choices:[
      {label:'Manter a respiração calma',skill:'qi',xp:1,chance:35,qi:2,result:'Uma joaninha abre as asas. Por um instante você sente o vento antes que ela voe.'},
      {label:'Abrir um olho',result:'A joaninha também parece estar olhando para você.'}
    ]
  },
  {
    id:'agua-bacia', activity:'qi', rarity:'common', minAge:12, scene:'hall', title:'Água parada',
    text:'O mestre manda aquietar a água de uma bacia sem tocá-la. O assoalho treme a cada passo lá fora.',
    choices:[
      {label:'Seguir o movimento das ondas',skill:'qi',xp:1,chance:30,result:'Por um breve momento, o teto inteiro se reflete na água.'},
      {label:'Pedir silêncio no corredor',skill:'lead',xp:1,chance:20,result:'A turma passa na ponta dos pés. Um gato atravessa correndo.'}
    ]
  },
  {
    id:'incenso', activity:'qi', rarity:'common', minAge:12, scene:'hall', title:'O desenho da fumaça',
    text:'O incenso traça um círculo perfeito. A corrente de ar junto à porta desfaz o desenho.',
    choices:[
      {label:'Soprar um segundo círculo',skill:'qi',xp:1,chance:25,qi:3,result:'Uma espiral se enrola no seu dedo antes de sumir.'},
      {label:'Observar a fumaça se desfazer',result:'Quando o incenso acaba, o salão cheira a pinheiro.'}
    ]
  },
  {
    id:'silencio-a-dois', activity:'qi', rarity:'common', minAge:12, scene:'forest', title:'Silêncio a dois',
    text:'{nome} senta ao seu lado para meditar. A cada tentativa de ficar em silêncio, surge uma nova pergunta.',
    choices:[
      {label:'Responder com paciência',opinion:5,result:'A última pergunta fica pela metade. {nome} finalmente fechou os olhos.'},
      {label:'Mudar para um lugar mais quieto',opinion:-2,skill:'qi',xp:1,chance:35,result:'Você encontra uma pedra junto ao riacho. Dali, só ouve a correnteza.'}
    ]
  },
  {
    id:'bambu-canta', activity:'qi', rarity:'uncommon', minAge:12, scene:'forest', title:'O bambu que canta',
    text:'Quando você solta o ar, um bambu responde com uma nota grave. Na terceira vez, ele toca antes de você.',
    choices:[
      {label:'Imitar a nota',skill:'qi',xp:1,chance:45,qi:4,result:'Uma segunda nota se junta à primeira. O bosque parece respirar.'},
      {label:'Examinar o caule',skill:'build',xp:1,chance:30,result:'Três furos no bambu formam uma flauta ainda presa ao chão.'},
      {label:'Sustentar as duas notas',need:{skill:'qi',level:1},skill:'qi',xp:2,chance:65,qi:9,result:'Até as folhas na trilha se erguem ao mesmo tempo.',miss:'Sua voz falha. O bambu termina a canção sozinho.'}
    ]
  },
  {
    id:'passos-lago', activity:'qi', rarity:'uncommon', minAge:12, scene:'river', title:'Pegadas na água',
    text:'Seus olhos estão fechados, mas você vê cada passo de alguém caminhando sobre o lago.',
    choices:[
      {label:'Acompanhar os passos em silêncio',skill:'qi',xp:1,chance:45,qi:5,result:'As pegadas chegam à margem. Um par de sandálias seca ao seu lado.'},
      {label:'Abrir os olhos',result:'Uma fileira de patos passa diante de você, em perfeita ordem.'}
    ]
  },
  {
    id:'segunda-lua', activity:'qi', rarity:'rare', minAge:12, scene:'river', title:'A segunda lua',
    text:'Quando a superfície do lago se aquieta, duas luas aparecem sob a água. Uma delas abre o olho.',
    choices:[
      {label:'Fazer uma reverência',qi:16,result:'Uma tartaruga imensa ergue a cabeça e responde com outra reverência.'},
      {label:'Contar os anéis do casco',skill:'qi',xp:2,chance:50,result:'Você perde a conta. Cada anel guarda o reflexo de uma primavera diferente.'},
      {label:'Respirar no ritmo da tartaruga',need:{skill:'qi',level:2},skill:'qi',xp:3,chance:70,qi:24,result:'Entre duas respirações, você ouve o rio inteiro nascer na montanha.',miss:'A tartaruga continua sem soltar o ar. Você desiste antes dela.'}
    ]
  }
);

JadeStories.push(
  {
    id:'moeda-furada', activity:'trade', rarity:'common', minAge:12, scene:'village', title:'A moeda furada',
    text:'A última moeda do freguês tem um furo em forma de estrela. O vizinho da banca a observa com interesse.',
    choices:[
      {label:'Perguntar quanto ele oferece',skill:'trade',xp:1,chance:35,gold:3,result:'Era a estrela que faltava para completar o colar da filha dele.'},
      {label:'Devolver a moeda como lembrança',result:'O freguês olha a estrela contra o sol e a guarda no bolso.'}
    ]
  },
  {
    id:'troca-cha', activity:'trade', rarity:'common', minAge:12, scene:'village', title:'Chá por pão',
    text:'A padeira quer chá. O vendedor de chá só aceita frutas. A quitandeira está com fome.',
    choices:[
      {label:'Organizar uma troca entre os três',skill:'trade',xp:1,chance:35,food:3,result:'O pão circula entre as bancas. Você recebe a ponta ainda quente.'},
      {label:'Sentar com a quitandeira',result:'Vocês passam um bom tempo imaginando o recheio do pão.'}
    ]
  },
  {
    id:'peso-sacola', activity:'trade', rarity:'common', minAge:12, scene:'village', title:'O peso do embrulho',
    text:'Um comprador pergunta se também está pagando pelo peso das folhas que embrulham o chá.',
    choices:[
      {label:'Pesar as folhas à parte',skill:'trade',xp:1,chance:25,gold:2,result:'Ele confere a conta com cuidado e encomenda outro pacote.'},
      {label:'Oferecer as folhas de presente',result:'O comprador agradece. Era o embrulho que ele queria desde o começo.'}
    ]
  },
  {
    id:'lucro-seda', activity:'trade', rarity:'common', minAge:12, scene:'village', title:'O fiado da seda',
    text:'{nome} encomendou um retalho de seda e esqueceu a bolsa em casa. Uma costureira oferece o dobro pela peça.',
    choices:[
      {label:'Honrar a encomenda',opinion:5,result:'{nome} volta com o pagamento e um desenho do que pretende costurar.'},
      {label:'Vender à costureira',opinion:-6,gold:6,result:'A costureira leva o retalho. {nome} volta e encontra a prateleira vazia.'},
      {label:'Procurar outra peça no depósito',opinion:2,skill:'trade',xp:1,chance:45,gold:4,result:'O segundo retalho tem exatamente a cor que a costureira procurava.',miss:'O depósito só tem linho. Pelo menos a encomenda está guardada.'}
    ]
  },
  {
    id:'balanca-bambu', activity:'trade', rarity:'uncommon', minAge:12, scene:'village', title:'Uma balança teimosa',
    text:'Duas bancas usam a mesma balança. Na de cima, um saco de arroz pesa mais. Na de baixo, sempre pesa menos.',
    choices:[
      {label:'Conferir o peso em terreno plano',skill:'trade',xp:1,chance:40,gold:4,result:'No meio da praça a conta fecha. Os dois vendedores dividem o aluguel de uma banca ali.'},
      {label:'Examinar a base de madeira',skill:'build',xp:1,chance:35,result:'O pé da balança tem uma pedra presa na sola. O dono procura um martelo.'}
    ]
  },
  {
    id:'lote-sem-nome', activity:'trade', rarity:'uncommon', minAge:12, scene:'river', title:'Uma carga sem dono',
    text:'A chuva apagou as etiquetas de seis caixas no cais. Os mercadores oferecem uma comissão a quem separar as entregas.',
    choices:[
      {label:'Reconhecer os chás pelo aroma',skill:'cook',xp:1,chance:40,gold:5,result:'Você identifica três caixas de jasmim. As outras cheiram a peixe.'},
      {label:'Comparar os nós das cordas',skill:'trade',xp:1,chance:45,result:'Cada barqueiro reconhece o próprio nó e recupera sua carga.'},
      {label:'Conferir os selos de embarque',need:{skill:'trade',level:1},skill:'trade',xp:2,chance:65,gold:12,result:'Os seis recibos batem. Seu nome entra no livro das encomendas.',miss:'O último carimbo borrou. A comissão terá de esperar.'}
    ]
  },
  {
    id:'leilao-vento', activity:'trade', rarity:'rare', minAge:12, scene:'village', title:'O leilão do vento',
    text:'Um viajante oferece um frasco de vento do norte em troca do seu melhor argumento de venda. Um barqueiro na plateia já prepara a vela.',
    choices:[
      {label:'Vender a promessa de uma boa viagem',skill:'trade',xp:2,chance:50,gold:12,result:'O barqueiro compra a ideia e o frasco. A vela infla assim que a rolha sai.'},
      {label:'Oferecer o vento a quem está parado no cais',qi:12,result:'Os barcos partem juntos. Uma brisa permanece em sua palma.'},
      {label:'Vender uma rajada por barco',need:{skill:'trade',level:2},skill:'trade',xp:3,chance:70,gold:28,result:'Você abre e fecha o frasco seis vezes. Na sétima, só sai um assobio.',miss:'A rolha salta na primeira tentativa. Todos partem de graça.'}
    ]
  }
);

// Convites de quem está livre e escolheu o mesmo ofício.
JadeStories.push(
  {
    id:'junto-fish', company:true, activity:'fish', rarity:'common', minAge:8, scene:'river', title:'Lugar na margem',
    text:'{nome} chega com uma vara no ombro e um pote de grilos. “Cabe mais uma linha aí?”',
    choices:[
      {label:'Pescar juntos',join:true,opinion:4,skill:'fish',xp:1,chance:20,result:'Vocês lançam as linhas lado a lado. As duas boias afundam de uma vez. É o mesmo peixe!'},
      {label:'Pedir um pouco de sossego',result:'{nome} acena e segue até a curva do rio.'}
    ]
  },
  {
    id:'junto-duel', company:true, activity:'duel', rarity:'common', minAge:8, scene:'yard', title:'Uma folha no ombro',
    text:'{nome} equilibra uma folha no ombro. “Vamos treinar? Vence quem derrubar a folha do outro primeiro.”',
    choices:[
      {label:'Aceitar o treino em dupla',join:true,opinion:3,skill:'duel',xp:1,chance:25,result:'Vocês dão três voltas no pátio, pé ante pé. Uma rajada de vento vence a primeira rodada.'},
      {label:'Continuar praticando os passos',result:'{nome} deixa uma folha na sua mão para a próxima vez.'}
    ]
  },
  {
    id:'junto-cook', company:true, activity:'cook', rarity:'common', minAge:8, scene:'kitchen', title:'Trouxinhas de massa',
    text:'{nome} traz uma tigela de recheio. “Se você abrir a massa, eu fecho as trouxinhas. Que tal?”',
    choices:[
      {label:'Dividir o trabalho',join:true,opinion:4,skill:'cook',xp:1,chance:20,result:'Nas suas mãos, a massa vira discos finos. Nas de {nome}, surgem coelhinhos de orelhas compridas.'},
      {label:'Agradecer e treinar as dobras',result:'{nome} cobre o recheio com um pano úmido e deixa você praticar.'}
    ]
  },
  {
    id:'junto-build', company:true, activity:'build', rarity:'common', minAge:8, scene:'forest', title:'A outra ponta',
    text:'A vara de bambu escapa toda vez que você tenta curvá-la. {nome} se aproxima. “Quer que eu segure a ponta?”',
    choices:[
      {label:'Montar o arco em dupla',join:true,opinion:4,skill:'build',xp:1,chance:20,result:'{nome} firma uma ponta e você amarra a outra. O primeiro arco do caramanchão fica de pé.'},
      {label:'Agradecer e tentar com uma corda',result:'{nome} dá espaço. Com uma volta de corda no tronco, o bambu fica no lugar.'}
    ]
  },
  {
    id:'junto-lead', company:true, activity:'lead', rarity:'common', minAge:12, scene:'hall', title:'Do fundo do salão',
    text:'Lá do fundo, {nome} põe a mão na orelha. “Daqui só ouvi metade do discurso. Ensaiamos juntos?”',
    choices:[
      {label:'Revezar o lugar de quem fala',join:true,opinion:3,skill:'lead',xp:1,chance:25,result:'No fundo do salão, você ouve cada palavra de {nome}. O truque é fazer uma pausa antes do eco.'},
      {label:'Pedir tempo para rever o texto',result:'{nome} sai na ponta dos pés. Você corta três linhas da abertura.'}
    ]
  },
  {
    id:'junto-command', company:true, activity:'command', rarity:'common', minAge:12, scene:'yard', title:'Sem dar um pio',
    text:'{nome} aponta para duas fileiras de recrutas. “Cada um comanda uma ala. Vamos tentar trocar as posições só com gestos?”',
    choices:[
      {label:'Combinar os sinais e ensaiar',join:true,opinion:3,skill:'command',xp:1,chance:25,result:'As alas se cruzam sem um esbarrão. {nome} bate palmas em silêncio.'},
      {label:'Deixar a manobra para outro dia',result:'{nome} guarda os sinais para a próxima aula. Você retoma a marcha.'}
    ]
  },
  {
    id:'junto-qi', company:true, activity:'qi', rarity:'common', minAge:12, scene:'forest', title:'À sombra do cedro',
    text:'{nome} desenrola uma esteira perto do cedro. “Posso meditar aqui com você? Dizem que dá para ouvir a seiva subir.”',
    choices:[
      {label:'Abrir espaço entre as raízes',join:true,opinion:4,skill:'qi',xp:1,chance:20,result:'Vocês encostam o ouvido no tronco. Algo corre por dentro da árvore. No alto, um esquilo espirra.'},
      {label:'Pedir silêncio e privacidade',result:'{nome} leva a esteira até o pinheiro vizinho. Um graveto estala e o bosque se aquieta.'}
    ]
  },
  {
    id:'junto-trade', company:true, activity:'trade', rarity:'common', minAge:12, scene:'village', title:'Uma banca na feira',
    text:'{nome} chega com uma caixa de peras. “Posso dividir a banca? Eu chamo os fregueses e você cuida das contas.”',
    choices:[
      {label:'Juntar as mercadorias',join:true,opinion:4,skill:'trade',xp:1,chance:20,result:'A voz de {nome} alcança o outro lado da praça. Pela primeira vez você precisa virar a página do livro de vendas.'},
      {label:'Indicar uma banca livre',result:'{nome} agradece e abre a caixa de peras na banca ao lado.'}
    ]
  }
);

// Histórias do foco de aproximação. O alvo escolhido participa de cada cena.
JadeStories.push(
  {
    id:'laco-bule', social:true, rarity:'common', minAge:8, scene:'kitchen', title:'Chá forte demais',
    text:'{nome} prova o chá que acabou de preparar e faz uma careta. “Quis impressionar você. Acho que exagerei nas folhas.”',
    choices:[
      {label:'Dividir o chá e completar com água',opinion:4,result:'Um bule rende três. Ao fim do segundo, {nome} já perdeu a vergonha e conta como aprendeu a fazer chá.'},
      {label:'Beber de um gole',result:'Por um bom tempo sua língua parece feita de madeira.'},
      {label:'Transformar o chá em calda',need:{skill:'cook',level:1},opinion:6,skill:'cook',xp:1,chance:30,result:'Com mel e gengibre, o amargor faz sentido. {nome} pede que você anote a receita na tampa do pote.'}
    ]
  },
  {
    id:'laco-assobio', social:true, rarity:'common', minAge:8, scene:'yard', title:'Um sinal secreto',
    text:'{nome} assobia duas vezes e espera. “Quando a praça encher, como vamos nos achar?”',
    choices:[
      {label:'Inventar uma resposta com as mãos',opinion:3,result:'Duas palmas curtas, uma longa. {nome} repete o sinal de olhos fechados.'},
      {label:'Combinar um ponto de encontro',opinion:2,result:'Vocês escolhem a amoreira. Dá para ver seus galhos de qualquer canto da praça.'},
      {label:'Ensinar o assobio a todo mundo',opinion:-3,result:'O pátio inteiro assobia. {nome} cobre as orelhas. “Agora como vou saber que é você?”'}
    ]
  },
  {
    id:'laco-pedra', social:true, rarity:'common', minAge:8, scene:'river', title:'Mais um salto',
    text:'A pedrinha de {nome} quica três vezes no rio. “Meu recorde é quatro. Hoje eu passo.”',
    choices:[
      {label:'Procurar as pedras mais achatadas',opinion:4,result:'Com a quinta pedra vêm cinco saltos. {nome} comemora tão alto que as garças levantam voo.'},
      {label:'Ficar na margem contando os saltos',opinion:2,result:'“Três e meio também vale?” Vocês passam um bom tempo discutindo o regulamento.'},
      {label:'Mostrar onde a corrente perde força',need:{skill:'fish',level:2},opinion:6,result:'Na água mansa, a pedra de {nome} chega à outra margem. Vocês perdem a conta no oitavo salto.'}
    ]
  },
  {
    id:'laco-saudade', social:true, rarity:'common', minAge:8, scene:'hall', title:'Uma voz conhecida',
    text:'Uma voz no corredor faz {nome} correr até a porta. Lá fora só há um viajante de passagem. “Por um instante achei que fosse meu irmão.”',
    choices:[
      {label:'Perguntar como ele é',opinion:5,result:'{nome} imita a risada do irmão. É tão contagiante que o viajante olha para trás e sorri.'},
      {label:'Fazer companhia em silêncio',opinion:3,result:'Vocês ficam na soleira até o viajante sumir na estrada. Ao se levantar, {nome} agradece a companhia.'},
      {label:'Mudar de assunto',result:'Vocês falam do tempo. De vez em quando, {nome} ainda olha para a porta.'}
    ]
  },
  {
    id:'laco-giz', social:true, rarity:'common', minAge:8, scene:'yard', title:'O retrato no chão',
    text:'{nome} termina seu retrato a giz no pátio. As orelhas ocupam metade do desenho. “E então?”',
    choices:[
      {label:'Posar puxando as orelhas',opinion:4,result:'{nome} ri tanto que precisa sentar. Agora o retrato ficou idêntico.'},
      {label:'Pedir o giz para fazer outro retrato',opinion:2,result:'Vocês deixam os dois desenhos lado a lado. Um passarinho pousa bem no nariz de {nome}.'},
      {label:'Apagar tudo com o pé',opinion:-5,result:'{nome} recolhe o giz sem dizer uma palavra.'}
    ]
  },
  {
    id:'laco-fenda', social:true, rarity:'uncommon', minAge:8, scene:'forest', title:'A caixa na figueira',
    text:'{nome} retira uma caixa da fenda de uma figueira. Dentro há um papel com a frase “Coisas que ainda quero fazer”. O resto está em branco.',
    choices:[
      {label:'Escrever um plano para os dois',opinion:6,result:'“Ver o vale do alto da montanha.” {nome} acrescenta uma lista de lanches para a subida.'},
      {label:'Devolver a caixa sem perguntar',opinion:3,result:'{nome} guarda o papel com cuidado. “Um dia eu mostro a lista pronta.”'},
      {label:'Vedar a tampa contra a chuva',need:{skill:'build',level:1},opinion:8,skill:'build',xp:1,chance:35,result:'{nome} escreve a primeira linha e já faz um risco sobre ela. “Salvar a caixa antes das chuvas.”'}
    ]
  },
  {
    id:'laco-versao', social:true, rarity:'uncommon', minAge:8, scene:'village', title:'A história cresceu',
    text:'Na feira, todos querem saber como {nome} salvou um barco inteiro. Só você viu o que aconteceu. Era um barquinho de brinquedo.',
    choices:[
      {label:'Deixar que {nome} conte a história',opinion:5,result:'{nome} descreve o resgate e tira o barco do bolso. A roda cai na gargalhada.'},
      {label:'Exagerar ainda mais',opinion:-4,result:'Quando você menciona o monstro do rio, {nome} se esconde atrás da banca de frutas.'},
      {label:'Chamar a criança que perdeu o barco',need:{skill:'lead',level:1},opinion:8,skill:'lead',xp:1,chance:35,result:'“Era o meu único barco”, diz a criança. Aplausos enchem a praça. {nome} aperta sua mão.'}
    ]
  },
  {
    id:'laco-lanterna', social:true, rarity:'uncommon', minAge:8, scene:'hall', title:'Por trás do biombo',
    text:'Uma lamparina projeta a sombra das mãos de {nome} no biombo. “O dragão já está pronto. Falta alguém que enfrente a fera.”',
    choices:[
      {label:'Fazer um coelho destemido',opinion:6,result:'O coelho faz cócegas nas narinas da fera. O espirro de {nome} apaga a lamparina.'},
      {label:'Ficar na plateia',opinion:2,result:'{nome} inventa uma segunda cabeça para o dragão. As duas discutem até a hora do aplauso.'},
      {label:'Encenar um duelo com os dedos',need:{skill:'duel',level:2},opinion:8,skill:'duel',xp:1,chance:40,result:'A sombra do seu dedo desarma o dragão. {nome} improvisa uma reverência com as duas mãos.'}
    ]
  },
  {
    id:'laco-eco', social:true, rarity:'rare', minAge:8, scene:'forest', title:'O eco de amanhã',
    text:'{nome} chama por você na entrada de uma gruta. O eco responde com a sua voz. “Ainda bem que você veio me buscar.”',
    choices:[
      {label:'Prometer que vão voltar juntos',opinion:9,result:'Vocês dão o primeiro passo lado a lado. Duas vozes, lá no fundo, soltam o mesmo suspiro de alívio.'},
      {label:'Marcar a trilha de volta',opinion:5,result:'Na última curva, vocês encontram as mesmas marcas, gastas pelo tempo. {nome} guarda uma lasca da pedra.'},
      {label:'Seguir a respiração por trás do eco',need:{skill:'qi',level:2},opinion:12,qi:8,result:'Vocês acham uma saída coberta de musgo. No instante em que a luz entra, {nome} ouve a própria voz agradecer.'}
    ]
  },
  {
    id:'laco-jardim', social:true, rarity:'rare', minAge:8, scene:'river', title:'O jardim de um minuto',
    text:'Uma ilha coberta de flores surge no rio. {nome} aponta para uma inscrição na pedra. “O jardim só fica enquanto alguém conta uma lembrança.”',
    choices:[
      {label:'Contar como vocês se conheceram',opinion:10,result:'{nome} corrige um detalhe, você corrige outro. Quando chegam a um acordo, há flores nas duas margens.'},
      {label:'Ouvir a lembrança de {nome}',opinion:8,skill:'lead',xp:1,chance:35,result:'A cada palavra nasce uma flor. É a primeira vez que você ouve a história do dia em que {nome} chegou à Casa.'},
      {label:'Guardar o silêncio',result:'A ilha afunda devagar. Uma pétala fica presa na sua manga.'}
    ]
  }
);
