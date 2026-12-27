# Casas de Jade

[Jogar no navegador](https://casas-de-jade.magicwatermelon32.chatgpt.site)

RPG narrativo de estratégia e cultivo em português. Yun começa com oito anos, uma vara de pesca e um amigo em apuros. Uma escolha no rio muda o reencontro dos dois no ano seguinte.

## Primeiros passos

Cada cena tem de duas a quatro escolhas. Veja a habilidade que você vai praticar e quantas horas a decisão leva. Uma opção com cadeado mostra o nível necessário. Sempre há pelo menos duas opções livres.

- **História** mostra uma situação de cada vez. Toque em uma opção, leia o resultado e continue.
- **Habilidades** mostra o nível de cada uma das oito habilidades, de 0 a 5. A partir dos 12 anos, pratique uma delas por uma hora, uma vez por dia, antes de decidir.
- **Diário** guarda as últimas 80 lembranças e mostra suas economias.
- **Casa** abre aos 18 anos. Você pode voltar à história a qualquer momento.

Durante a infância, jogue um dia marcante por ano, com três decisões. Aos 16, torne-se herdeiro. Aos 18, assuma o selo da Casa com os recursos e talentos que reuniu. O relógio anda de duas a quatro horas por escolha e só avança quando você age. Depois da posse, três decisões passam uma estação. O ano tem quatro estações.

## Como jogar

Para rodar offline, abra `index.html` com a pasta `assets` e os outros arquivos ao lado. Para o celular, o link acima abre o jogo direto no navegador.

Na fase adulta, conquiste o apoio de três cidades e leve um membro a Alma nascente para vencer. Continue jogando depois da vitória, se quiser. Em **Domínios**, veja a produção antes de recrutar. Em **Mundo**, escolha uma segunda cidade e construa um entreposto. Compare sua influência com a Casa rival mais forte antes de disputar o apoio do conselho.

- **Linhagem** — toque em um retrato para selecioná-lo e toque de novo para abrir as decisões. Arraste a árvore e use a roda do mouse ou dois dedos para ampliar. A linha verde indica orientação e a vermelha indica cobrança de Qi.
- **Mundo** — cada cidade tem duas Casas locais e uma relíquia. Mantenha pelo menos uma propriedade ativa na cidade e iguale ou supere o poder do maior rival. Uma disputa bem-sucedida custa 300 de ouro na sede ou 500 fora dela. É possível conquistar um apoio por estação. Cada aliança rende 8 de Qi por estação.
- **Domínios** — cada pessoa, inclusive a chefia, administra até dois bens. Fazendas produzem comida, forjas produzem kits, entrepostos rendem ouro, quartéis abrigam tropas e santuários geram Qi. Um bem sem gestor fica inativo.
- **Mercado** — compre e venda lotes de 50. A oferta, a demanda civil, as colheitas e as compras das guardas locais alteram os preços. Comprar kits antes dos rivais pode impedir o recrutamento deles. O frete fora da sede já está no preço.
- **Tempo da versão clássica** — o triângulo inicia ou pausa o relógio. O botão depois de 4× avança uma estação. Fora dos controles, use a barra de espaço para iniciar ou pausar, a seta para a direita para avançar e Esc para abrir o menu. Um ano dura quatro estações.

## Quem recebe o poder

A chefia pode comandar 150 soldados e os demais membros começam com limite de 50. Cada nível de quartel dá 250 vagas à Casa e ao seu gestor. Recrute ou transfira grupos de 50 em **Domínios**. Trocar o gestor de um quartel muda o limite de comando. Redistribua a guarda excedente para recuperar a força perdida.

Recrutar 50 soldados custa 150 de ouro e 50 kits. Cada soldado consome uma unidade de ouro e uma de comida por estação. O desgaste atinge 10% dos equipamentos em uso, com arredondamento para cima. Cada kit repara uma avaria. Sem suprimentos, a moral cai e pode haver deserção.

Abaixo de 70 de lealdade, o gestor retém parte da produção e a guarda dele perde força. Abaixo de 20, ele deixa a Casa com a própria guarda. Exigir Qi dá um retorno imediato a cada estação, mas põe em risco a lealdade. Orientar alguém consome Qi e acelera seu cultivo.

Cultivar prolonga a vida. Escolha um sucessor com pelo menos Fundação e 50 de lealdade. Se a chefia morrer, o sucessor elegível assume a guarda do antecessor. Na falta de uma indicação válida, assume o membro elegível de maior estágio, com desempate por lealdade. Sem sucessor, a campanha termina. Os bens ficam vagos até nova nomeação. As habilidades permanecem como legado da Casa depois da sucessão.

## Gerar outro mundo e salvar

No menu **☰ → Nova história**, escolha a semente e, se quiser, o nome da Casa. Use `Jade-108` para jogar com o mapa clássico. Uma mesma semente reproduz as cidades, os personagens iniciais, as Casas rivais e os estoques. A cartografia usa seu próprio gerador e abrir o mapa não altera os sorteios da partida.

O progresso é salvo neste navegador quando o armazenamento local está disponível. O menu permite **Guardar cópia** e **Recuperar cópia**. A recuperação troca a campanha ativa pela reserva. Criar um mundo substitui a reserva pela partida anterior. Limpar os dados do navegador ou mudar de endereço pode tornar a partida indisponível. A opção **Abrir campanha anterior** aparece quando existe um salvamento da primeira versão no mesmo navegador. Ela mantém a partida antiga e permite retomar a história pela cópia de reserva.

## Desenvolvimento

Use Node.js 18 ou mais recente para os testes e a distribuição. Não há pacotes para instalar.

```sh
node --test tests.cjs life.test.cjs
node pack.cjs
```

O segundo comando cria `dist/Casas-de-Jade.html` com os scripts, os estilos e as ilustrações incorporados. Basta copiar esse arquivo para outro aparelho. Para servir a pasta localmente com Python, use `python3 -m http.server 8000 --bind 127.0.0.1` e abra [o jogo](http://127.0.0.1:8000/).

| Arquivo | Responsabilidade |
| --- | --- |
| `life.js` e `stories.js` | Relógio, 39 cenas, habilidades, sorteios e herança |
| `life-view.js` e `life.css` | Leitura, escolhas, treino e diário |
| `game.js` | Semente, personagens, vínculos, cultivo, sucessão, influência e vitória |
| `economy.js` | Produção, preços, tropas, comandantes e compras dos rivais |
| `map.js` | Geração e desenho do mapa em SVG |
| `render.js` | Árvore e controles em Canvas 2D |
| `app.js` | Interface, relógio, eventos e persistência local |
| `assets/` | Seis cenários, o vale, quatro idades de Yun e 16 retratos |

## Escopo do protótipo

A Casa do jogador comporta até 16 membros vivos. O estoque é comum e as entregas são imediatas. As Casas rivais têm liderança, tesouro, tropas e influência próprios. A simulação dos rivais não inclui a árvore completa de discípulos. As disputas são resolvidas por influência, sem batalhas táticas ou multijogador.
