# ABYSSFALL: ECHOES OF THE VOID

Ação roguelite 3D em terceira pessoa, executada diretamente no navegador com Three.js/WebGL. O projeto substitui a experiência SKY HOP como jogo principal deste repositório; os sistemas e assets legados permanecem no histórico e nas pastas antigas para referência.

## Jogar

- GitHub Pages: https://miguelhennicka.github.io/flappy-bird/
- Abra em um navegador moderno com suporte a WebGL.
- No celular, gire o aparelho para a horizontal.
- Nenhuma instalação é necessária.

## Controles

### Celular
- Analógico virtual esquerdo: movimentar.
- ATACAR: disparar projétil mágico no inimigo mais próximo.
- MAGIA: explosão de área (consome energia).
- ESQUIVA: avanço com breve invulnerabilidade.
- Botão II: pausar.

### Computador
- WASD: movimentar.
- Espaço: atacar.
- Q: magia de área.
- Shift: esquiva.
- Esc: pausar.

## Sistemas implementados no primeiro marco

- Cena 3D em tempo real com Three.js.
- Cenário com modelos 3D externos CC0 da KayKit Dungeon Remastered, além de portal, iluminação, neblina e sombras.
- Mago, zumbi e cavaleiro em modelos GLB rigados, com animações importadas (Vuena CC0).
- Inimigos com perseguição e ataque corpo a corpo.
- Sentinela chefe com barra de vida.
- Projéteis, magia de área, esquiva e efeitos de partículas.
- Ondas, recompensas de essência e escolhas de melhoria.
- Introdução cinematográfica com diálogos e opção de pular.
- Menu, pausa, configurações básicas, tela de derrota e salvamento local.
- Layout mobile horizontal com controles touch.
- Interface de vida, energia, onda e eliminações.

## Tecnologia

- Three.js 0.164.1 carregado por CDN (licença MIT).
- JavaScript ES Modules.
- HTML5 e CSS3.
- WebGL.
- GitHub Pages para hospedagem estática.

## Estado do projeto

Versão inicial jogável / vertical slice em desenvolvimento. O conteúdo atual é uma fundação funcional para validar a experiência central; não representa ainda uma campanha comercial completa. Ainda faltam, entre outros itens, múltiplas regiões, variedade maior de inimigos, animações de personagem importadas, áudio completo, cutscenes adicionais, balanceamento amplo e testes em aparelhos físicos.

## Desenvolvimento

Personagens e objetos de cenário usam modelos GLB reais de bibliotecas externas CC0, carregados com GLTFLoader. Consulte ASSET_CREDITS.md para autores, licenças e fontes. Three.js é distribuído sob licença MIT.

Os arquivos antigos de SKY HOP foram preservados em `js/` e `assets/` como legado e não são carregados pela nova página.

## Créditos

Veja [ASSET_CREDITS.md](ASSET_CREDITS.md).
