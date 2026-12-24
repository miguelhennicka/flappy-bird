# Relatório de equipe — SKY HOP 2.0

## Organização

A especificação define 15 funções. Neste ambiente não há 15 agentes independentes trabalhando em paralelo. As responsabilidades foram usadas como frentes de trabalho e revisão sequencial, sem alegar execução paralela inexistente.

## Entregas por frente

1. Gerente geral: auditoria do repositório, priorização e registro das limitações.
2. Diretor de arte: paletas por bioma e redução da mistura de estilos.
3. Artista de personagens: dois personagens originais com silhuetas diferentes.
4. Artista de cenários: ilha flutuante original e definição dos dez ambientes.
5. Artista de animação: inclinação e oscilação de voo; spritesheets dedicados seguem pendentes.
6. Programador principal: separação da lógica de biomas em js/biomes.js.
7. Programador de gameplay: preservação de física, colisões, pontuação, moedas, pausa e controles.
8. Câmera/renderização: enquadramento mobile ampliado e ordem de desenho em camadas.
9. Programador de cenários: progressão por dez biomas em intervalos de dez pontos.
10. Programador de skins: substituição da recoloração do mesmo sprite por dois arquivos distintos.
11. Designer de interface: HUD com identificação do bioma e loja com imagens dos personagens.
12. Programador de sistemas: migração do perfil e salvamento de XP, nível, moedas, partidas e recordes por bioma.
13. Designer de áudio: sons existentes preservados; trilhas exclusivas por bioma pendentes.
14. QA: revisão estática da ordem de renderização, fluxos principais e persistência.
15. Revisor final: documentação das limitações e distinção entre revisão estática e testes reais.

## Pesquisa de assets

Foram pesquisados pacotes CC0 de Kenney e OpenGameArt. Candidatos e licenças estão em ASSET_CREDITS.md. Nesta etapa foram adicionados três PNGs originais gerados para o projeto; não foram incorporados arquivos de terceiros adicionais.

## Status

- [x] Dois personagens originais diferentes no repositório.
- [x] Dez biomas por pontuação.
- [x] Cenário desenhado antes dos obstáculos.
- [x] Ilha flutuante como asset de cenário.
- [x] Ajuste de escala/enquadramento mobile.
- [x] Persistência ampliada.
- [ ] Vinte personagens com animações individuais.
- [ ] Dez biomas com tilesets externos exclusivos e trilhas próprias.
- [ ] Animações de voo em spritesheets para cada personagem.
- [ ] Teste manual em aparelhos físicos.
- [ ] Auditoria visual completa em diferentes proporções e densidades.

Este relatório distingue o que está no código do que ainda é planejamento.


## SKY HOP 3.0 — atualização de progressão (23/12/2026)

### Funções executadas nesta etapa
- Coordenação: auditoria do estado existente e separação explícita entre entrega funcional e pendências artísticas.
- Sistemas/game design: implementação de três missões diárias e três semanais com objetivos, progresso e resgate.
- Progressão: dez patentes baseadas em XP, com histórico de patentes alcançadas.
- Interface: telas de missões, perfil e ranking local.
- QA: workflow passou a validar sintaxe de js/progression.js.

### Limitações honestas
- Não foram usados agentes paralelos independentes; as responsabilidades foram executadas sequencialmente.
- Ranking é local e não global/online.
- Spritesheets animados não foram produzidos: a ferramenta de arte conectada está sem créditos. Personagens continuam sem animação frame a frame e permanecem pendentes.
- Não foi possível executar testes manuais em aparelhos físicos nesta etapa.


## Atualização de conteúdo e economia — 23/12/2026
- Curadoria externa: pesquisadas dez frentes de recursos (personagens animados, pássaros, cenários, tilesets, UI, efeitos, áudio, fundos, partículas e licenças). Foram selecionadas fontes CC0 com licença declarada na página original.
- Sistemas: bônus diário em sequência com recompensa em moedas/XP; moedas colecionáveis dentro dos obstáculos.
- QA/revisão: conferidas as conexões do botão de bônus, painel diário, spawn/render/colisão de moedas e persistência da progressão no código-fonte.
- Limitação: não há suporte a dez agentes paralelos independentes nesta sessão; as funções foram executadas sequencialmente. Também não foi possível incorporar arquivos PNG/ZIP externos porque o ambiente de edição do repositório aceita texto, mas não upload binário direto. Os recursos ficam documentados como candidatos, não como integrados.


## SKY HOP 3.1.0 — auditoria de qualidade e versionamento (24/12/2026)

### Auditoria inicial
- **IA:** não existe IA de inimigos/personagens no código atual. O jogo implementa obstáculos gerados proceduralmente com posição vertical aleatória. Não inventar um relatório de IA corrigida quando esse sistema não existe.
- **HUD:** elementos atuais identificados: pontuação, nome do bioma, moedas e botão de pausa. Barra de vida, habilidades e indicadores de combate não se aplicam ao gameplay atual.
- **Versão:** criada fonte central em `js/version.js` e etiqueta discreta no canto inferior direito da tela.

### Publicação e QA
- A execução GitHub Actions do commit `14f50bf` passou pelas quatro verificações `node --check`, configuração do Pages e upload do artefato.
- A etapa Deploy falhou porque a action informou que não encontrou artefato `github-pages`, embora o passo anterior tenha registrado upload bem-sucedido. Causa provável: inconsistência/indisponibilidade na consulta de artefatos do GitHub Actions; ainda não confirmada.
- Não foi realizado teste manual real no navegador nem em aparelho físico.
- Próximas prioridades: resolver a confiabilidade do deploy; executar testes funcionais no browser; revisar layout da HUD em proporções mobile; decidir se o jogo continuará sem IA de inimigos ou se uma mecânica nova será especificada separadamente.

### Limites de equipe
As especialidades são frentes de revisão sequenciais, não funcionários humanos nem agentes independentes executando trabalho em paralelo.
