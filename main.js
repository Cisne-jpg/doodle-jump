import Character from "./character";
import Platform from "./platform";
import Button from "./button";

function setup() {
    createCanvas(400, 600);
    generatePlatforms();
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

const platforms = [];

// Make an introductory button
const startButton = new Button(100, 100, 200, 100);


//Generates random platforms
function generatePlatforms() {
    platforms.push(new Platform(150, 500, 100, 15));

    for (let i = 1; i <= 5; i++) {
        const x = random(0, 300);
        const y = 500 - i * 90;

        platforms.push(new Platform(x, y, 100, 15));
    }
}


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

    for (const platform of platforms) {
        if (gameCharacter.isColliding(platform)) {
            gameCharacter.yPos = platform.yPos - gameCharacter.height;
            gameCharacter.jump();
            break;
        }
    }

    for (const platform of platforms) {
        platform.draw();
    }

    gameCharacter.draw();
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
