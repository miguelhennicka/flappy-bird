# SKY HOP — Worlds Above

Arcade mobile 2D com progressão por biomas, arte pixelada e personagens selecionáveis.

## Jogar

https://miguelhennicka.github.io/flappy-bird/

## Controles

- Toque/clique: voar
- Espaço / seta para cima: voar
- Botão de pausa: pausar

## Nesta versão

- Dois personagens com artes PNG próprias e visual diferente.
- Dez biomas que mudam conforme a pontuação.
- Cenário em tela cheia, com camadas de profundidade.
- Canos e personagem desenhados acima do cenário.
- Moedas por cano ultrapassado.
- Loja com compra/equipamento e persistência local.
- Recorde, XP, nível, partidas e recordes por bioma.
- Configurações de som, música, vibração e desempenho.
- Layout responsivo e controles touch.

## Estrutura

- assets/characters: personagens originais.
- assets/biomes: elementos originais de cenário.
- assets/backgrounds: fundos legados.
- assets/sprites: canos e tiles de chão.
- js/biomes.js: definição e renderização dos dez biomas.
- js/systems.js: personagens, configurações e perfil.
- js/game.js: gameplay, câmera, renderização, loja e menus.

## Documentação

- [Créditos e licenças dos assets](ASSET_CREDITS.md)
- [Progressão dos biomas](docs/BIOMES.md)
- [Relatório de equipe e QA](TEAM_REPORT.md)
- [Histórico de alterações](CHANGELOG.md)

## Limitações conhecidas

A coleção atual contém dois personagens originais, não vinte. Os biomas possuem cenários procedurais pixelados e não dez pacotes independentes de tilesets. Os personagens ainda não possuem spritesheets de voo com asas animadas. O projeto não deve ser descrito como totalmente concluído até que esses itens e os testes em aparelhos reais sejam realizados.
