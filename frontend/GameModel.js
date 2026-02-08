export default class GameModel {
	constructor(data = null) {
		//----BUSINESS
		this.paperclipNumber = 0;
		this.availableFunds = 0;
		this.unsoldInventory = 0;
		this.theRandomSellInventory;
		//price paperclip
		this.maxPricePerClip = 1;
		this.pricePerClip = 0.50;
		this.publicDemand = 50;
		//marketing
		this.marketingLevel = 0;
		this.costMarketingLevel = 1;
		//----MANUFACTURING
		this.clipsPerSecond = 0;
		this.clipsThisSecond = 0;

		this.inches = 1000;
		this.enoughtWire = false;
		this.randPriceWire = 26;
		//autoclippers
		this.levelAutoClippers = 0;
		this.autoClippersCost = 5;
		//----------
		this.speedSoldPaperclips = 1000;
		this.speedAutoclippers = 1000;
		this.enoughtMoney = false;

		// restauration depuis la sauvegarde
		if (data) {
			Object.assign(this, data);
		}
	}

	//indrement paperclip number
	addPaperclip() {
		if(this.playerHasEnoughtWire()) {
			this.paperclipNumber ++;
			this.addUnsoldInventory();
			this.inches --;
		}
		this.clipsThisSecond ++;
	}
	//every time we make a paperclip it add 1 to Unsold Inventory
	addUnsoldInventory() {
		this.unsoldInventory ++;
	}
	
	//get the price lower
	lowerPricePerClip() {
		//The lower value possible is 0.01 pricePerClip
		if(this.pricePerClip - 0.01 >= 0) {
			this.pricePerClip -= 0.01;
		}
	}
	//raise the price 
	raisePricePerClip() {
		if(this.pricePerClip + 0.01 < this.maxPricePerClip){
			this.pricePerClip += 0.01;
		}
	}
	
	//adjuste the public demande according to the pricePerClip
	getPublicDemand() {
		this.percentage = (this.pricePerClip / this.maxPricePerClip);
		this.publicDemand = 100 - this.percentage * 100;
	}
	//compare for every type of monney if the player as enought money for a feature
	// (Player money, money needed to pay the feature)
	canPay(moneyReference, moneyNeeded) {
		if(moneyReference >= moneyNeeded){
			//player can pay
			this.enoughtMoney = true;
		}else {
			//player can't pay
			this.enoughtMoney = false;
		}
		return this.enoughtMoney;
	}
	//if can pay and click +1 lvl
	addMarketingLevel() {
		//compare the availableFunds with the price of marketing level
		if(this.canPay(this.availableFunds, this.costMarketingLevel) && this.speedSoldPaperclips - 100 >=100) {
			//incremente the Marketing level if player can pay
			this.marketingLevel ++;
			//deduction of the marketing in the available funds
			this.availableFunds -= this.costMarketingLevel;
			//increatse the costMarketingLevel
			this.costMarketingLevel += 1;
			this.speedSoldPaperclips -= 100;
		}
	}
	getRandom(max) {
		return Math.floor(Math.random() * max);
	}
	getRandomArbitrary(min, max) {
		return Math.random() * (max - min) + min;
	}
	//---------------------------------------------
	//---------------------------------------------need to change this function. Sell more for more money
	canSoldInventory() {
		//can redude paperclip in inventory only if: More than 1 paperclip + the random is higher than the publicDemand / 2
		if(this.unsoldInventory > 0) {
			this.theRandomSellInventory = this.getRandom(101);
			//if the random number < public demand = -1paperclip in inventory and price per clip in available fund
			if(this.theRandomSellInventory <= this.publicDemand){
				this.unsoldInventory --;
				//add the price per clip in available funds
				this.availableFunds += this.pricePerClip;
			}
		}
	}
	countClipsPerSecond() {
		this.clipsPerSecond = this.clipsThisSecond + this.levelAutoClippers;
		this.clipsThisSecond = 0;
	}
	playerHasEnoughtWire() {
		if(this.inches > 0) {
			this.enoughtWire = true;
		}else {
			this.enoughtWire = false;
		}
		return this.enoughtWire;
	}
	getPriceForWire() {
		this.randPriceWire = this.getRandomArbitrary(14, 32);
	}
	buyWire(){
		if(this.canPay(this.availableFunds, this.randPriceWire)) {
			this.availableFunds -= this.randPriceWire;
			this.inches += 5000;

		}
	}
	addAutoClippersLevel() {
		if(this.canPay(this.availableFunds, this.autoClippersCost)) {
			this.levelAutoClippers ++;
			this.availableFunds -= this.autoClippersCost;
			this.autoClippersCost += 5;
		}
	}
	autoClippers() {
		if(this.inches >= this.levelAutoClippers) {
			this.paperclipNumber += this.levelAutoClippers;
			this.unsoldInventory += this.levelAutoClippers;
			this.inches -= this.levelAutoClippers;
			
		}
		else if(this.inches > 0 && this.inches < this.levelAutoClippers) {
			this.paperclipNumber += this.inches;
			this.unsoldInventory += this.inches;
			this.inches = 0;
		}
	}
}