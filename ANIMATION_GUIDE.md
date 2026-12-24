# Guia de animações — SKY HOP

## Estado atual: pendente para aprovação
Os PNGs atuais em assets/characters são ilustrações estáticas individuais. O código anterior aplicava inclinação e oscilação de posição, mas isso não é animação frame a frame.

## Critério obrigatório para concluir
Cada personagem deve ter spritesheet próprio com frames alinhados e animações IDLE, FLY, FALL e DEATH. A animação deve usar delta time, dimensões de frame explícitas, imageSmoothingEnabled=false e preload com validação de assets.

## Bloqueio atual
A biblioteca de criação de sprites conectada está sem créditos. Nenhum spritesheet animado foi produzido nesta atualização; não foi criado um falso fallback com rotação ou recoloração. A coleção atual não deve ser considerada aprovada como animada.
