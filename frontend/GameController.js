import {saveGame} from "./save.js"

export default class GameController {
	constructor(gameModel, gameView) {
		this.gameModel = gameModel;
		this.gameView = gameView;
		this.gameView.updateView();
		
		this.countClicksMakePaperclips = 0;
		this.lastCountClicksMakePaperclips = 0;
		
		//add a listener and setIntervals
		this.initInput();
		//save the game stats
		setInterval(() => saveGame(this.gameModel), 5000);
		//refresh the player view with interval
		setInterval(this.gameView.updateView.bind(this.gameView), 100);

		setInterval(this.gameModel.canSoldInventory.bind(this.gameModel), this.gameModel.speedSoldPaperclips);
		//----MANUFACTURING
		setInterval(() => this.gameModel.countClipsPerSecond(), 1000);
		setInterval(() => this.gameModel.getPriceForWire(), 8000);
		setInterval(() => this.gameModel.autoClippers(), this.gameModel.speedAutoclippers);

		this.gameView.drawInCanvas();
	}
	initInput() {
		this.gameView.buttonMakePaperclip.addEventListener("click", () => {
			this.gameModel.addPaperclip();
		});
		this.gameView.buttonLower.addEventListener("click", () => {
			this.gameModel.lowerPricePerClip();
			this.gameModel.getPublicDemand();
		});
		this.gameView.buttonRaise.addEventListener("click", () => {
			this.gameModel.raisePricePerClip();
			this.gameModel.getPublicDemand();
		});
		this.gameView.buttonMarketing.addEventListener("click", () => {
			this.gameModel.addMarketingLevel();
		});
		this.gameView.buttonWire.addEventListener("click", () => {
			this.gameModel.buyWire();
		});
		this.gameView.buttonAutoClippers.addEventListener("click", () => {
			this.gameModel.addAutoClippersLevel();
		})
		//save the game before unload
		window.addEventListener("beforeunload", () => {
			saveGame(this.gameModel);
		})
	}
}



