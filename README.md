# Casas de Jade

Jogo de estratégia e cultivo para uma pessoa, em português. Você lidera uma Casa com oito membros em um vale onde dez outras Casas disputam cinco cidades. Para vencer, conquiste o apoio de três cidades e leve pelo menos um membro ao estágio de Alma nascente. A partida pode continuar depois da vitória.

## Como jogar

Abra `index.html` em um navegador atualizado com a pasta `assets` e os arquivos do projeto ao lado. O jogo funciona offline, sem instalação. No celular, use de preferência a versão em arquivo único descrita abaixo.

**No celular**, jogue em pé ou deitado. Use os botões de zoom ou a pinça de dois dedos e arraste a árvore. O botão com a mira restaura a visão inicial. Em telas verticais, use **Guarda** e **Bens** para alternar entre tropas e propriedades. Em **Mundo**, toque numa cidade e use **Mapa** para retornar. A partida é local a cada navegador e endereço.

A campanha começa pausada. Na primeira partida, selecione Shen Yun e use **Cultivar** duas vezes. Em **Domínios**, recrute 50 soldados e confira a previsão da próxima estação. Em **Mundo**, escolha uma segunda cidade e construa um entreposto. Antes de disputar o apoio do conselho, compare sua influência com a da Casa rival mais forte.

- **Linhagem** — toque em um retrato para selecioná-lo e toque de novo para abrir as decisões. Arraste a árvore e use a roda do mouse ou dois dedos para ampliar. A linha verde indica orientação e a vermelha indica cobrança de Qi.
- **Mundo** — cada cidade tem duas Casas locais e uma relíquia. Mantenha pelo menos uma propriedade ativa na cidade e iguale ou supere o poder do maior rival. Uma disputa bem-sucedida custa 300 de ouro na sede ou 500 fora dela. É possível conquistar um apoio por estação. Cada aliança rende 8 de Qi por estação.
- **Domínios** — cada pessoa, inclusive a chefia, administra até dois bens. Fazendas produzem comida, forjas produzem kits, entrepostos rendem ouro, quartéis abrigam tropas e santuários geram Qi. Um bem sem gestor fica inativo.
- **Mercado** — compre e venda lotes de 50. A oferta, a demanda civil, as colheitas e as compras das guardas locais alteram os preços. Comprar kits antes dos rivais pode impedir o recrutamento deles. O frete fora da sede já está no preço.
- **Tempo** — o triângulo inicia ou pausa o relógio. O botão depois de 4× avança uma estação. Fora dos controles, use a barra de espaço para iniciar ou pausar, a seta para a direita para avançar e Esc para abrir o menu. Um ano dura quatro estações.

## Quem recebe o poder

A chefia pode comandar 150 soldados e os demais membros começam com limite de 50. Cada nível de quartel dá 250 vagas à Casa e ao seu gestor. Recrute ou transfira grupos de 50 em **Domínios**. Trocar o gestor de um quartel muda o limite de comando. Redistribua a guarda excedente para recuperar a força perdida.

Recrutar 50 soldados custa 150 de ouro e 50 kits. Cada soldado consome uma unidade de ouro e uma de comida por estação. O desgaste atinge 10% dos equipamentos em uso, com arredondamento para cima. Cada kit repara uma avaria. Sem suprimentos, a moral cai e pode haver deserção.

Abaixo de 70 de lealdade, o gestor retém parte da produção e a guarda dele perde força. Abaixo de 20, ele deixa a Casa com a própria guarda. Exigir Qi dá um retorno imediato a cada estação, mas põe em risco a lealdade. Orientar alguém consome Qi e acelera seu cultivo.

Cultivar prolonga a vida. Escolha um sucessor com pelo menos Fundação e 50 de lealdade. Se a chefia morrer, o sucessor elegível assume a guarda do antecessor. Na falta de uma indicação válida, assume o membro elegível de maior estágio, com desempate por lealdade. Sem sucessor, a campanha termina. Os bens ficam vagos até nova nomeação.

## Gerar outro mundo e salvar

No menu **☰ → Novo mundo**, escolha a semente e, se quiser, o nome da Casa. Use `Jade-108` para repetir a campanha inicial. Uma mesma semente reproduz as cidades, os personagens iniciais, as Casas rivais e os estoques. A cartografia usa seu próprio gerador e abrir o mapa não altera os sorteios da partida.

O progresso é salvo neste navegador quando o armazenamento local está disponível. O menu permite **Guardar cópia** e **Recuperar cópia**. A recuperação troca a campanha ativa pela reserva. Criar um mundo substitui a reserva pela partida anterior. Limpar os dados do navegador ou mudar de endereço pode tornar a partida indisponível. O relógio para quando a aba é ocultada.

## Desenvolvimento

Use Node.js 18 ou mais recente para os testes e a distribuição. Não há pacotes para instalar.

```sh
node --test tests.cjs
node pack.cjs
```

O segundo comando cria `dist/Casas-de-Jade.html` com os scripts, os estilos e as ilustrações incorporados. Basta copiar esse arquivo para outro aparelho. Para servir a pasta localmente com Python, use `python3 -m http.server 8000 --bind 127.0.0.1` e abra [o jogo](http://127.0.0.1:8000/).

| Arquivo | Responsabilidade |
| --- | --- |
| `game.js` | Semente, personagens, vínculos, cultivo, sucessão, influência e vitória |
| `economy.js` | Produção, preços, tropas, comandantes e compras dos rivais |
| `map.js` | Geração e desenho do mapa em SVG |
| `render.js` | Árvore e controles em Canvas 2D |
| `app.js` | Interface, relógio, eventos e persistência local |
| `assets/` | Ilustrações originais do vale e 16 retratos |

## Escopo do protótipo

A Casa do jogador comporta até 16 membros vivos. O estoque é comum e as entregas são imediatas. As Casas rivais têm liderança, tesouro, tropas e influência próprios. A simulação dos rivais não inclui a árvore completa de discípulos. As disputas são resolvidas por influência, sem batalhas táticas ou multijogador.
