# 🌍 World Cup Simulator

Simulador completo de Copa do Mundo desenvolvido com HTML, CSS e JavaScript

O projeto consome uma API externa para obter as seleções e realiza toda a simulação da competição, desde a fase de grupos até a final, incluindo critérios de desempate e disputa por pênaltis.

---

## Funcionalidades

- Consumo de API para obter as 32 seleções
- Distribuição aleatória em 8 grupos (A–H)
- Simulação completa da fase de grupos
- Cálculo automático de: Pontos, gols pró, gols contra e saldo de gols
- Classificação com critérios de desempate: Pontos, saldo de gols e sorteio
- Destaque visual para os classificados (TOP 2)
- Simulação do mata-mata:
  - Oitavas de final
  - Quartas de final
  = Semifinal
  - Final
- Disputa de pênaltis em caso de empate
- Envio do resultado final para API

---

## Tecnologias utilizadas

* HTML5
* CSS3
* JavaScript (ES6+)
* Fetch API

---

## Como executar o projeto

1. Clone o repositório:
git clone https://github.com/seu-usuario/seu-repo.git


2. Abra o projeto no VS Code

3. Execute com a extensão Live Server

---

## Observação sobre CORS

A API fornecida apresenta restrições de CORS, impedindo chamadas diretas pelo navegador.

Para contornar isso durante o desenvolvimento, foi utilizado um proxy público:
https://cors-anywhere.herokuapp.com/

Pode ser necessário acessar o link abaixo e habilitar o acesso temporário:
https://cors-anywhere.herokuapp.com/corsdemo

---

## API utilizada

GET: `/WorldCup/GetAllTeams`
POST: `/WorldCup/FinalResult`

### Header obrigatório:
git-user: seu_usuario

---
## Envio do resultado final

O sistema envia automaticamente o resultado da final no seguinte formato: json
{
  "equipeA": "token",
  "equipeB": "token",
  "golsEquipeA": number,
  "golsEquipeB": number,
  "golsPenaltyTimeA": number,
  "golsPenaltyTimeB": number
}

---

## Decisões técnicas

- Utilização de arquitetura modular (separação em services, models e views)
- Uso de funções puras para lógica de negócio
- Simulação de resultados com geração randômica
- Encapsulamento da entidade Team
- Separação entre lógica e renderização

