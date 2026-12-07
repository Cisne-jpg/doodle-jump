import Character from "./character";
import Platform from "./platform";
import Button from "./button";

function setup() {
    createCanvas(400, 600);
}

// Define what states the game has
const gameState = {
    win: "gameWon",
	lose: "gameLose",
    intro: "gameIntro",
    active: "gameActive",
};

//  Track the current gamestate, intro by default
let currentGameState = gameState.intro;

// Make a new character
const gameCharacter = new Character(180, 400, 40, 40);

// Make a test platform
const testPlatform = new Platform(150, 500, 100, 15);

// Make an introductory button
const startButton = new Button(100, 100, 200, 100);

function draw() {
    background("grey");

    if (currentGameState === gameState.intro) {
		startButton.draw();
        
    } else if (currentGameState === gameState.active) {

    if (keyIsDown(LEFT_ARROW)) {
        gameCharacter.moveLeft();
    }

    if (keyIsDown(RIGHT_ARROW)) {
        gameCharacter.moveRight();
    }

    gameCharacter.fall();

    if (gameCharacter.isColliding(testPlatform)) {
        gameCharacter.yPos = testPlatform.yPos - gameCharacter.height;
        gameCharacter.jump();
    }

    gameCharacter.draw();
    testPlatform.draw();
    } else {
        rect(50, 50, 50, 50);
    }
}

function keyPressed() {
    if (keyCode === 32 &&
        currentGameState === gameState.active) {
        gameCharacter.jump();
    }
}

function mouseClicked(){
	if(currentGameState === gameState.intro &&
		startButton.isHovered()){
		currentGameState = gameState.active;
	}
}
