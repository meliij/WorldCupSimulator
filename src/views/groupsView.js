// Mostrar tabela + botão para exibir partidas do grupo

export function renderGroups(groups, groupMatches) {
  const container = document.getElementById("groups");
  container.innerHTML = "";

  for (const key in groups) {
    const group = groups[key];
    const matches = groupMatches[key];

    const div = document.createElement("div");
    div.classList.add("group-card");

    div.innerHTML = `
      <h3>Grupo ${key}</h3>

      <table>
        <thead>
          <tr>
            <th>Time</th>
            <th>Pts</th>
            <th>GM</th>
            <th>GS</th>
            <th>SG</th>
          </tr>
        </thead>

        <tbody>
          ${group.map((team, index) => `
            <tr class="${index < 2 ? "qualified" : ""}">
              <td>${team.name}</td>
              <td>${team.points}</td>
              <td>${team.goalsFor}</td>
              <td>${team.goalsAgainst}</td>
              <td>${team.goalDifference}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <button class="toggle-matches">
        Ver partidas do grupo
      </button>

      <div class="matches-hidden">
        ${matches.map(match => `
          <div class="group-match">
            ${match.teamA.name} ${match.goalsA} x ${match.goalsB} ${match.teamB.name}
          </div>
        `).join("")}
      </div>
    `;

    container.appendChild(div);
  }

  setupMatchToggle();
}

function setupMatchToggle() {
  const buttons = document.querySelectorAll(".toggle-matches");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const matchesContainer = button.nextElementSibling;
      matchesContainer.classList.toggle("active");

      button.textContent =
        matchesContainer.classList.contains("active")
          ? "Ocultar partidas"
          : "Ver partidas do grupo";
    });
  });
}