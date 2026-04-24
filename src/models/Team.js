export class Team {
constructor(token, name) {
  this.id = token;
  this.token = token;
  this.name = name;

  this.points = 0;
  this.goalsFor = 0;
  this.goalsAgainst = 0;
}

  get goalDifference() {
    return this.goalsFor - this.goalsAgainst;
  }
}