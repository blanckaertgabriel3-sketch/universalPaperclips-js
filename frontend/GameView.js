export default class GameView {
	constructor(gameModel) {
		this.gameModel = gameModel;
		//----------------BUSINESS----------------
		//button make paperclip
		this.buttonMakePaperclip = document.getElementById("makepaperclip");
		//the number of paperclips
		this.spanPaperclipNumber = document.getElementById("spanPaperclipNumber");
		//the stock of unsold paperclips
		this.spanUnsoldInventory = document.getElementById("unsoldInventory");
		//get elements for Price per clip
		this.buttonLower = document.getElementById("buttonLower");
		this.buttonRaise = document.getElementById("buttonRaise");
		this.spanPricePerClip = document.getElementById("spanPricePerClip");
		//get the public demand span
		this.spanPubicDemand = document.getElementById("spanPubicDemand");
		//get the marketing button and span
		this.buttonMarketing = document.getElementById("buttonMarketing");
		this.spanMarketingLevel = document.getElementById("spanMarketingLevel");
		this.costMarketingLevel = document.getElementById("costMarketingLevel");
		//get the available funds
		this.spanAvailableFunds = document.getElementById("spanAvailableFunds");
		//----------------Manufacturing----------------
		//Clips per seconds
		this.clipsPerSeconds = document.getElementById("clipsPerSeconds");	
		this.lastCountClicksMakePaperclips = localStorage.getItem("lastCountClicksMakePaperclips");
		//inches
		this.buttonWire = document.getElementById("buttonWire");
		this.inches = document.getElementById("inches");
		this.inchesCost = document.getElementById("inchesCost");
		//autoClippers
		this.buttonAutoClippers = document.getElementById("buttonAutoClippers");
		this.levelAutoClippers = document.getElementById("levelAutoClippers");
		this.coastAutoClippers = document.getElementById("coastAutoClippers");
		//reset button
		this.resetAllData = document.getElementById("resetAllData");

	}
	updateView() {
		this.spanPaperclipNumber.innerHTML = this.gameModel.paperclipNumber.toFixed(0);
		this.spanUnsoldInventory.innerHTML = this.gameModel.unsoldInventory.toFixed(0);
		this.spanPricePerClip.innerHTML = this.gameModel.pricePerClip.toFixed(2);
		this.spanPubicDemand.innerHTML = this.gameModel.publicDemand.toFixed(0);
		this.costMarketingLevel.innerHTML = this.gameModel.costMarketingLevel.toFixed(0);
		this.spanMarketingLevel.innerHTML = this.gameModel.marketingLevel.toFixed(0);
		this.spanAvailableFunds.innerHTML = this.gameModel.availableFunds.toFixed(2);
		this.clipsPerSeconds.innerHTML = this.gameModel.clipsPerSecond;
		this.inches.innerHTML = this.gameModel.inches;
		this.inchesCost.innerHTML = this.gameModel.randPriceWire.toFixed(2);
		this.levelAutoClippers.innerHTML = this.gameModel.levelAutoClippers;
		this.coastAutoClippers.innerHTML = this.gameModel.autoClippersCost.toFixed(0);



	}
}
