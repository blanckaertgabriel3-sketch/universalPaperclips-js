//listeners, keydown keyup from keyboard
class GameController {
	constructor() {
		gameView.updateView();
		
		this.countClicksMakePaperclips = 0;
		this.lastCountClicksMakePaperclips = 0;
		
		//add a listener and setIntervals
		this.initInput();
		//refresh the player view with interval
		setInterval(gameView.updateView.bind(gameView), 100);
		setInterval(gameModel.canSoldInventory.bind(gameModel), gameModel.speedSoldPaperclips);
		setInterval(() => gameModel.countClipsPerSecond(), 1000);
	}
	initInput() {
		gameView.buttonMakePaperclip.addEventListener("click", () => {
			gameModel.addPaperclip();
		});
		gameView.buttonLower.addEventListener("click", () => {
			gameModel.lowerPricePerClip();
			gameModel.getPublicDemand();
		});
		gameView.buttonRaise.addEventListener("click", () => {
			gameModel.raisePricePerClip();
			gameModel.getPublicDemand();
		});
		gameView.buttonMarketing.addEventListener("click", () => {
			gameModel.addMarketingLevel();
		});
	}
}


let gameModel = new GameModel();
let gameView = new GameView();
let gameController = new GameController();
