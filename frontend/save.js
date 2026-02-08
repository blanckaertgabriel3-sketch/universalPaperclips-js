let save = {
	name: "Toto",
	paperclipNumber : 1000,
	availableFunds : 50.33,
	unsoldInventory : 800,
	pricePerClip : 0.95

};
function saveGame() {
	const myJSON = JSON.stringify(save);
	localStorage.setItem("test.JSON", myJSON);
}
function loadGame() {
	const text = localStorage.getItem("test.JSON");
	
	if(!text) {
		//no save found 
		console.log("no save found; creating new save");
		save = {
			name: "tintin",
			paperclipNumber : 0,
			availableFunds : 0,
			unsoldInventory : 0,
			pricePerClip : 0.6
			
		};
	}
	const obj = JSON.parse(text);
	console.log("obj", obj);
}
loadGame();
saveGame();