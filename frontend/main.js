import GameModel from "./GameModel.js";
import GameView from "./GameView.js";
import GameController from "./GameController.js";

let gameModel = new GameModel();
let gameView = new GameView(gameModel);
new GameController(gameModel, gameView);