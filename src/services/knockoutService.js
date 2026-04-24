// KNOCKOUT STAGE SIMULATION
export function generateMatches(group) {
  const matches = [];

  for (let i = 0; i < group.length; i++) {
    for (let j = i + 1; j < group.length; j++) {
      matches.push({ teamA: group[i], teamB: group[j] });
    }
  }
  return matches;
}

export function playKnockoutMatch(teamA, teamB) {
  const goalsA = Math.floor(Math.random() * 5);
  const goalsB = Math.floor(Math.random() * 5);

  let penaltyA = 0;
  let penaltyB = 0;
  let winner;

  if (goalsA === goalsB) {
    // simulate penalties (minimum 3 until someone wins)
    penaltyA = Math.floor(Math.random() * 5) + 1;
    penaltyB = Math.floor(Math.random() * 5) + 1;

    while (penaltyA === penaltyB) {
      penaltyA = Math.floor(Math.random() * 5) + 1;
      penaltyB = Math.floor(Math.random() * 5) + 1;
    }

    winner = penaltyA > penaltyB ? teamA : teamB;
  } else {
    winner = goalsA > goalsB ? teamA : teamB;
  }

  return {
    teamA,
    teamB,
    goalsA,
    goalsB,
    penaltyA,
    penaltyB,
    winner
  };
}

export function simulateRound(matches) {
  return matches.map(([teamA, teamB]) => {
    return playKnockoutMatch(teamA, teamB);
  });
}

export function createRoundOf16(groups) {
  return [
    [groups.A[0], groups.B[1]],
    [groups.C[0], groups.D[1]],
    [groups.E[0], groups.F[1]],
    [groups.G[0], groups.H[1]],
    [groups.B[0], groups.A[1]],
    [groups.D[0], groups.C[1]],
    [groups.F[0], groups.E[1]],
    [groups.H[0], groups.G[1]],
  ];
}