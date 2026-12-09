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


//Generates platforms
function generatePlatforms() {
    platforms.push(new Platform(150, 500, 100, 15));
    addPlatforms();
}

//Allows scrolling on the world
function scrollWorld() {
    if (gameCharacter.yPos < height / 2) {
        const offset = height / 2 - gameCharacter.yPos;

        gameCharacter.yPos = height / 2;

        for (const platform of platforms) {
            platform.yPos += offset;
        }
    }
}

//For removing platforms out of the scope
function removePlatforms() {
    for (let i = platforms.length - 1; i >= 0; i--) {
        if (platforms[i].yPos > height) {
            platforms.splice(i, 1);
        }
    }
}

//Generates new platforms
function addPlatforms() {
    while (platforms.length < 6) {
        const highestPlatform = platforms[platforms.length - 1];

        const x = constrain(
            highestPlatform.xPos + random(-120, 120),
            0,
            width - 100
        );

        const y = highestPlatform.yPos - 90;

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

    scrollWorld();
    removePlatforms();
    addPlatforms();

    for (const platform of platforms) {
        platform.draw();
    }

    gameCharacter.draw();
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
