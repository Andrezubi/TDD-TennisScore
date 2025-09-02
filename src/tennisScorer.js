class TennisScorer {
  constructor() {
    this.player1Points = 0;
    this.player2Points = 0;
  }
  showScore() {
    var p1, p2;
    if(this.player1Points === 0){
      p1="Love"
    }else if (this.player1Points === 1) {
      p1 = "15";
    } else if (this.player1Points === 2) {
      p1 =  "30";
    } else if (this.player1Points === 3) {
      p1 =  "40";
    } else if(this.player1Points === 4){
      return "Game for Player 1"
    }
    if(this.player2Points === 0){
      p2="Love"
    } else if(this.player2Points === 1){
      p2 =  "15"
    } else if (this.player2Points === 2){
      p2 =  "30"
    } else if(this.player2Points === 3){
      p2 =   "40"
    } else if(this.player2Points === 4){
      return "Game for Player 2"
    }
    if(this.player2Points === 3 && this.player1Points === 3){
      return "Deuce"
    }
    return p1+" - "+p2;
  }
  player1Scores() {
    this.player1Points++;
  }
  player2Scores(){
    this.player2Points++;
  }
}
export default TennisScorer;
