import { getTeams, sendFinalResult } from "./api/worldCupApi.js";
import { Team } from "./models/Team.js";
import { createGroups, rankGroup } from "./services/groupService.js";
import { generateMatches, playMatch } from "./services/matchService.js";
import { createRoundOf16, simulateRound } from "./services/knockoutService.js";
import { renderGroups } from "./views/groupsView.js";
import { renderBracket } from "./views/bracketView.js";


// Start button
document.getElementById("btnStart").addEventListener("click", start);

async function start() {
  try {    
    const data = await getTeams();
    console.log("API DATA:", data);
    
    const teams = data.map(t => new Team(t.token, t.nome || t.name));

    const groups = createGroups(teams);

    const groupMatches = {};

for (const key in groups) {
  const matches = generateMatches(groups[key]);

  matches.forEach(playMatch);

  groupMatches[key] = matches;
}

    for (const key in groups) {
      groups[key] = rankGroup(groups[key]);
    }

    renderGroups(groups, groupMatches);

    const round16 = simulateRound(createRoundOf16(groups));
    const quarters = simulateRound(pairWinners(round16));
    const semi = simulateRound(pairWinners(quarters));
    const final = simulateRound(pairWinners(semi));

    renderBracket(round16, quarters, semi, final);

    const finalMatch = final[0];

console.log("FINAL:", finalMatch);
console.log("ENVIANDO:", {
  equipeA: Number(finalMatch.teamA.token),
  equipeB: Number(finalMatch.teamB.token),
  golsEquipeA: Number(finalMatch.goalsA ?? 0),
  golsEquipeB: Number(finalMatch.goalsB ?? 0),
  golsPenaltyTimeA: Number(finalMatch.penaltyA ?? 0),
  golsPenaltyTimeB: Number(finalMatch.penaltyB ?? 0)
});

    await sendFinalResult({
      equipeA: finalMatch.teamA.token,
      equipeB: finalMatch.teamB.token,
      golsEquipeA: finalMatch.goalsA ?? 0,
      golsEquipeB: finalMatch.goalsB ?? 0,
      golsPenaltyTimeA: finalMatch.penaltyA ?? 0,
      golsPenaltyTimeB: finalMatch.penaltyB ?? 0
    });


    console.log("Resultado final enviado com sucesso!");
  } catch (error) {
    console.error("Erro na simulação:", error);
  }
}

function pairWinners(round) {
  const winners = round.map(match => match.winner);

  const nextRound = [];
  for (let i = 0; i < winners.length; i += 2) {
    nextRound.push([winners[i], winners[i + 1]]);
  }

  return nextRound;
}
