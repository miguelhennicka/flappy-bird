# SKY HOP — Art Direction v1

> Status: direção visual definida; implementação integral ainda em andamento. Este documento não declara os assets listados como integrados.

## Conceito: Cartógrafos do Céu

SKY HOP é uma aventura arcade sobre um pequeno mensageiro que cruza arquipélagos suspensos. O universo deve parecer artesanal: formas de pixel legíveis, silhuetas simples, cores atmosféricas e pequenos detalhes de cenário que contam a história dos lugares.

A arte deve ser coesa e funcional. Obstáculos e personagem têm prioridade de contraste; decoração nunca deve competir com a rota de voo.

## Paleta-base

| Uso | Cor | Hex |
|---|---|---|
| Tinta/contorno | Azul-noite | `#17283D` |
| Sombra profunda | Marinho | `#243E5C` |
| Céu claro | Azul névoa | `#75D5EF` |
| Luz quente | Dourado | `#FFD45A` |
| Papel/realce | Creme | `#FFF2C9` |
| Folhagem | Verde vale | `#477E68` |
| Madeira/terra | Terracota | `#A96F54` |
| Destaque frio | Menta | `#9DD8D0` |

Cada bioma pode ter cores locais, mas deve preservar o azul-noite como cor de contorno e o creme como cor de leitura. A paleta específica dos dez biomas permanece em `js/biomes.js`.

## Regras de pixel art

- Renderização com `imageSmoothingEnabled = false`.
- Escala inteira sempre que possível; evitar filtros de suavização.
- Silhuetas externas com contorno escuro consistente.
- Sombreamento em blocos de cor, sem gradientes fotográficos.
- Evitar ruído de pixels, brilho excessivo, bordas aleatórias e detalhes menores que desapareçam em telas móveis.
- Personagem deve ter leitura imediata em tamanho de gameplay.

## Personagens e animação

O jogo tem skins cosméticas selecionáveis. Cada skin precisa de arte identificável própria, não apenas recoloração.

Estados necessários por personagem:
- `idle`: ciclo sutil em loop, sem deslocamento de pivô.
- `fly`: batida de asas em loop, estado principal durante a partida.
- `fall`: queda com asas recolhidas ou corpo inclinado.
- `hit`: reação curta, se dano for introduzido.
- `death`: encerramento sem loop.
- `special`: somente se uma habilidade for adicionada.

Formato recomendado: PNG com frames de tamanho uniforme e manifesto JSON com dimensões, ordem, FPS e pivô. Atualização por delta time. Não simular animação frame a frame repetindo uma imagem, rotacionando-a ou apenas deslocando-a.

**Estado atual auditado:** `assets/characters/sky-courier.png` e `moon-raven.png` são imagens estáticas. O jogo ainda não possui spritesheets animados de personagem. A implementação desses estados está pendente.

## Cenários e biomas

Os dez biomas existentes são: Vale Verde, Cidade Pixel, Floresta Encantada, Deserto Antigo, Reino Congelado, Mundo Vulcânico, Oceano Celestial, Cidade Cyberpunk, Espaço Sideral e Dimensão Cósmica.

A direção de cada lugar deve ser reconhecível pela silhueta e pelos elementos:
- Vale: colinas, nuvens largas e vegetação macia.
- Cidade: skyline em blocos e janelas quentes.
- Floresta: copas em camadas, troncos e pontos de luz.
- Deserto: sol amplo, dunas e cactos.
- Gelo: picos frios, pinheiros e neve.
- Vulcão: cratera, rocha escura e brasas.
- Oceano: ilhas suspensas e mar de nuvens.
- Cyberpunk: skyline recortado e letreiros em cores controladas.
- Espaço: corpos celestes, estrelas e plataformas distantes.
- Cósmico: estruturas impossíveis e partículas lentas.

Parallax deve ser discreto e em velocidades diferentes. O primeiro plano não pode encobrir o pássaro, os obstáculos, a pontuação ou o chão.

## HUD e menus

A interface deve parecer um diário de navegação do mensageiro:
- painéis em azul-noite com bordas de tinta;
- creme para texto principal;
- dourado reservado a pontuação, moedas e ações primárias;
- menta para ações secundárias;
- tipografia monoespaçada de alta legibilidade;
- ícones desenhados no mesmo vocabulário de pixels;
- áreas de toque confortáveis em celular;
- hierarquia clara entre score, bioma, moedas e pausa.

Evitar emojis como substitutos permanentes de ícones de interface. O redesign de todos os painéis e menus permanece pendente.

## Efeitos e movimento

Partículas pequenas e de curta duração. Efeitos de pontuação devem reforçar feedback sem cobrir a rota. Transições de bioma podem usar mudança de luz e breve letreiro. Respeitar a configuração de desempenho e preferência por movimento reduzido.

## Fontes externas e licenças — pesquisa

Candidatos pesquisados em 23/12/2026; nenhum dos itens abaixo é considerado integrado até que seu arquivo original esteja no repositório e seu uso esteja ligado ao código.

| Pacote | Autor | Licença/condição publicada | Adequação |
|---|---|---|---|
| [Bird](https://inmenus.itch.io/bird) | inmenus | CC0 1.0; 11 colunas × 8 linhas, células 48×32; 8 animações (inclui idle e fly) | Candidato principal de personagem; precisa adaptar escala e validar recortes |
| [Pixel Art Bird 16x16](https://ma9ici4n.itch.io/pixel-art-bird-16x16) | ma9ici4n | Gratuito; autor permite uso em jogos comerciais e dispensa crédito, embora aprecie atribuição; 8 frames de voo + idle/eat | Candidato alternativo; estética simples, avaliar consistência |
| [Pixel Platformer](https://kenney-assets.itch.io/pixel-platformer) | Kenney | CC0 1.0; 200+ sprites, uso comercial permitido | Candidato para props/UI/tiles, não usar sem adaptação para combinar com o mundo |
| [Pixel Sky Island Background](https://vinish.dev/free-2d-game-assets/pixel-sky-background) | vinish.dev | CC BY 4.0; gratuito, comercial permitido com atribuição; 4 camadas parallax 480×270 | Candidato para cenário, requer crédito visível |

### Créditos a manter se integrados

- Bird by inmenus — CC0 1.0 — https://inmenus.itch.io/bird
- Pixel Art Bird 16x16 by ma9ici4n — uso gratuito conforme declaração do autor — https://ma9ici4n.itch.io/pixel-art-bird-16x16
- Pixel Platformer by Kenney — CC0 1.0 — https://kenney-assets.itch.io/pixel-platformer
- Pixel Sky Island Background by vinish.dev — CC BY 4.0 — https://vinish.dev/free-2d-game-assets

## Critérios de aceite

A direção só será considerada implementada quando:
1. spritesheets reais estiverem versionados e usados durante o gameplay;
2. idle e fly forem visivelmente diferentes e executarem em loop com timing correto;
3. cenários, HUD e menus tiverem sido substituídos e testados em telas estreitas;
4. os dez biomas tiverem identidades distintas sem reduzir a legibilidade;
5. os créditos corresponderem aos arquivos realmente distribuídos;
6. CI passar e a publicação Pages for confirmada.
