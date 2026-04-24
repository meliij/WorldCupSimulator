// RANDOM UTILS
export function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

export function randomGoals() {
  return Math.floor(Math.random() * 5);
}