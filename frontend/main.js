import GameModel from "./GameModel.js";
import GameView from "./GameView.js";
import GameController from "./GameController.js";
import { loadGame } from "./save.js";

//new game
function startGame(savedData = null) {
  const gameModel = new GameModel(savedData);
  const gameView = new GameView(gameModel);
  new GameController(gameModel, gameView);

  return {gameView};
}

//load actual game
let savedData = loadGame();
let { gameView } = startGame(savedData);

//listener for the reset button
gameView.resetAllData.addEventListener("click", () => {
  console.log("Reset game clicked");

  //delet save
  localStorage.clear();

  //restart
  ({ gameView } = startGame());
  location.reload();
  console.log("New game started!");
});
