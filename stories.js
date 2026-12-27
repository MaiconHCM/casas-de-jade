// O sorteio usa os identificadores estáveis. A carpa abre a infância de Yun.
globalThis.JadeStories = [
  {
    id: 'carpa', title: 'A carpa dourada', scene: 'river', minAge: 8,
    text: 'Uma carpa dourada salta junto ao salgueiro. Bo prendeu a linha numa raiz e pede ajuda.',
    choices: [
      {label: 'Tentar pescar', skill: 'fish', xp: 1, food: 3, result: 'A dourada escapa, mas três peixinhos vão para a panela de casa.'},
      {label: 'Ajudar Bo', skill: 'lead', xp: 1, qi: 2, result: 'Bo divide a vara com você. Vocês pescam juntos, de pés no rio.'},
      {label: 'Fisgar a carpa', skill: 'fish', xp: 2, qi: 7, need: {skill: 'fish', level: 1}, result: 'Ao voltar à água, a carpa deixa uma escama quente na palma da sua mão.'}
    ]
  },
  {
    id: 'bolinhos', title: 'O bolinho fugitivo', scene: 'kitchen', minAge: 8,
    text: 'Um bolinho de arroz rola para baixo do armário. O gato volta de lá com três. A avó olha para você.',
    choices: [
      {label: 'Refazer a porção da avó', skill: 'cook', xp: 1, food: 3, result: 'Ela morde um bolinho ainda quente e sopra pela boca, rindo.'},
      {label: 'Fechar a fresta com uma tábua', skill: 'build', xp: 1, gold: 4, result: 'O gato ronda o armário. A avó paga pelo serviço com moedas de cobre.'},
      {label: 'Rechear os novos com gergelim', skill: 'cook', xp: 2, food: 7, need: {skill: 'cook', level: 1}, result: 'O aroma traz gente até a janela. A avó abre espaço no caderno de receitas.'}
    ]
  },
  {
    id: 'forte', title: 'O forte de chinelos', scene: 'yard', minAge: 8,
    text: 'As crianças empilham chinelos na escada e cobram um caqui de quem quiser passar. A tia está quase chegando.',
    choices: [
      {label: 'Armar uma distração no portão', skill: 'command', xp: 1, food: 2, result: 'Os guardas correm atrás de um pião e a pequena Mei recupera os caquis.'},
      {label: 'Negociar passagem para todos', skill: 'trade', xp: 1, gold: 4, result: 'As crianças aceitam cobrar só pela vista do alto. A tia compra um ingresso.'},
      {label: 'Cercar o forte com dois times', skill: 'command', xp: 2, food: 6, need: {skill: 'command', level: 1}, result: 'O forte se rende em troca de uma anistia. Cada criança recebe um caqui.'}
    ]
  },
  {
    id: 'bambu', title: 'Duas varas de bambu', scene: 'yard', minAge: 8,
    text: 'A mestra traça um círculo no chão. A vara de Mei é tão comprida que ela quase derruba uma lanterna.',
    choices: [
      {label: 'Treinar os passos com Mei', skill: 'duel', xp: 1, qi: 3, result: 'Mei acerta seu ombro de leve. Na segunda rodada, seus pés já sabem recuar.'},
      {label: 'Ajustar as varas ao mesmo peso', skill: 'build', xp: 1, gold: 5, result: 'A mestra testa o par e encomenda outras duas varas para a turma.'},
      {label: 'Desviar a ponta com o punho', skill: 'duel', xp: 2, qi: 6, need: {skill: 'duel', level: 1}, result: 'O bambu assobia no ar. Sua vara toca a faixa de Mei sem desfazer o laço.'}
    ]
  },
  {
    id: 'sino', title: 'O sino depois do sino', scene: 'hall', minAge: 8,
    text: 'O velho mestre pede que todos ergam a mão quando o sino parar de soar. Faz tempo que ele mesmo ergueu a sua.',
    choices: [
      {label: 'Escutar de olhos fechados', skill: 'qi', xp: 1, qi: 4, result: 'Um último tremor atravessa seus joelhos antes de sumir entre as tábuas.'},
      {label: 'Convidar a turma a tentar junto', skill: 'lead', xp: 1, qi: 2, result: 'Cinco mãos sobem juntas. A sexta é do mestre, que pediu outra rodada.'}
    ]
  },
  {
    id: 'ameixas', title: 'O preço das ameixas', scene: 'village', minAge: 8,
    text: 'O vendedor oferece duas ameixas por uma moeda ou cinco por três. Bo já tira as moedas do bolso.',
    choices: [
      {label: 'Comprar dois pares e dividir', skill: 'trade', xp: 1, food: 4, result: 'Bo refaz as contas nos dedos e guarda a terceira moeda.'},
      {label: 'Preparar chá com as amassadas', skill: 'cook', xp: 1, qi: 3, result: 'O vendedor serve seu chá gelado na sombra e pede mais uma jarra.'},
      {label: 'Propor um preço pela cesta', skill: 'trade', xp: 2, gold: 12, food: 5, need: {skill: 'trade', level: 1}, result: 'Os vizinhos compram em conjunto. Você recebe a comissão e as frutas maduras.'}
    ]
  },
  {
    id: 'pipa', title: 'A pipa e o pinheiro', scene: 'forest', minAge: 8,
    text: 'A pipa de Bo enganchou no alto de um pinheiro. Ele diz que passou três noites pintando os olhos do dragão.',
    choices: [
      {label: 'Montar um gancho de bambu', skill: 'build', xp: 1, gold: 4, result: 'O gancho traz a pipa e um galho. Bo lhe dá a moeda da sorte que levava.'},
      {label: 'Pescar a rabiola com a linha', skill: 'fish', xp: 1, qi: 2, result: 'Você laça a fita com uma chumbada. É o primeiro dragão que pesca em terra.'},
      {label: 'Erguer uma vara telescópica', skill: 'build', xp: 2, gold: 11, need: {skill: 'build', level: 1}, result: 'A pipa volta inteira. O pomareiro compra sua vara para colher peras.'}
    ]
  },
  {
    id: 'patos', title: 'O desfile dos patos', scene: 'river', minAge: 8,
    text: 'Sete patos da tia escaparam. Seis seguem você de perto. O sétimo parece convencido de que é um peixe.',
    choices: [
      {label: 'Guiar o bando com um assobio', skill: 'lead', xp: 1, food: 3, result: 'O sétimo ouve os irmãos e volta. A tia separa três ovos para você.'},
      {label: 'Dividir a turma pelas margens', skill: 'command', xp: 1, gold: 5, result: 'Cada equipe fecha uma saída. A tia paga a recompensa pelo bando completo.'}
    ]
  },
  {
    id: 'nevoa', title: 'Pegadas na névoa', scene: 'forest', minAge: 8,
    text: 'No caminho de casa, uma névoa cobre os degraus. Um aprendiz menor segura a barra da sua túnica.',
    choices: [
      {label: 'Voltar de mãos dadas', skill: 'lead', xp: 1, qi: 3, result: 'O menino começa a cantar para espantar o medo. Na ponte, você canta também.'},
      {label: 'Seguir o som do riacho', skill: 'qi', xp: 1, qi: 4, result: 'Entre duas respirações, você ouve o moinho que fica ao lado do portão.'},
      {label: 'Sentir o calor das pedras', skill: 'qi', xp: 2, qi: 8, need: {skill: 'qi', level: 1}, result: 'As lajes do pátio guardam o calor da tarde. Vocês chegam antes do jantar.'}
    ]
  },
  {
    id: 'panela', title: 'Uma panela para nove', scene: 'kitchen', minAge: 8,
    text: 'Chegaram três primos de surpresa e o arroz só dá para seis. O menor já se sentou com os pauzinhos na mão.',
    choices: [
      {label: 'Fazer mingau com abóbora', skill: 'cook', xp: 1, food: 4, result: 'A abóbora engrossa o caldo. O primo menor pede a receita para a mãe.'},
      {label: 'Trocar lenha por dois nabos', skill: 'trade', xp: 1, food: 3, result: 'A vizinha manda também as folhas, que dão um refogado para a mesa.'},
      {label: 'Organizar um jantar coletivo', skill: 'lead', xp: 2, food: 8, need: {skill: 'lead', level: 1}, result: 'Cada primo traz um prato da bagagem. Ainda sobra comida para o vigia.'}
    ]
  },
  {
    id: 'barcos', title: 'A regata de cascas', scene: 'river', minAge: 8,
    text: 'Barcos de casca de noz aguardam a largada. Uma correnteza leva todos os favoritos para a mesma pedra.',
    choices: [
      {label: 'Lançar os barcos em duas alas', skill: 'command', xp: 1, gold: 5, result: 'Uma ala encalha. A outra leva a primeira bandeira e o prêmio de cobre.'},
      {label: 'Ler as bolhas na água', skill: 'fish', xp: 1, food: 3, result: 'As bolhas denunciam um cardume. Os barcos perdem a corrida, mas há jantar.'},
      {label: 'Instalar uma quilha de osso', skill: 'build', xp: 2, gold: 12, need: {skill: 'build', level: 1}, result: 'A noz cruza a linha de lado e ganha. Agora todos querem uma quilha igual.'}
    ]
  },
  {
    id: 'sombra', title: 'O rival da parede', scene: 'yard', minAge: 8,
    text: 'Sua sombra parece ter uma espada maior que a sua. O mestre dá uma vara de bambu a você e manda vencer.',
    choices: [
      {label: 'Ensaiar golpes até o poente', skill: 'duel', xp: 1, qi: 3, result: 'Ao pôr do sol, o rival some. O mestre declara vitória por desistência.'},
      {label: 'Ficar imóvel e respirar', skill: 'qi', xp: 1, qi: 4, result: 'A sombra baixa a guarda junto com você. O mestre sorri e guarda a vara.'}
    ]
  },
  {
    id: 'sopa', title: 'A sopa do dragão', scene: 'kitchen', minAge: 8,
    text: 'Bo confundiu pimenta com páprica. A primeira pessoa a provar a sopa está com soluços desde o almoço.',
    choices: [
      {label: 'Diluir o caldo com legumes', skill: 'cook', xp: 1, food: 3, result: 'A panela pequena enche duas grandes. O provador já consegue falar.'},
      {label: 'Levar uma tigela ao ferreiro', skill: 'trade', xp: 1, gold: 5, result: 'Ele acha o tempero suave e compra outra tigela para o ajudante.'},
      {label: 'Transformar a sopa em molho', skill: 'cook', xp: 2, gold: 9, food: 4, need: {skill: 'cook', level: 1}, result: 'Uma colher basta por prato. A cozinha vende seis potes de Fogo do Vale.'}
    ]
  },
  {
    id: 'varal', title: 'A bandeira mais alta', scene: 'yard', minAge: 8,
    text: 'O time de Mei prendeu a bandeira no varal. Quem derrubar uma túnica vai ter que lavar a roupa da semana.',
    choices: [
      {label: 'Desafiar Mei com o bambu', skill: 'duel', xp: 1, qi: 3, result: 'Você toca a fita do braço de Mei. Ela entrega a bandeira e salva as túnicas.'},
      {label: 'Enviar Bo pelo outro lado', skill: 'command', xp: 1, qi: 2, result: 'Enquanto você discute as regras, Bo tira a bandeira sem mexer no varal.'},
      {label: 'Cortar o laço num só movimento', skill: 'duel', xp: 2, qi: 7, need: {skill: 'duel', level: 1}, result: 'A ponta do bambu desfaz o nó. Até o time de Mei pede outra demonstração.'}
    ]
  },
  {
    id: 'grilo', title: 'O grilo do conselho', scene: 'hall', minAge: 8,
    text: 'Um grilo canta toda vez que o ancião começa a discursar. A família inteira evita olhar para a mesma bota.',
    choices: [
      {label: 'Localizar o grilo pelo som', skill: 'qi', xp: 1, qi: 4, result: 'Você respira devagar e escuta o grilo no forro. A bota era inocente.'},
      {label: 'Fazer uma gaiola de palha', skill: 'build', xp: 1, gold: 5, result: 'O ancião leva o cantor para o jardim e deixa uma moeda no seu lugar.'}
    ]
  },
  {
    id: 'ponte', title: 'A ponte dos pedágios', scene: 'village', minAge: 8,
    text: 'Dois grupos de crianças se declaram donos da ponte de tábuas. Cada um cobra uma castanha pela passagem.',
    choices: [
      {label: 'Propor uma guarda por turnos', skill: 'lead', xp: 1, food: 3, result: 'A primeira troca de guarda termina em piquenique no meio da ponte.'},
      {label: 'Vender passes de ida e volta', skill: 'trade', xp: 1, gold: 5, result: 'As duas margens aceitam seu passe. O barqueiro compra o primeiro por graça.'},
      {label: 'Organizar uma travessia falsa', skill: 'command', xp: 2, food: 7, need: {skill: 'command', level: 1}, result: 'Uma jangada de palha distrai a guarda. Sua equipe passa com as castanhas.'}
    ]
  },
  {
    id: 'lago', title: 'O anzol sem isca', scene: 'river', minAge: 8,
    text: 'O avô esqueceu as iscas em casa. Diz que um bom pescador consegue o jantar até com os bolsos vazios.',
    choices: [
      {label: 'Procurar minhocas na margem', skill: 'fish', xp: 1, food: 4, result: 'O avô pega o primeiro peixe. Você tira da água o maior deles.'},
      {label: 'Cozinhar raízes de lótus', skill: 'cook', xp: 1, food: 3, result: 'O avô examina a tigela e admite que esqueceu de dizer qual seria o jantar.'}
    ]
  },
  {
    id: 'peras', title: 'A pera do vencedor', scene: 'forest', minAge: 8,
    text: 'A última pera pende sobre o caminho. Sua turma quer usá-la como prêmio no treino de bambu.',
    choices: [
      {label: 'Competir no duelo de toques', skill: 'duel', xp: 1, qi: 3, result: 'Você aprende a fintar, mas Bo ganha de surpresa com um toque no cotovelo.'},
      {label: 'Repartir a pera entre a turma', skill: 'lead', xp: 1, food: 2, result: 'Mei guarda as sementes para que os próximos aprendizes tenham um pomar.'}
    ]
  },
  {
    id: 'redes', title: 'A noite das lanternas', scene: 'river', minAge: 12,
    text: 'As lanternas da festa se prendem às redes do pescador. A correnteza empurra mais luzes para a armadilha.',
    choices: [
      {label: 'Recolher os peixes à mão', skill: 'fish', xp: 1, food: 5, result: 'As mangas ficam ensopadas. O pescador separa uma truta para sua família.'},
      {label: 'Guiar os barcos para o cais', skill: 'lead', xp: 1, gold: 7, result: 'Os remadores param de lançar lanternas e ajudam a recolher os papéis.'},
      {label: 'Soltar o cabo contra a corrente', skill: 'fish', xp: 2, food: 9, gold: 6, need: {skill: 'fish', level: 2}, result: 'A rede vira uma bolsa. As lanternas seguem viagem e a pesca fica a salvo.'}
    ]
  },
  {
    id: 'moinho', title: 'O dente do moinho', scene: 'village', minAge: 12,
    text: 'A roda do moinho pula um dente a cada volta. Já há cinco sacos esperando e uma fila de gente com fome.',
    choices: [
      {label: 'Ajustar uma cunha de madeira', skill: 'build', xp: 1, gold: 8, result: 'A roda volta a girar devagar. O moleiro lhe paga pelo conserto provisório.'},
      {label: 'Assar os grãos em fogo baixo', skill: 'cook', xp: 1, food: 5, result: 'Os grãos tostados estalam. A primeira família leva um saquinho pelo caminho.'},
      {label: 'Entalhar um dente sob medida', skill: 'build', xp: 2, gold: 17, food: 3, need: {skill: 'build', level: 2}, result: 'A roda gira sem um salto. O último saco vira farinha antes da chuva.'}
    ]
  },
  {
    id: 'go', title: 'Uma pedra no tabuleiro', scene: 'hall', minAge: 12,
    text: 'A avó cerca seu grupo de pedras no jogo de go. Ela faz uma pausa para servir chá e deixa a saída aberta.',
    choices: [
      {label: 'Salvar as pedras do canto', skill: 'command', xp: 1, qi: 4, result: 'Você escapa do cerco e perde o centro. A avó vira o tabuleiro para explicar.'},
      {label: 'Perguntar por que ela recuou', skill: 'lead', xp: 1, qi: 3, result: 'A avó revela sua armadilha e o convida a ensinar as regras aos pequenos.'},
      {label: 'Trocar o canto pelo centro', skill: 'command', xp: 2, qi: 8, need: {skill: 'command', level: 2}, result: 'A avó larga o bule. Pela primeira vez, ela precisa contar os pontos no fim.'}
    ]
  },
  {
    id: 'jade', title: 'Uma pedra muito verde', scene: 'village', minAge: 12,
    text: 'O mascate garante que sua pedra é jade imperial. Na chuva, um fio de tinta verde escorre pelo seu dedo.',
    choices: [
      {label: 'Pedir o dinheiro de volta', skill: 'trade', xp: 1, gold: 8, result: 'O mascate devolve as moedas e muda o nome da banca para Pedras Pintadas.'},
      {label: 'Chamar os outros compradores', skill: 'lead', xp: 1, gold: 6, result: 'A fila de queixas dobra a esquina. A primeira cliente divide o reembolso.'},
      {label: 'Testar as pedras pelo Qi', skill: 'qi', xp: 2, qi: 7, gold: 10, need: {skill: 'qi', level: 2}, result: 'Uma lasca sem tinta vibra em sua mão. O artesão confirma que é jade de rio.'}
    ]
  },
  {
    id: 'tambor', title: 'O tambor rachado', scene: 'yard', minAge: 12,
    text: 'Na véspera da exibição, o tambor de treino racha. A turma perde o compasso e dois bastões se enroscam.',
    choices: [
      {label: 'Marcar o ritmo com os pés', skill: 'duel', xp: 1, qi: 4, result: 'O som das sandálias vira parte da exibição. O público acompanha com palmas.'},
      {label: 'Dar os sinais com bandeiras', skill: 'command', xp: 1, gold: 8, result: 'A última fileira enxerga as cores. O capitão encomenda um par de bandeiras.'}
    ]
  },
  {
    id: 'caravana', title: 'O carro atolado', scene: 'forest', minAge: 12,
    text: 'Uma carroça de chá afundou até o eixo. O condutor oferece a primeira caixa a quem tirar a roda da lama.',
    choices: [
      {label: 'Calçar a roda com galhos', skill: 'build', xp: 1, gold: 9, result: 'O cavalo encontra apoio. O condutor compra de volta uma parte do seu chá.'},
      {label: 'Distribuir a carga em cestos', skill: 'lead', xp: 1, food: 5, result: 'Os viajantes aceitam levar um cesto cada e oferecem um almoço na parada.'},
      {label: 'Negociar a entrega do chá', skill: 'trade', xp: 2, gold: 18, need: {skill: 'trade', level: 2}, result: 'A estalagem manda mulas buscar a carga. Você recebe pela entrega antecipada.'}
    ]
  },
  {
    id: 'peixe', title: 'Um peixe para o mestre', scene: 'kitchen', minAge: 12,
    text: 'O mestre recebe um peixe enorme e anuncia que vai cozinhar. A avó lhe entrega um avental e sussurra “socorro”.',
    choices: [
      {label: 'Ensinar o corte das postas', skill: 'cook', xp: 1, food: 5, result: 'O mestre aceita ser aprendiz por uma tarde. A avó enfim se senta para comer.'},
      {label: 'Separar as ovas para o viveiro', skill: 'fish', xp: 1, food: 4, result: 'O pescador leva as ovas ao tanque e deixa uma cesta de camarões.'}
    ]
  },
  {
    id: 'vigilia', title: 'Vigília no santuário', scene: 'hall', minAge: 12,
    text: 'Você e Mei devem manter a chama acesa até o amanhecer. Ela está dormindo com a testa encostada no sino.',
    choices: [
      {label: 'Meditar ao lado da chama', skill: 'qi', xp: 1, qi: 5, result: 'A chama se curva no ritmo da sua respiração. O sino não toca uma única vez.'},
      {label: 'Acordar Mei e dividir a vigília', skill: 'lead', xp: 1, qi: 3, result: 'Mei cobre seu turno na hora mais fria e deixa chá quente para a troca.'}
    ]
  },
  {
    id: 'faixa', title: 'Uma faixa emprestada', scene: 'yard', minAge: 16,
    text: 'Seu adversário esqueceu a faixa exigida no torneio. O juiz já se prepara para lhe entregar a vitória.',
    choices: [
      {label: 'Emprestar sua faixa reserva', skill: 'duel', xp: 1, qi: 5, result: 'O duelo dura sete rodadas. No fim, ele mostra como leu a sua primeira finta.'},
      {label: 'Aceitar o prêmio e sair', skill: 'trade', xp: 1, gold: 13, result: 'Você leva a bolsa inteira. Na arquibancada, ninguém se levanta para aplaudir.'},
      {label: 'Propor uma luta de exibição', skill: 'duel', xp: 2, qi: 8, gold: 10, need: {skill: 'duel', level: 2}, result: 'O juiz autoriza bastões de treino. A plateia paga para ver a revanche.'}
    ]
  },
  {
    id: 'sal', title: 'O último saco de sal', scene: 'kitchen', minAge: 16,
    text: 'A estrada fechou e o peixe do mercado vai estragar. O sal da Casa só basta para metade da pesca.',
    choices: [
      {label: 'Escolher os peixes mais frescos', skill: 'fish', xp: 1, food: 6, result: 'Você salva os lotes da manhã e devolve os menores ao viveiro.'},
      {label: 'Vender sal ao dono da pousada', skill: 'trade', xp: 1, gold: 14, result: 'A pousada mantém o peixe no cardápio. As bancas menores fecham cedo.'},
      {label: 'Defumar a pesca com chá seco', skill: 'cook', xp: 2, food: 12, gold: 5, need: {skill: 'cook', level: 2}, result: 'O peixe dura até a estrada reabrir. O perfume de chá fica nas suas mangas.'}
    ]
  },
  {
    id: 'vau', title: 'A bandeira no vau', scene: 'river', minAge: 16,
    text: 'Uma chuva súbita corta a rota de treino. Aprendizes da Casa rival esperam do outro lado, sem capas.',
    choices: [
      {label: 'Montar um abrigo na margem', skill: 'build', xp: 1, gold: 10, result: 'O abrigo resiste à noite inteira. De manhã, os viajantes pagam pela madeira.'},
      {label: 'Mandar a patrulha buscar ajuda', skill: 'command', xp: 1, qi: 5, result: 'A equipe volta com cordas e lanternas. Todos cruzam pela ponte do norte.'},
      {label: 'Unir as duas patrulhas', skill: 'lead', xp: 2, gold: 17, food: 7, need: {skill: 'lead', level: 2}, result: 'Vocês abrem uma trilha segura. A Casa rival envia provisões em agradecimento.'}
    ]
  },
  {
    id: 'escriba', title: 'O nome que faltava', scene: 'hall', minAge: 16,
    text: 'A lista dos que ergueram o celeiro omite a família do pedreiro. Amanhã a inscrição será gravada em pedra.',
    choices: [
      {label: 'Contestar a lista no conselho', skill: 'lead', xp: 1, qi: 5, result: 'A viúva do pedreiro vê o nome dos filhos entrar na última linha.'},
      {label: 'Preparar uma placa de madeira', skill: 'build', xp: 1, gold: 11, result: 'Os artesãos pagam pela placa e a penduram logo acima da porta do celeiro.'}
    ]
  },
  {
    id: 'garca', title: 'A garça de uma asa', scene: 'forest', minAge: 16,
    text: 'Uma garça se debate numa linha de pesca abandonada. O capim ao redor já esconde o fio quase inteiro.',
    choices: [
      {label: 'Desfazer os nós da linha', skill: 'fish', xp: 1, qi: 5, result: 'A ave lhe dá uma bicada de despedida e alça voo por entre os pinheiros.'},
      {label: 'Cobrir a ave para acalmá-la', skill: 'qi', xp: 1, qi: 6, result: 'Seu pulso desacelera junto com o dela. A guardiã chega com uma tesoura.'},
      {label: 'Guiar o Qi pela asa presa', skill: 'qi', xp: 2, qi: 10, need: {skill: 'qi', level: 2}, result: 'A asa relaxa e desliza para fora do laço. Uma pena prateada fica no chão.'}
    ]
  },
  {
    id: 'cozinha', title: 'A ronda da meia-noite', scene: 'village', minAge: 16,
    text: 'A guarda trocou de turno sem jantar. O novo capitão quer que a patrulha saia antes que o portão feche.',
    choices: [
      {label: 'Preparar pães para a ronda', skill: 'cook', xp: 1, food: 6, result: 'Os guardas partem com pães quentes nas mangas. O forno ainda rende uma leva.'},
      {label: 'Revezar duplas na muralha', skill: 'command', xp: 1, gold: 11, result: 'Todas as duplas comem sem deixar postos vazios. O capitão paga pela escala.'}
    ]
  },
  {
    id: 'enchente', title: 'A água no celeiro', scene: 'village', minAge: 18,
    text: 'A enchente ameaça os grãos da Casa e as casas do bairro baixo. O conselho põe a chave do celeiro em sua mão.',
    choices: [
      {label: 'Abrir o celeiro aos moradores', skill: 'lead', xp: 1, qi: 6, result: 'As famílias sobem ao sótão. Ao amanhecer, já tratam você como chefe.'},
      {label: 'Levar os grãos ao templo', skill: 'command', xp: 1, food: 8, result: 'A guarda resgata as sacas. Os moradores passam a noite no pátio do templo.'},
      {label: 'Desviar a água pelo canal velho', skill: 'build', xp: 2, food: 12, gold: 15, need: {skill: 'build', level: 3}, result: 'A comporta cede no ponto certo. O bairro e a reserva de inverno amanhecem secos.'}
    ]
  },
  {
    id: 'selo', title: 'O selo de duas Casas', scene: 'hall', minAge: 18,
    text: 'Duas Casas reclamam a renda da mesma ponte. Seu nome aparece na ata como responsável por mediar a disputa.',
    choices: [
      {label: 'Propor a divisão do pedágio', skill: 'trade', xp: 1, gold: 15, result: 'A primeira renda é dividida em três bolsas. A menor paga sua mediação.'},
      {label: 'Ouvir primeiro os barqueiros', skill: 'lead', xp: 1, qi: 6, result: 'Os barqueiros mostram o antigo acordo. Os anciãos devolvem a palavra a você.'},
      {label: 'Firmar um pacto de manutenção', skill: 'lead', xp: 2, gold: 25, qi: 7, need: {skill: 'lead', level: 3}, result: 'As Casas assinam juntas. Seu selo fica entre os dois no livro do conselho.'}
    ]
  },
  {
    id: 'passo', title: 'As fogueiras do desfiladeiro', scene: 'forest', minAge: 18,
    text: 'Há vinte fogueiras na trilha e só quatro tigelas no acampamento. Seus batedores aguardam uma ordem.',
    choices: [
      {label: 'Chamar o líder para um duelo', skill: 'duel', xp: 1, qi: 7, result: 'O líder aceita bastões sem lâmina. Ao terceiro toque, libera a passagem.'},
      {label: 'Oferecer comida aos viajantes', skill: 'cook', xp: 1, gold: 14, result: 'São mercadores assustados com lobos. Eles pagam pelo jantar e pela escolta.'},
      {label: 'Reconhecer a falsa guarnição', skill: 'command', xp: 2, gold: 23, food: 9, need: {skill: 'command', level: 3}, result: 'A patrulha encontra quatro mercadores e guia a carga de volta ao vale.'}
    ]
  },
  {
    id: 'chaves', title: 'O peso das chaves', scene: 'yard', minAge: 18,
    text: 'O ancião lhe entrega as chaves dos portões por um dia. Seu primeiro pedido vem de um rival ferido no treino.',
    choices: [
      {label: 'Recebê-lo sob sua proteção', skill: 'lead', xp: 1, qi: 7, result: 'Ao devolver as chaves, você encontra seu nome na lista de possíveis sucessores.'},
      {label: 'Acompanhar o rival até a vila', skill: 'duel', xp: 1, gold: 14, result: 'Ele ensina uma guarda no caminho. A família paga a escolta até a enfermaria.'}
    ]
  }
];

// A volta ao rio depende da primeira decisão. Aos 18 o conselho entrega o selo.
JadeStories[0].once=true;
JadeStories.push(
  {id:'volta',once:true,minAge:8,scene:'river',title:'Uma velha conhecida',
    text:'Há um ano a carpa escapou. Hoje você reconhece o brilho dela entre os juncos. Bo segura a rede.',
    choices:[
      {label:'Pedir a ajuda de Bo',skill:'lead',xp:1,food:4,result:'Bo cerca os peixes pequenos. Vocês repartem a pesca com a cozinha.'},
      {label:'Soltar a rede no rio',skill:'build',xp:1,qi:2,result:'Você conserta o cabo e aprende a fazer um nó que não escorrega.'},
      {label:'Seguir as bolhas da carpa',skill:'fish',xp:2,qi:9,need:{skill:'fish',level:1},result:'Você a alcança e a solta. Uma escama de ouro fica em sua mão.'}
    ]},
  {id:'bo',once:true,minAge:8,scene:'river',title:'A promessa de Bo',
    text:'Bo guardou a linha que você soltou no ano passado. Hoje ele trouxe duas varas e um mapa.',
    choices:[
      {label:'Lançar o anzol com Bo',skill:'fish',xp:1,food:5,result:'Dois peixes na mesma linha! Bo ri até quase cair na água.'},
      {label:'Fazer a isca de arroz',skill:'cook',xp:1,food:3,result:'A carpa leva a isca. Bo pede a receita para o jantar.'},
      {label:'Guiar Bo pelo atalho',skill:'lead',xp:2,gold:12,need:{skill:'lead',level:1},result:'Atrás dos juncos, vocês encontram uma balsa e ganham um dia de trabalho.'}
    ]},
  {id:'selo-da-casa',once:true,minAge:18,scene:'hall',title:'O selo é seu',
    text:'Aos 18 anos, você assume a Casa. Seus bens e talentos já ajudam o vale. Qual será sua primeira ordem?',
    choices:[
      {label:'Reunir os moradores',skill:'lead',xp:1,gold:15,result:'Os moradores oferecem madeira para as primeiras obras.'},
      {label:'Inspecionar o celeiro',skill:'cook',xp:1,food:12,result:'Há arroz suficiente para oferecer uma ceia aos guardas.'},
      {label:'Treinar os capitães',skill:'command',xp:2,qi:10,need:{skill:'command',level:2},result:'O primeiro exercício termina sem uma única bandeira perdida.'},
      {label:'Negociar com os vizinhos',skill:'trade',xp:2,gold:25,need:{skill:'trade',level:2},result:'Duas caravanas fazem a primeira encomenda à sua Casa.'}
    ]}
);
