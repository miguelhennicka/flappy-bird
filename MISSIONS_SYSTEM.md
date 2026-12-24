# Sistema de missões — SKY HOP

## Estado implementado
- Três missões diárias: partidas, obstáculos atravessados e moedas coletadas.
- Três missões semanais: pontuação acumulada, partidas e moedas.
- Progresso atualizado ao encerrar uma partida.
- Recompensas de moedas e XP resgatadas manualmente.
- Cada missão só pode ser resgatada uma vez por período.
- Datas calculadas em UTC: diária por data ISO e semanal por semana ISO.
- Progresso e resgates persistidos em localStorage.

## Limitações
- Missões são locais ao navegador/dispositivo; não sincronizam entre aparelhos.
- O jogador pode limpar os dados locais do navegador, perdendo esse progresso.
- Missões ainda não são geradas aleatoriamente; o conjunto atual é fixo por período.
