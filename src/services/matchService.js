// GENERATE MATCHES AND SIMULATE RESULTS
import { randomGoals } from "../utils/random.js";

export function generateMatches(group) {
  const matches = [];

  for (let i = 0; i < group.length; i++) {
    for (let j = i + 1; j < group.length; j++) {
      matches.push({
        teamA: group[i],
        teamB: group[j]
      });
    }
  }

  return matches;
}

export function playMatch(match) {
  const goalsA = randomGoals();
  const goalsB = randomGoals();

  match.goalsA = goalsA;
  match.goalsB = goalsB;

  match.teamA.goalsFor += goalsA;
  match.teamA.goalsAgainst += goalsB;

  match.teamB.goalsFor += goalsB;
  match.teamB.goalsAgainst += goalsA;

  if (goalsA > goalsB) match.teamA.points += 3;
  else if (goalsB > goalsA) match.teamB.points += 3;
  else {
    match.teamA.points += 1;
    match.teamB.points += 1;
  }
}