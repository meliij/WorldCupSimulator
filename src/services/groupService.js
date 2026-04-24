//CREATE GROUPS AND RANK TEAMS
import { shuffle } from "../utils/random.js";

export function createGroups(teams) {
  const shuffled = shuffle(teams);

  const groups = {};
  const letters = "ABCDEFGH";

  for (let i = 0; i < 8; i++) {
    groups[letters[i]] = shuffled.slice(i * 4, i * 4 + 4);
  }

  return groups;
}

export function rankGroup(teams) {
  return teams.sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDifference !== a.goalDifference)
      return b.goalDifference - a.goalDifference;
    return Math.random() - 0.5;
  });
}
