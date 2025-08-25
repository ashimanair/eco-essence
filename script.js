var currentEvents = ["Deforestation", "Forest Fires", "Drought", "Air Quality", "Desertifiction", "Ocean Acidification", "Oil Spills", "Pesticide Runoff", "Plastic Pollution"];

var messageButton = $(`.message-button`);
var randomMessageSpace = $(`.random-message-space`);

function giveCurrentEvent(){
  var randomIndex = Math.floor(Math.random() * currentEvents.length);
  var randomEvent = currentEvents[randomIndex];
  randomMessageSpace.text(randomEvent);
};

messageButton.on("click", giveCurrentEvent);

