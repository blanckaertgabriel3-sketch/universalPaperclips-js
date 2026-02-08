export function saveGame(model) {
	const data = {
		//----BUSINESS
		paperclipNumber : model.paperclipNumber,
		availableFunds : model.availableFunds,
		unsoldInventory : model.unsoldInventory,
		//price paperclip
		pricePerClip : model.pricePerClip,
		publicDemand : model.publicDemand,
		//marketing
		marketingLevel : model.marketingLevel,
		costMarketingLevel : model.costMarketingLevel,
		//----MANUFACTURING
	
		inches : model.inches,
		//autoclippers
		levelAutoClippers : model.levelAutoClippers,
		autoClippersCost : model.autoClippersCost,
		//----------
		speedSoldPaperclips : model.speedSoldPaperclips,
		speedAutoclippers : model.speedAutoclippers,
	};
	const myJSON = JSON.stringify(data);
	localStorage.setItem("test.JSON", myJSON);
}



export function loadGame() {
	const text = localStorage.getItem("test.JSON");	
	
	if(!text) {
		//no data found 
		console.log("no data found; creating new data");
		return null;
	}
	const obj = JSON.parse(text);
	console.log("game loaded");
	return obj;
}