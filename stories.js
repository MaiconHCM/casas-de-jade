// O sorteio usa os identificadores estáveis. Uma atividade explícita limita a cena ao trabalho em curso.
globalThis.JadeStories = [
  {
    id: 'carpa', activity: 'fish', title: 'A carpa dourada', scene: 'river', minAge: 8,
    text: 'Uma carpa dourada salta junto ao salgueiro. Bo prendeu a linha numa raiz e pede ajuda.',
    choices: [
      {label: 'Tentar pescar', skill: 'fish', xp: 1, chance: 35, food: 3, result: 'A dourada escapa, mas três peixinhos vão para a panela de casa.'},
      {label: 'Ajudar Bo', skill: 'lead', xp: 1, chance: 20, qi: 2, result: 'Bo divide a vara com você. Vocês pescam juntos, de pés no rio.'},
      {label: 'Fisgar a carpa', skill: 'fish', xp: 2, chance: 75, qi: 7, need: {skill: 'fish', level: 1}, result: 'Ao voltar à água, a carpa deixa uma escama quente na palma da sua mão.'}
    ]
  },
  {
    id: 'bolinhos', activity: 'cook', title: 'O bolinho fugitivo', scene: 'kitchen', minAge: 8,
    text: 'Um bolinho de arroz rola para baixo do armário. O gato volta de lá com três. A avó olha para você.',
    choices: [
      {label: 'Refazer a porção da avó', skill: 'cook', xp: 1, chance: 25, food: 3, result: 'Ela morde um bolinho ainda quente e sopra pela boca, rindo.'},
      {label: 'Fechar a fresta com uma tábua', skill: 'build', xp: 1, chance: 40, gold: 4, result: 'O gato ronda o armário. A avó paga pelo serviço com moedas de cobre.'},
      {label: 'Rechear os novos com gergelim', skill: 'cook', xp: 2, chance: 70, food: 7, need: {skill: 'cook', level: 1}, result: 'O aroma traz gente até a janela. A avó abre espaço no caderno de receitas.'}
    ]
  },
  {
    id: 'forte', title: 'O forte de chinelos', scene: 'yard', minAge: 8,
    text: 'As crianças empilham chinelos na escada e cobram um caqui de quem quiser passar. A tia está quase chegando.',
    choices: [
      {label: 'Armar uma distração no portão', skill: 'command', xp: 1, chance: 40, food: 2, result: 'Os guardas correm atrás de um pião e a pequena Mei recupera os caquis.'},
      {label: 'Negociar passagem para todos', skill: 'trade', xp: 1, chance: 30, gold: 4, result: 'As crianças aceitam cobrar só pela vista do alto. A tia compra um ingresso.'},
      {label: 'Cercar o forte com dois times', skill: 'command', xp: 2, chance: 60, food: 6, need: {skill: 'command', level: 1}, result: 'O forte se rende em troca de uma anistia. Cada criança recebe um caqui.'}
    ]
  },
  {
    id: 'bambu', activity: 'duel', title: 'Duas varas de bambu', scene: 'yard', minAge: 8,
    text: 'A mestra traça um círculo no chão. A vara de Mei é tão comprida que ela quase derruba uma lanterna.',
    choices: [
      {label: 'Treinar os passos com Mei', skill: 'duel', xp: 1, chance: 40, qi: 3, result: 'Mei acerta seu ombro de leve. Na segunda rodada, seus pés já sabem recuar.'},
      {label: 'Ajustar as varas ao mesmo peso', skill: 'build', xp: 1, chance: 30, gold: 5, result: 'A mestra testa o par e encomenda outras duas varas para a turma.'},
      {label: 'Desviar a ponta com o punho', skill: 'duel', xp: 2, chance: 65, qi: 6, need: {skill: 'duel', level: 1}, result: 'O bambu assobia no ar. Sua vara toca a faixa de Mei sem desfazer o laço.'}
    ]
  },
  {
    id: 'sino', title: 'O sino depois do sino', scene: 'hall', minAge: 8,
    text: 'O velho mestre pede que todos ergam a mão quando o sino parar de soar. Faz tempo que ele mesmo ergueu a sua.',
    choices: [
      {label: 'Escutar de olhos fechados', result: 'Um último tremor atravessa seus joelhos antes de sumir entre as tábuas.'},
      {label: 'Convidar a turma a tentar junto', skill: 'lead', xp: 1, chance: 20, qi: 2, result: 'Cinco mãos sobem juntas. A sexta é do mestre, que pediu outra rodada.'}
    ]
  },
  {
    id: 'ameixas', title: 'O preço das ameixas', scene: 'village', minAge: 8,
    text: 'O vendedor oferece duas ameixas por uma moeda ou cinco por três. Bo já tira as moedas do bolso.',
    choices: [
      {label: 'Comprar dois pares e dividir', result: 'Bo refaz as contas nos dedos e guarda a terceira moeda.'},
      {label: 'Preparar chá com as amassadas', skill: 'cook', xp: 1, chance: 35, qi: 3, result: 'O vendedor serve seu chá gelado na sombra e pede mais uma jarra.'},
      {label: 'Propor um preço pela cesta', skill: 'trade', xp: 2, chance: 70, gold: 12, food: 5, need: {skill: 'trade', level: 1}, result: 'Os vizinhos compram em conjunto. Você recebe a comissão e as frutas maduras.'}
    ]
  },
  {
    id: 'pipa', activity: 'build', title: 'A pipa e o pinheiro', scene: 'forest', minAge: 8,
    text: 'A pipa de Bo enganchou no alto de um pinheiro. Ele diz que passou três noites pintando os olhos do dragão.',
    choices: [
      {label: 'Montar um gancho de bambu', skill: 'build', xp: 1, chance: 40, gold: 4, result: 'O gancho traz a pipa e um galho. Bo lhe dá a moeda da sorte que levava.'},
      {label: 'Pescar a rabiola com a linha', skill: 'fish', xp: 1, chance: 25, qi: 2, result: 'Você laça a fita com uma chumbada. É o primeiro dragão que pesca em terra.'},
      {label: 'Erguer uma vara telescópica', skill: 'build', xp: 2, chance: 75, gold: 11, need: {skill: 'build', level: 1}, result: 'A pipa volta inteira. O pomareiro compra sua vara para colher peras.'}
    ]
  },
  {
    id: 'patos', activity: 'fish', title: 'O desfile dos patos', scene: 'river', minAge: 8,
    text: 'Sete patos da tia escaparam. Seis seguem você de perto. O sétimo parece convencido de que é um peixe.',
    choices: [
      {label: 'Guiar o bando com um assobio', skill: 'lead', xp: 1, chance: 25, food: 3, result: 'O sétimo ouve os irmãos e volta. A tia separa três ovos para você.'},
      {label: 'Dividir a turma pelas margens', skill: 'command', xp: 1, chance: 35, gold: 5, result: 'Cada equipe fecha uma saída. A tia paga a recompensa pelo bando completo.'}
    ]
  },
  {
    id: 'nevoa', title: 'Pegadas na névoa', scene: 'forest', minAge: 8,
    text: 'No caminho de casa, uma névoa cobre os degraus. Um aprendiz menor segura a barra da sua túnica.',
    choices: [
      {label: 'Voltar de mãos dadas', result: 'O menino começa a cantar para espantar o medo. Na ponte, você canta também.'},
      {label: 'Seguir o som do riacho', skill: 'qi', xp: 1, chance: 35, qi: 4, result: 'Entre duas respirações, você ouve o moinho que fica ao lado do portão.'},
      {label: 'Sentir o calor das pedras', skill: 'qi', xp: 2, chance: 60, qi: 8, need: {skill: 'qi', level: 1}, result: 'As lajes do pátio ainda estão quentes. Vocês chegam ao portão.'}
    ]
  },
  {
    id: 'panela', activity: 'cook', title: 'Uma panela para nove', scene: 'kitchen', minAge: 8,
    text: 'Chegaram três primos de surpresa e o arroz só dá para seis. O menor já se sentou com os pauzinhos na mão.',
    choices: [
      {label: 'Fazer mingau com abóbora', skill: 'cook', xp: 1, chance: 40, food: 4, result: 'A abóbora engrossa o caldo. O primo menor pede a receita para a mãe.'},
      {label: 'Trocar lenha por dois nabos', skill: 'trade', xp: 1, chance: 15, food: 3, result: 'A vizinha manda também as folhas, que dão um refogado para a mesa.'},
      {label: 'Organizar um jantar coletivo', skill: 'lead', xp: 2, chance: 75, food: 8, need: {skill: 'lead', level: 1}, result: 'Cada primo traz um prato da bagagem. Ainda sobra comida para o vigia.'}
    ]
  },
  {
    id: 'barcos', activity: 'fish', title: 'A regata de cascas', scene: 'river', minAge: 8,
    text: 'Barcos de casca de noz aguardam a largada. Uma correnteza leva todos os favoritos para a mesma pedra.',
    choices: [
      {label: 'Lançar os barcos em duas alas', skill: 'command', xp: 1, chance: 30, gold: 5, result: 'Uma ala encalha. A outra leva a primeira bandeira e o prêmio de cobre.'},
      {label: 'Ler as bolhas na água', skill: 'fish', xp: 1, chance: 35, food: 3, result: 'As bolhas denunciam um cardume. Os barcos perdem a corrida, mas há jantar.'},
      {label: 'Instalar uma quilha de osso', skill: 'build', xp: 2, chance: 70, gold: 12, need: {skill: 'build', level: 1}, result: 'A noz cruza a linha de lado e ganha. Agora todos querem uma quilha igual.'}
    ]
  },
  {
    id: 'sombra', activity: 'duel', title: 'O rival da parede', scene: 'yard', minAge: 8,
    text: 'Sua sombra parece ter uma espada maior que a sua. O mestre dá uma vara de bambu a você e manda vencer.',
    choices: [
      {label: 'Ensaiar golpes sem parar', skill: 'duel', xp: 1, chance: 35, qi: 3, result: 'Uma nuvem cobre o sol. O rival some. O mestre declara vitória por desistência.'},
      {label: 'Ficar imóvel e respirar', result: 'A sombra baixa a guarda junto com você. O mestre sorri e guarda a vara.'}
    ]
  },
  {
    id: 'sopa', activity: 'cook', title: 'A sopa do dragão', scene: 'kitchen', minAge: 8,
    text: 'Bo confundiu pimenta com páprica. A primeira pessoa a provar a sopa não para de soluçar.',
    choices: [
      {label: 'Diluir o caldo com legumes', skill: 'cook', xp: 1, chance: 25, food: 3, result: 'A panela pequena enche duas grandes. O provador já consegue falar.'},
      {label: 'Levar uma tigela ao ferreiro', gold: 5, result: 'Ele acha o tempero suave e compra outra tigela para o ajudante.'},
      {label: 'Transformar a sopa em molho', skill: 'cook', xp: 2, chance: 70, gold: 9, food: 4, need: {skill: 'cook', level: 1}, result: 'Uma colher basta por prato. A cozinha vende seis potes de Fogo do Vale.'}
    ]
  },
  {
    id: 'varal', activity: 'duel', title: 'A bandeira mais alta', scene: 'yard', minAge: 8,
    text: 'O time de Mei prendeu a bandeira no varal. Quem derrubar uma túnica vai ter que lavar a roupa da semana.',
    choices: [
      {label: 'Desafiar Mei com o bambu', skill: 'duel', xp: 1, chance: 35, qi: 3, result: 'Você toca a fita do braço de Mei. Ela entrega a bandeira e salva as túnicas.'},
      {label: 'Enviar Bo pelo outro lado', skill: 'command', xp: 1, chance: 20, qi: 2, result: 'Enquanto você discute as regras, Bo tira a bandeira sem mexer no varal.'},
      {label: 'Cortar o laço num só movimento', skill: 'duel', xp: 2, chance: 70, qi: 7, need: {skill: 'duel', level: 1}, result: 'A ponta do bambu desfaz o nó. Até o time de Mei pede outra demonstração.'}
    ]
  },
  {
    id: 'grilo', title: 'O grilo do conselho', scene: 'hall', minAge: 8,
    text: 'Um grilo canta toda vez que o ancião começa a discursar. A família inteira evita olhar para a mesma bota.',
    choices: [
      {label: 'Localizar o grilo pelo som', result: 'Você respira devagar e escuta o grilo no forro. A bota era inocente.'},
      {label: 'Fazer uma gaiola de palha', skill: 'build', xp: 1, chance: 40, gold: 5, result: 'O ancião leva o cantor para o jardim e deixa uma moeda no seu lugar.'}
    ]
  },
  {
    id: 'ponte', title: 'A ponte dos pedágios', scene: 'village', minAge: 8,
    text: 'Dois grupos de crianças se declaram donos da ponte de tábuas. Cada um cobra uma castanha pela passagem.',
    choices: [
      {label: 'Propor uma guarda por turnos', skill: 'lead', xp: 1, chance: 20, food: 3, result: 'A primeira troca de guarda termina em piquenique no meio da ponte.'},
      {label: 'Vender passes de ida e volta', skill: 'trade', xp: 1, chance: 35, gold: 5, result: 'As duas margens aceitam seu passe. O barqueiro compra o primeiro por graça.'},
      {label: 'Organizar uma travessia falsa', skill: 'command', xp: 2, chance: 75, food: 7, need: {skill: 'command', level: 1}, result: 'Uma jangada de palha distrai a guarda. Sua equipe passa com as castanhas.'}
    ]
  },
  {
    id: 'lago', activity: 'fish', title: 'O anzol sem isca', scene: 'river', minAge: 8,
    text: 'O avô esqueceu as iscas em casa. Diz que um bom pescador consegue o jantar até com os bolsos vazios.',
    choices: [
      {label: 'Procurar minhocas na margem', skill: 'fish', xp: 1, chance: 40, food: 4, result: 'O avô pega o primeiro peixe. Você tira da água o maior deles.'},
      {label: 'Cozinhar raízes de lótus', skill: 'cook', xp: 1, chance: 25, food: 3, result: 'O avô examina a tigela e admite que esqueceu de dizer qual seria o jantar.'}
    ]
  },
  {
    id: 'peras', activity: 'duel', title: 'A pera do vencedor', scene: 'forest', minAge: 8,
    text: 'A última pera pende sobre o caminho. Sua turma quer usá-la como prêmio no treino de bambu.',
    choices: [
      {label: 'Competir no duelo de toques', skill: 'duel', xp: 1, chance: 35, qi: 3, result: 'Você tenta uma finta. Bo ganha de surpresa com um toque no cotovelo.'},
      {label: 'Repartir a pera entre a turma', result: 'Mei guarda as sementes para que os próximos aprendizes tenham um pomar.'}
    ]
  },
  {
    id: 'redes', activity: 'fish', title: 'A festa das lanternas', scene: 'river', minAge: 12,
    text: 'As lanternas da festa se prendem às redes do pescador. A correnteza empurra mais luzes para a armadilha.',
    choices: [
      {label: 'Recolher os peixes à mão', skill: 'fish', xp: 1, chance: 45, food: 5, result: 'As mangas ficam ensopadas. O pescador separa uma truta para sua família.'},
      {label: 'Guiar os barcos para o cais', skill: 'lead', xp: 1, chance: 20, gold: 7, result: 'Os remadores param de lançar lanternas e ajudam a recolher os papéis.'},
      {label: 'Soltar o cabo contra a corrente', skill: 'fish', xp: 2, chance: 80, food: 9, gold: 6, need: {skill: 'fish', level: 2}, result: 'A rede vira uma bolsa. As lanternas seguem viagem e a pesca fica a salvo.'}
    ]
  },
  {
    id: 'moinho', activity: 'build', title: 'O dente do moinho', scene: 'village', minAge: 12,
    text: 'A roda do moinho pula um dente a cada volta. Já há cinco sacos esperando e uma fila de gente com fome.',
    choices: [
      {label: 'Ajustar uma cunha de madeira', skill: 'build', xp: 1, chance: 25, gold: 8, result: 'A roda volta a girar devagar. O moleiro lhe paga pelo conserto provisório.'},
      {label: 'Assar os grãos em fogo baixo', skill: 'cook', xp: 1, chance: 35, food: 5, result: 'Os grãos tostados estalam. A primeira família leva um saquinho pelo caminho.'},
      {label: 'Entalhar um dente sob medida', skill: 'build', xp: 2, chance: 75, gold: 17, food: 3, need: {skill: 'build', level: 2}, result: 'A roda gira sem um salto. O último saco vira farinha antes da chuva.'}
    ]
  },
  {
    id: 'go', title: 'Uma pedra no tabuleiro', scene: 'hall', minAge: 12,
    text: 'A avó cerca seu grupo de pedras no jogo de go. Ela faz uma pausa para servir chá e deixa a saída aberta.',
    choices: [
      {label: 'Salvar as pedras do canto', skill: 'command', xp: 1, chance: 30, qi: 4, result: 'Você escapa do cerco e perde o centro. A avó vira o tabuleiro para explicar.'},
      {label: 'Perguntar por que ela recuou', result: 'A avó revela sua armadilha e o convida a ensinar as regras aos pequenos.'},
      {label: 'Trocar o canto pelo centro', skill: 'command', xp: 2, chance: 70, qi: 8, need: {skill: 'command', level: 2}, result: 'A avó larga o bule. Pela primeira vez, ela precisa contar os pontos no fim.'}
    ]
  },
  {
    id: 'jade', title: 'Uma pedra muito verde', scene: 'village', minAge: 12,
    text: 'O mascate garante que sua pedra é jade imperial. Na chuva, um fio de tinta verde escorre pelo seu dedo.',
    choices: [
      {label: 'Pedir o dinheiro de volta', skill: 'trade', xp: 1, chance: 35, gold: 8, result: 'O mascate devolve as moedas e muda o nome da banca para Pedras Pintadas.'},
      {label: 'Chamar os outros compradores', skill: 'lead', xp: 1, chance: 20, gold: 6, result: 'A fila de queixas dobra a esquina. A primeira cliente divide o reembolso.'},
      {label: 'Testar as pedras pelo Qi', skill: 'qi', xp: 2, chance: 70, qi: 7, gold: 10, need: {skill: 'qi', level: 2}, result: 'Uma lasca sem tinta vibra em sua mão. O artesão confirma que é jade de rio.'}
    ]
  },
  {
    id: 'tambor', activity: 'duel', title: 'O tambor rachado', scene: 'yard', minAge: 12,
    text: 'Na véspera da exibição, o tambor de treino racha. A turma perde o compasso e dois bastões se enroscam.',
    choices: [
      {label: 'Marcar o ritmo com os pés', skill: 'duel', xp: 1, chance: 35, qi: 4, result: 'O som das sandálias vira parte da exibição. O público acompanha com palmas.'},
      {label: 'Dar os sinais com bandeiras', skill: 'command', xp: 1, chance: 40, gold: 8, result: 'A última fileira enxerga as cores. O capitão encomenda um par de bandeiras.'}
    ]
  },
  {
    id: 'caravana', title: 'O carro atolado', scene: 'forest', minAge: 12,
    text: 'Uma carroça de chá afundou até o eixo. O condutor oferece a primeira caixa a quem tirar a roda da lama.',
    choices: [
      {label: 'Calçar a roda com galhos', skill: 'build', xp: 1, chance: 35, gold: 9, result: 'O cavalo encontra apoio. O condutor compra de volta uma parte do seu chá.'},
      {label: 'Distribuir a carga em cestos', skill: 'lead', xp: 1, chance: 20, food: 5, result: 'Os viajantes aceitam levar um cesto cada e oferecem um almoço na parada.'},
      {label: 'Negociar a entrega do chá', skill: 'trade', xp: 2, chance: 70, gold: 18, need: {skill: 'trade', level: 2}, result: 'A estalagem manda mulas buscar a carga. Você recebe pela entrega antecipada.'}
    ]
  },
  {
    id: 'peixe', activity: 'cook', title: 'Um peixe para o mestre', scene: 'kitchen', minAge: 12,
    text: 'O mestre recebe um peixe enorme e anuncia que vai cozinhar. A avó lhe entrega um avental e sussurra “socorro”.',
    choices: [
      {label: 'Ensinar o corte das postas', skill: 'cook', xp: 1, chance: 40, food: 5, result: 'O mestre aceita ser aprendiz por uma tarde. A avó enfim se senta para comer.'},
      {label: 'Separar as ovas para o viveiro', skill: 'fish', xp: 1, chance: 30, food: 4, result: 'O pescador leva as ovas ao tanque e deixa uma cesta de camarões.'}
    ]
  },
  {
    id: 'vigilia', title: 'Vigília no santuário', scene: 'hall', minAge: 12,
    text: 'Você e Mei devem manter a chama acesa até a troca da guarda. Ela está dormindo com a testa encostada no sino.',
    choices: [
      {label: 'Meditar ao lado da chama', skill: 'qi', xp: 1, chance: 40, qi: 5, result: 'A chama se curva no ritmo da sua respiração. O sino não toca uma única vez.'},
      {label: 'Acordar Mei e dividir a vigília', result: 'Mei assume a vigília e deixa chá quente para você.'}
    ]
  },
  {
    id: 'faixa', activity: 'duel', title: 'Uma faixa emprestada', scene: 'yard', minAge: 16,
    text: 'Seu adversário esqueceu a faixa exigida no torneio. O juiz já se prepara para lhe entregar a vitória.',
    choices: [
      {label: 'Emprestar sua faixa reserva', skill: 'duel', xp: 1, chance: 35, qi: 5, result: 'O duelo dura sete rodadas. No fim, ele mostra como leu a sua primeira finta.'},
      {label: 'Aceitar o prêmio e sair', gold: 13, result: 'Você leva a bolsa inteira. Na arquibancada, ninguém se levanta para aplaudir.'},
      {label: 'Propor uma luta de exibição', skill: 'duel', xp: 2, chance: 65, qi: 8, gold: 10, need: {skill: 'duel', level: 2}, result: 'O juiz autoriza bastões de treino. A plateia paga para ver a revanche.'}
    ]
  },
  {
    id: 'sal', activity: 'cook', title: 'O último saco de sal', scene: 'kitchen', minAge: 16,
    text: 'A estrada fechou e o peixe do mercado vai estragar. O sal da Casa só basta para metade da pesca.',
    choices: [
      {label: 'Escolher os peixes mais frescos', skill: 'fish', xp: 1, chance: 35, food: 6, result: 'Você salva os lotes da manhã e devolve os menores ao viveiro.'},
      {label: 'Vender sal ao dono da pousada', gold: 14, result: 'A pousada mantém o peixe no cardápio. As bancas menores fecham cedo.'},
      {label: 'Defumar a pesca com chá seco', skill: 'cook', xp: 2, chance: 80, food: 12, gold: 5, need: {skill: 'cook', level: 2}, result: 'O peixe dura até a estrada reabrir. O perfume de chá fica nas suas mangas.'}
    ]
  },
  {
    id: 'vau', title: 'A bandeira no vau', scene: 'river', minAge: 16,
    text: 'Uma chuva súbita corta a rota de treino. Aprendizes da Casa rival esperam do outro lado, sem capas.',
    choices: [
      {label: 'Montar um abrigo na margem', skill: 'build', xp: 1, chance: 40, gold: 10, result: 'O abrigo resiste à chuva. Os viajantes pagam pela madeira.'},
      {label: 'Mandar a patrulha buscar ajuda', skill: 'command', xp: 1, chance: 40, qi: 5, result: 'A equipe volta com cordas e lanternas. Todos cruzam pela ponte do norte.'},
      {label: 'Unir as duas patrulhas', skill: 'lead', xp: 2, chance: 75, gold: 17, food: 7, need: {skill: 'lead', level: 2}, result: 'Vocês abrem uma trilha segura. A Casa rival envia provisões em agradecimento.'}
    ]
  },
  {
    id: 'escriba', title: 'O nome que faltava', scene: 'hall', minAge: 16,
    text: 'A lista dos que ergueram o celeiro omite a família do pedreiro. Amanhã a inscrição será gravada em pedra.',
    choices: [
      {label: 'Contestar a lista no conselho', skill: 'lead', xp: 1, chance: 20, qi: 5, result: 'A viúva do pedreiro vê o nome dos filhos entrar na última linha.'},
      {label: 'Preparar uma placa de madeira', skill: 'build', xp: 1, chance: 40, gold: 11, result: 'Os artesãos pagam pela placa e a penduram logo acima da porta do celeiro.'}
    ]
  },
  {
    id: 'garca', title: 'A garça de uma asa', scene: 'forest', minAge: 16,
    text: 'Uma garça se debate numa linha de pesca abandonada. O capim ao redor já esconde o fio quase inteiro.',
    choices: [
      {label: 'Desfazer os nós da linha', result: 'A ave lhe dá uma bicada de despedida e alça voo por entre os pinheiros.'},
      {label: 'Cobrir a ave para acalmá-la', skill: 'qi', xp: 1, chance: 30, qi: 6, result: 'Seu pulso desacelera junto com o dela. A guardiã chega com uma tesoura.'},
      {label: 'Guiar o Qi pela asa presa', skill: 'qi', xp: 2, chance: 75, qi: 10, need: {skill: 'qi', level: 2}, result: 'A asa relaxa e desliza para fora do laço. Uma pena prateada fica no chão.'}
    ]
  },
  {
    id: 'cozinha', title: 'A troca da guarda', scene: 'village', minAge: 16,
    text: 'A guarda trocou de turno sem comer. O novo capitão quer que a patrulha saia antes que o portão feche.',
    choices: [
      {label: 'Preparar pães para a ronda', skill: 'cook', xp: 1, chance: 40, food: 6, result: 'Os guardas partem com pães quentes nas mangas. O forno ainda rende uma leva.'},
      {label: 'Revezar duplas na muralha', skill: 'command', xp: 1, chance: 35, gold: 11, result: 'Todas as duplas comem sem deixar postos vazios. O capitão paga pela escala.'}
    ]
  },
  {
    id: 'enchente', title: 'A água no celeiro', scene: 'village', minAge: 18,
    text: 'A enchente ameaça os grãos da Casa e as casas do bairro baixo. O conselho põe a chave do celeiro em sua mão.',
    choices: [
      {label: 'Abrir o celeiro aos moradores', skill: 'lead', xp: 1, chance: 35, qi: 6, result: 'As famílias sobem ao sótão e levam os sacos de grãos com elas.'},
      {label: 'Levar os grãos ao templo', skill: 'command', xp: 1, chance: 40, food: 8, result: 'A guarda resgata as sacas. Os moradores se reúnem no pátio do templo.'},
      {label: 'Desviar a água pelo canal velho', skill: 'build', xp: 2, chance: 80, food: 12, gold: 15, need: {skill: 'build', level: 3}, result: 'A comporta cede no ponto certo. A água passa longe das casas e do celeiro.'}
    ]
  },
  {
    id: 'selo', title: 'O selo de duas Casas', scene: 'hall', minAge: 18,
    text: 'Duas Casas reclamam a renda da mesma ponte. Seu nome aparece na ata como responsável por mediar a disputa.',
    choices: [
      {label: 'Propor a divisão do pedágio', skill: 'trade', xp: 1, chance: 40, gold: 15, result: 'A primeira renda é dividida em três bolsas. A menor paga sua mediação.'},
      {label: 'Ouvir primeiro os barqueiros', skill: 'lead', xp: 1, chance: 20, qi: 6, result: 'Os barqueiros mostram o antigo acordo. Os anciãos devolvem a palavra a você.'},
      {label: 'Firmar um pacto de manutenção', skill: 'lead', xp: 2, chance: 75, gold: 25, qi: 7, need: {skill: 'lead', level: 3}, result: 'As Casas assinam juntas. Seu selo fica entre os dois no livro do conselho.'}
    ]
  },
  {
    id: 'passo', title: 'As fogueiras do desfiladeiro', scene: 'forest', minAge: 18,
    text: 'Há vinte fogueiras na trilha e só quatro tigelas no acampamento. Seus batedores aguardam uma ordem.',
    choices: [
      {label: 'Chamar o líder para um duelo', skill: 'duel', xp: 1, chance: 40, qi: 7, result: 'O líder aceita bastões sem lâmina. Ao terceiro toque, libera a passagem.'},
      {label: 'Oferecer comida aos viajantes', skill: 'cook', xp: 1, chance: 35, gold: 14, result: 'São mercadores assustados com lobos. Eles pagam pelo jantar e pela escolta.'},
      {label: 'Reconhecer a falsa guarnição', skill: 'command', xp: 2, chance: 80, gold: 23, food: 9, need: {skill: 'command', level: 3}, result: 'A patrulha encontra quatro mercadores e guia a carga de volta ao vale.'}
    ]
  },
  {
    id: 'chaves', title: 'O peso das chaves', scene: 'yard', minAge: 18,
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
  {id:'volta', activity: 'fish',once:true,minAge:8,scene:'river',title:'Uma velha conhecida',
    text:'Você reconhece um brilho dourado entre os juncos. A carpa voltou! Bo segura a rede.',
    choices:[
      {label:'Pedir a ajuda de Bo',skill:'lead',xp:1, chance: 20,food:4,result:'Bo cerca os peixes pequenos. Vocês repartem a pesca com a cozinha.'},
      {label:'Soltar a rede no rio',skill:'build',xp:1, chance: 35,qi:2,result:'O nó que você dá no cabo segura a rede contra a corrente.'},
      {label:'Seguir as bolhas da carpa',skill:'fish',xp:2, chance: 65,qi:9,need:{skill:'fish',level:1},result:'Você a alcança e a solta. Uma escama de ouro fica em sua mão.'}
    ]},
  {id:'bo', activity: 'fish',once:true,minAge:8,scene:'river',title:'A promessa de Bo',
    text:'Bo guardou a linha que você soltou da raiz. Hoje ele trouxe duas varas e um mapa.',
    choices:[
      {label:'Lançar o anzol com Bo',skill:'fish',xp:1, chance: 35,food:5,result:'Dois peixes na mesma linha! Bo ri até quase cair na água.'},
      {label:'Fazer a isca de arroz',skill:'cook',xp:1, chance: 30,food:3,result:'A carpa leva a isca. Bo pede a receita para o jantar.'},
      {label:'Guiar Bo pelo atalho',skill:'lead',xp:2, chance: 65,gold:12,need:{skill:'lead',level:1},result:'Atrás dos juncos, vocês encontram uma balsa e ganham um dia de trabalho.'}
    ]},
  {id:'selo-da-casa',once:true,minAge:18,scene:'hall',title:'O selo é seu',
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
    id: 'pedra-lisa', activity: 'fish', scene: 'river', minAge: 8, title: 'A pedra lisa',
    text: 'Você prometeu guardar o melhor lugar para {nome}. Agora dois meninos estão pescando lá. Um deles acaba de fisgar uma truta.',
    choices: [
      {label: 'Ceder meu lugar a {nome}', opinion: 5, result: 'Vocês se apertam na margem. Um par de sandálias acaba dentro do rio.'},
      {label: 'Pedir que todos se revezem', skill: 'lead', xp: 1, chance: 20, result: 'Cada pessoa tem direito a três lançamentos. Os meninos fazem a contagem em voz alta.', miss: 'Ninguém concorda sobre a ordem. Quando vocês chegam a um acordo, as trutas já sumiram.'},
      {label: 'Ficar com o cardume', opinion: -4, food: 3, result: 'Você enche o cesto, mas {nome} recolhe a vara e vai embora sem se despedir.'}
    ]
  },
  {
    id: 'anel-na-linha', activity: 'fish', scene: 'river', minAge: 8, title: 'O anel do rio',
    text: 'Seu anzol traz um anel de cobre. {nome} reconhece a inscrição e pede segredo. A família acredita que a joia foi roubada.',
    choices: [
      {label: 'Devolver em segredo', opinion: 6, result: 'O anel desaparece numa manga. “Vou contar a verdade na hora do chá.”'},
      {label: 'Levar o anel ao conselho', opinion: -5, gold: 4, result: 'O conselho retira a acusação e paga a recompensa. {nome} evita seu olhar.'},
      {label: 'Pedir que {nome} conte agora', opinion: 2, skill: 'lead', xp: 1, chance: 60, need: {skill: 'lead', level: 1}, result: '“Eu perdi o anel.” A confissão mal termina e a turma já está de volta ao rio.', miss: 'Vocês ensaiam a frase três vezes. {nome} ainda precisa de tempo.'}
    ]
  },
  {
    id: 'margem-secreta', activity: 'fish', scene: 'river', minAge: 8, title: 'O segredo dos juncos',
    text: '{nome} marcou um pesqueiro secreto com uma fita azul. Um barqueiro oferece cinco moedas para saber onde ficam os peixes.',
    choices: [
      {label: 'Recusar a oferta', opinion: 3, result: 'O barco segue viagem. Do outro lado dos juncos, {nome} ergue a mão em agradecimento.'},
      {label: 'Apontar a fita', opinion: -7, gold: 5, result: 'As moedas tilintam na sua mão. {nome} desamarra a fita e guarda o cesto vazio.'},
      {label: 'Procurar outro cardume', skill: 'fish', xp: 1, chance: 70, gold: 5, need: {skill: 'fish', level: 1}, result: 'Você vê três caudas junto à ponte. O barqueiro paga sem pedir detalhes.', miss: 'Era só uma folha de lótus dobrada. O barqueiro ri e guarda as moedas.'}
    ]
  },
  {
    id: 'boia-vermelha', activity: 'fish', scene: 'river', minAge: 8, title: 'A boia vermelha',
    text: 'A boia afunda. Uma tartaruga põe a cabeça para fora e apoia o queixo nela.',
    choices: [
      {label: 'Deixar a boia de travesseiro', result: 'A tartaruga fecha os olhos. Você também cochila um pouco.'},
      {label: 'Puxar a linha devagar', result: 'Ela pega carona até a margem, desce da boia e vai embora.'}
    ]
  },
  {
    id: 'risco-na-areia', activity: 'duel', scene: 'yard', minAge: 8, title: 'Um pé fora',
    text: 'A turma aplaude sua vitória sobre {nome}. Só vocês dois viram seu calcanhar sair do círculo antes do golpe final.',
    choices: [
      {label: 'Admitir que pisei fora', opinion: 6, result: '{nome} ergue seu braço mesmo assim. A turma pede outra rodada.'},
      {label: 'Aceitar o prêmio em silêncio', gold: 3, opinion: -6, result: 'O juiz entrega a bolsa. {nome} apaga a marca do seu calcanhar com a ponta do pé.'},
      {label: 'Pedir uma revanche', skill: 'duel', xp: 1, chance: 45, opinion: 2, result: 'Desta vez você vence com os dois pés bem no centro.', miss: 'Na primeira finta, você pisa além da linha. A turma inteira vê.'}
    ]
  },
  {
    id: 'golpe-esquecido', activity: 'duel', scene: 'yard', minAge: 8, title: 'O passo esquecido',
    text: '{nome} esquece o último passo da demonstração. A primeira fila começa a rir. Você ainda está com o bastão no ar.',
    choices: [
      {label: 'Fingir que errei também', opinion: 4, result: 'A turma ri da dupla. De perto, você ouve um “obrigado”.'},
      {label: 'Terminar a sequência a sós', skill: 'duel', xp: 1, chance: 50, opinion: -3, result: 'A plateia aplaude. {nome} sai do círculo sem fazer a saudação.', miss: 'Você esquece o passo seguinte e precisa pedir ajuda à mestra.'},
      {label: 'Voltar um passo e dar o sinal', skill: 'duel', xp: 1, chance: 70, need: {skill: 'duel', level: 1}, opinion: 5, result: 'Os dois bastões tocam o chão ao mesmo tempo. A turma pede bis.'}
    ]
  },
  {
    id: 'fita-amarela', activity: 'duel', scene: 'yard', minAge: 8, title: 'A fita amarela',
    text: 'Seu time já está completo. {nome} chega para treinar com uma fita amarela, igual à sua. Ainda falta alguém na equipe rival.',
    choices: [
      {label: 'Trocar de equipe com {nome}', opinion: 4, result: 'Você recebe uma fita azul. Do lado amarelo, {nome} faz uma reverência.'},
      {label: 'Mandar {nome} para o outro time', opinion: -2, skill: 'command', xp: 1, chance: 30, result: 'O duelo começa. É difícil defender a bandeira de alguém que conhece todos os seus sinais.'},
      {label: 'Montar três equipes menores', skill: 'command', xp: 1, chance: 60, need: {skill: 'command', level: 1}, result: 'Agora há três bandeiras para defender. A mestra corre para buscar uma fita verde.'}
    ]
  },
  {
    id: 'palha-no-chao', activity: 'duel', scene: 'yard', minAge: 8, title: 'Rendição inesperada',
    text: 'Antes mesmo do primeiro golpe, o boneco de treino se dobra ao meio numa reverência perfeita.',
    choices: [
      {label: 'Retribuir a reverência', result: 'Bo anuncia o primeiro empate da turma contra um monte de palha.'},
      {label: 'Endireitar o boneco', result: 'O boneco fica em pé. A cabeça rola pelo pátio.'}
    ]
  },
  {
    id: 'tigela-lascada', activity: 'cook', scene: 'kitchen', minAge: 8, title: 'A tigela lascada',
    text: 'A visita de honra pede a tigela azul. {nome} pede que você a guarde. É a última peça pintada pela avó.',
    choices: [
      {label: 'Guardar a tigela no armário', opinion: 5, result: 'A visita recebe uma tigela branca. {nome} embrulha a azul num pano macio.'},
      {label: 'Servir na tigela azul', opinion: -3, gold: 3, result: 'A visita elogia a pintura e deixa uma gorjeta. {nome} confere cada lasca na borda.'},
      {label: 'Pintar flores de molho no prato', skill: 'cook', xp: 1, chance: 65, need: {skill: 'cook', level: 1}, opinion: 3, result: 'A visita pede uma segunda flor para o pão. A tigela azul fica na prateleira.', miss: 'As pétalas se juntam numa poça. A visita pede uma colher.'}
    ]
  },
  {
    id: 'receita-dobrada', activity: 'cook', scene: 'kitchen', minAge: 8, title: 'A receita dobrada',
    text: '{nome} emprestou uma receita com o pedido de não fazer cópias. A dona da pousada quer servir esses bolinhos na festa.',
    choices: [
      {label: 'Convidar {nome} para cozinhar', opinion: 5, skill: 'lead', xp: 1, chance: 20, result: 'A pousadeira abre a cozinha para vocês. A receita volta ao bolso de quem a escreveu.'},
      {label: 'Vender uma cópia', opinion: -8, gold: 7, result: 'A pousada anuncia os bolinhos na janela. {nome} pede a receita de volta.'},
      {label: 'Oferecer outra receita', skill: 'cook', xp: 1, chance: 40, gold: 4, result: 'A pousadeira experimenta sua versão com gengibre e faz uma encomenda.', miss: 'Ela prova uma ponta e devolve o prato. “Prefiro os de antes.”'}
    ]
  },
  {
    id: 'prato-vazio', activity: 'cook', scene: 'kitchen', minAge: 8, title: 'O lugar vazio',
    text: 'Você reservou o último pão para {nome}. Um aprendiz faminto aparece à porta. A cesta já está vazia.',
    choices: [
      {label: 'Cumprir a promessa', opinion: 3, result: '{nome} chega a tempo de comer o pão ainda quente. O aprendiz segue para o pomar.'},
      {label: 'Entregar o pão ao aprendiz', opinion: -3, result: 'O aprendiz come até a última migalha. Mais tarde, {nome} pergunta por que você não avisou.'},
      {label: 'Dividir e completar com caldo', skill: 'cook', xp: 1, chance: 35, result: 'Sobram duas tigelas vazias e uma discussão sobre quem vai lavá-las.'}
    ]
  },
  {
    id: 'nuvem-farinha', activity: 'cook', scene: 'kitchen', minAge: 8, title: 'Pegadas de farinha',
    text: 'Uma nuvem de farinha cobre a bancada. Quatro pegadas minúsculas atravessam a massa e somem atrás do pote de mel.',
    choices: [
      {label: 'Espiar atrás do pote', result: 'Um lagarto branco de farinha espirra e volta a ser verde.'},
      {label: 'Alisar a massa', result: 'Você passa o rolo. Quando olha de novo, há mais quatro pegadas.'}
    ]
  },
  {
    id: 'nomes-no-banco', activity: 'build', scene: 'yard', minAge: 8, title: 'Dois nomes no banco',
    text: 'Só há espaço para uma assinatura no banco que você e {nome} montaram. Amanhã ele vai para o salão.',
    choices: [
      {label: 'Oferecer o espaço a {nome}', opinion: 5, result: '{nome} grava uma letra bem pequena e deixa o resto para você.'},
      {label: 'Assinar e cobrar pelo banco', gold: 5, opinion: -5, result: 'A oficina paga pela peça. {nome} recolhe as ferramentas sem dizer palavra.'},
      {label: 'Entalhar as duas iniciais', skill: 'build', xp: 1, chance: 65, opinion: 3, need: {skill: 'build', level: 1}, result: 'As letras dividem o mesmo traço. O banco ganha a primeira marca da dupla.', miss: 'As letras parecem uma garça torta. Vocês decidem adotar a garça.'}
    ]
  },
  {
    id: 'tabua-de-cedro', activity: 'build', scene: 'forest', minAge: 8, title: 'A última tábua',
    text: 'Você marcou a última tábua de cedro para fazer um carrinho. {nome} quer usá-la para consertar a ponte do jardim.',
    choices: [
      {label: 'Ceder a madeira para a ponte', opinion: 4, result: '{nome} conserta a passagem. O primeiro a testar a tábua é um gato.'},
      {label: 'Fazer meu carrinho', opinion: -2, skill: 'build', xp: 1, chance: 40, result: 'As rodas giram bem. Ao chegar à ponte, você precisa dar meia-volta.'},
      {label: 'Fazer rodas com as sobras', opinion: 3, skill: 'build', xp: 1, chance: 55, result: 'O carrinho cruza a ponte nova com quatro rodas de cedro.', miss: 'A ponte fica pronta, mas o carrinho só sabe andar em círculos.'}
    ]
  },
  {
    id: 'chave-da-oficina', activity: 'build', scene: 'yard', minAge: 8, title: 'A chave da oficina',
    text: 'Você encontra a chave da oficina no chão. {nome} perdeu a chave e pede que você a devolva sem contar a ninguém.',
    choices: [
      {label: 'Pendurar a chave de volta', opinion: 4, result: 'A chave volta ao gancho. {nome} respira fundo e confere os bolsos outra vez.'},
      {label: 'Contar ao mestre da oficina', opinion: -4, gold: 2, result: 'O mestre paga pela busca. {nome} agora precisa conferir as chaves de toda a Casa.'},
      {label: 'Fazer um chaveiro de madeira', opinion: 2, skill: 'build', xp: 1, chance: 45, result: 'O peixe de madeira é grande demais para cair pelo buraco no bolso.'}
    ]
  },
  {
    id: 'janela-torta', activity: 'build', scene: 'yard', minAge: 8, title: 'A janela torta',
    text: 'Pela janela de papel que você acabou de montar, o pico da montanha parece usar um chapéu de nuvens.',
    choices: [
      {label: 'Chamar a turma para ver', result: 'Quando todos chegam, o chapéu já virou um bigode.'},
      {label: 'Apreciar a vista em silêncio', result: 'O vento leva o chapéu de uma montanha para outra.'}
    ]
  }
);

// Uma relação estabelecida também pode voltar à cena, sem novo sorteio de opinião.
JadeStories.push(
  {id:'capa',minAge:8,bond:'Amizade',scene:'forest',title:'Uma capa para dois',
    text:'A chuva engrossa. {nome} atravessou o pátio para trazer sua capa, mas agora precisa voltar até a ponte.',
    choices:[
      {label:'Voltar junto debaixo da capa',opinion:4,result:'Com quatro pés e uma capa só, vocês chegam à ponte aos tropeços, rindo.'},
      {label:'Oferecer a capa e correr',skill:'duel',xp:1,chance:25,result:'Você salta as poças. Na última, perde uma sandália. {nome} volta para buscá-la.'},
      {label:'Guardar a capa só para mim',opinion:-8,result:'Do outro lado da ponte, {nome} torce as mangas em silêncio.'}
    ]},
  {id:'desagravo',minAge:8,bond:'Rivalidade',scene:'hall',title:'Um nome a menos',
    text:'Seu nome sumiu da lista da festa. {nome} ainda tem tinta na ponta dos dedos. O salão inteiro está ouvindo.',
    choices:[
      {label:'Pedir uma trégua em particular',opinion:9,result:'Quando você volta, há dois lugares na ponta da mesa. É um começo.'},
      {label:'Sair sem dizer nada',result:'Lá fora, os músicos ensaiam. Você ouve o primeiro número antes de todos.'},
      {label:'Propor uma mesa sem lugares marcados',need:{skill:'lead',level:1},skill:'lead',chance:50,xp:1,opinion:3,result:'A primeira pessoa a se sentar ao seu lado é {nome}.'}
    ]}
);
