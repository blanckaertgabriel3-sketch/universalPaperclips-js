import GameModel from "./GameModel.js";
import GameView from "./GameView.js";
import GameController from "./GameController.js";

import { loadGame } from "./save.js";

// localStorage.clear();

const savedData = loadGame();

let gameModel = new GameModel(savedData);
let gameView = new GameView(gameModel);
new GameController(gameModel, gameView);

