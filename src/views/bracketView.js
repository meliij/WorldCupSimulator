import { flags } from "../utils/flags.js";

export function renderBracket(round16, quarters, semi, final) {
  const container = document.getElementById("knockout");

  container.innerHTML = `
    <h2>🏆 Mata-mata</h2>

    <div class="bracket">

      <div class="round">
        <h3>Oitavas</h3>
        ${renderRound(round16)}
      </div>

      <div class="round">
        <h3>Quartas</h3>
        ${renderRound(quarters)}
      </div>

      <div class="round semifinal-round">
        <h3>Semifinal</h3>
        ${renderRound(semi)}
      </div>

      <div class="round final-round">
        <h3>Final</h3>
        ${renderRound(final)}
      </div>

    </div>
  `;
}

function renderRound(round) {
  return round.map(match => `
    <div class="match">

      <div class="team-row">
        <div class="team-info">
          <img src="https://flagcdn.com/w40/${flags[match.teamA.name]}.png">
          <span>${match.teamA.name}</span>
        </div>
        <strong>${match.goalsA}</strong>
      </div>

      <div class="divider"></div>

      <div class="team-row">
        <div class="team-info">
          <img src="https://flagcdn.com/w40/${flags[match.teamB.name]}.png">
          <span>${match.teamB.name}</span>
        </div>
        <strong>${match.goalsB}</strong>
      </div>

      ${
        match.penaltyA > 0
          ? `
          <div class="penalty">
            Pênaltis: ${match.penaltyA} x ${match.penaltyB}
          </div>
        `
          : ""
      }

      <div class="winner-box">
        🏆 Vencedor: ${match.winner.name}
      </div>

    </div>
  `).join("");
}
