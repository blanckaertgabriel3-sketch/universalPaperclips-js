export default class GameView {
	constructor(gameModel) {
		this.gameModel = gameModel;
		//----------------BUSINESS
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
		//----------------Manufacturing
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


		//----------------PARTB----------------
		this.canvas = document.getElementById("canvas");
		this.canvas.width = 1000;
		this.canvas.height = 1000;
		this.ctx = this.canvas.getContext("2d");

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
	drawInCanvas() {
		
		//position
		let x = this.canvas.width /2;
		let y = this.canvas.height /2;

		let lineWidth = 20; 
		let lastRadius = -10;
		let radius = lastRadius + lineWidth;

		let startAngle = 0;
		let multiple = 0.5;
		
		let color = [
			"red", "pink", "orange", "brown", "purple", "green", "blue", "grey"
		]
		let colorIndex = 0;
		for(let i = 0; i<11; i++) {
			let endAngle = multiple * Math.PI;

			//draw circles
			this.ctx.beginPath();
			this.ctx.arc(x, y, radius, startAngle, endAngle, false);
			this.ctx.strokeStyle = color[colorIndex];
			this.ctx.lineWidth = lineWidth;
			this.ctx.stroke();


			lastRadius = radius;
			radius += this.ctx.lineWidth + 10;
			multiple += 0.5;
			console.log(i, color[colorIndex])
			colorIndex ++;

			if(multiple > 2) {
				multiple = 0.5;
			}
			if(colorIndex >= color.length) {
				colorIndex = 0;
			}
		}
	}
	clearCanvas() {

	}

}
