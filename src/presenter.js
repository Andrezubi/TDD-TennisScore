import TennisScorer from "./tennisScorer";



const form = document.querySelector("#tennis-form");
const div = document.querySelector("#resultado-div");
const scorer = new TennisScorer();
div.innerHTML = "<p>------------------------------------------<p>"
   + scorer.showScore() + "</p>";
   
form.addEventListener("submit", (event) => {
  event.preventDefault();
  
  

  if (event.submitter.id === "p1-button") {
    scorer.player1Scores()
  } 
  else if (event.submitter.id === "p2-button") {
    scorer.player2Scores();
  }

  div.innerHTML = "<p>------------------------------------------<p>"
   + scorer.showScore() + "</p>";
});
