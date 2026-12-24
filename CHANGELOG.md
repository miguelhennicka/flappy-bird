# Changelog

## SKY HOP 2.0 — reconstrução inicial

- Adicionados dois personagens com artes próprias distintas: Nilo, o Correio do Céu e Morrow, o Corvo Lunar.
- Removida a técnica antiga que recoloria o mesmo sprite e adicionava acessórios geométricos para simular skins.
- Adicionada uma ilha flutuante original como elemento de cenário.
- Adicionado sistema de dez biomas por pontuação e aviso de transição.
- Adicionada renderização em camadas: cenário atrás, obstáculos no plano de jogo, personagem e chão em primeiro plano.
- Ajustado o enquadramento para personagem e canos maiores em telas mobile.
- Adicionado salvamento de nível, XP, partidas, moedas totais e recordes por bioma.
- Mantidos toque, teclado, pausa, sons, configurações, recorde e GitHub Pages.
- Adicionada documentação de assets, biomas e equipe.

### Limitações conhecidas desta etapa

- Os biomas usam composição procedural pixelada e ainda não possuem um pacote de spritesheets externo exclusivo cada um.
- Os personagens incluídos são sprites estáticos com movimento de voo por inclinação/balanço; animações de asas em frames dedicados ainda não foram adicionadas.
- A coleção inicial contém dois personagens originais, não os vinte conceitos da especificação completa.
- Não foi executado teste manual real em dispositivos Android/iOS nesta etapa.


## SKY HOP 3.0 — progressão local
- Adicionado sistema de missões diárias e semanais com progresso, resgate único e recompensas em moedas/XP.
- Adicionadas dez patentes por XP.
- Adicionadas telas de perfil e ranking local com indicação explícita de que não é global.
- Workflow agora valida a sintaxe do módulo de progressão.
- Animações frame a frame dos personagens continuam pendentes; ver ANIMATION_GUIDE.md.


## Atualização de conteúdo e economia — 23/12/2026
- Adicionado bônus diário resgatável com sequência de login e recompensa progressiva de moedas + XP.
- Adicionadas moedas bônus colecionáveis dentro dos vãos dos obstáculos; coleta dá feedback visual, sonoro e vibração opcional.
- Atualizados os créditos com três recursos CC0 encontrados e links diretos para suas páginas originais. Eles ainda não foram incorporados como arquivos binários.


## SKY HOP 3.1.0 — auditoria inicial, versão visível e qualidade

- Adicionada uma fonte única de versão em `js/version.js`.
- A versão `SKY HOP v3.1.0` agora aparece discretamente no canto inferior direito em telas mobile e desktop.
- Iniciada a auditoria técnica dos sistemas de gameplay, interface e publicação.
- Diagnóstico: o jogo atual é um arcade estilo Flappy Bird; não há sistema de inimigos com IA. A geração de obstáculos é procedural/aleatória, não uma IA que persegue ou toma decisões.
- A HUD existente apresenta pontuação, bioma, moedas e pausa. Não há barra de vida, habilidades ou indicadores de combate porque essas mecânicas não existem nesta versão.
- A validação JavaScript da execução anterior passou, mas a publicação falhou na etapa Deploy por não encontrar o artefato Pages após o upload. A causa aparenta estar na consulta do artefato do GitHub Actions; não foi confirmada como erro do código do jogo.
- Testes manuais em navegador e dispositivos físicos ainda pendentes.


## SKY HOP 3.2.0 — versão exibida na interface
- Corrigido o HTML: o elemento `#version-label` estava ausente, então o script de versão não tinha onde exibir o número.
- Corrigida a separação da regra CSS `#version-label`, que estava precedida por caracteres de escape literais.
- Atualizada a versão centralizada para `3.2.0` em `js/version.js`.
- Atualizado o título da página para SKY HOP 3.2.0.
- A versão aparece discretamente no canto inferior direito, inclusive em telas mobile, respeitando a safe area.


## SKY HOP 3.4.0 — personagens animados originais e HUD
- Adicionados três personagens originais procedurais à loja: Brasa (raposa solar), Mistral (gato das nuvens) e Nova (coruja estelar), com preços e desbloqueio por moedas.
- Criado renderizador pixel-art em tempo real com animação de voo/idle e variações visuais por personagem; prévias da loja usam o mesmo renderizador.
- HUD agora mostra o recorde durante a partida, além da pontuação.
- Mantidos os dois personagens legados e os sistemas existentes de moedas, perfil, missões e progressão.
- Personagens novos são arte procedural original, não spritesheets externos do itch.io. A integração de pacotes externos permanece pendente.
- Testes automatizados de sintaxe serão executados pelo workflow do GitHub Actions; teste manual em aparelho físico não realizado.
