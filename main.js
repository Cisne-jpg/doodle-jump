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

function checkGameOver() {
    if (gameCharacter.yPos > height) {
        currentGameState = gameState.lose;
    }
}

let score = 0;

//  Track the current gamestate, intro by default
let currentGameState = gameState.intro;

// Make a new character
const gameCharacter = new Character(180, 400, 40, 40);

const platforms = [];

// Make an introductory button
const startButton = new Button(100, 350, 200, 60);


const restartButton = new Button(100, 350, 200, 60);

function drawIntro() {
    fill("black");
    textAlign(CENTER, CENTER);

    textSize(40);
    text("Doodle Jump", width / 2, 150);

    textSize(18);
    text("Use the arrow keys to move", width / 2, 230);
    text("Jump as high as you can!", width / 2, 260);

    fill("white");
    startButton.draw();

    fill("black");
    textSize(22);
    text("Play", width / 2, 380);
}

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
        score += offset;
    }
}

function drawScore() {
    fill("black");
    textSize(20);
    textAlign(LEFT, TOP);
    text("Score: " + Math.floor(score), 10, 10);
}

function resetGame() {
    score = 0;

    gameCharacter.xPos = 180;
    gameCharacter.yPos = 400;
    gameCharacter.yVelocity = 0;
    gameCharacter.previousY = 400;

    platforms.length = 0;

    generatePlatforms();

    currentGameState = gameState.active;
}

//For removing platforms out of the scope
function removePlatforms() {
    for (let i = platforms.length - 1; i >= 0; i--) {
        if (
            platforms[i].yPos > height ||
            platforms[i].isBroken
        ) {
            platforms.splice(i, 1);
        }
    }
}

//Generates new platforms
function addPlatforms() {
    while (platforms[platforms.length - 1].yPos > -90) {

        const highestPlatform = platforms[platforms.length - 1];

        let minX = highestPlatform.xPos - 120;
        let maxX = highestPlatform.xPos + 120;

        if (minX < 20) {
            minX = 20;
        }

        if (maxX > 280) {
            maxX = 280;
        }

        const x = random(minX, maxX);
        const y = highestPlatform.yPos - 65;
        const type = getRandomPlatformType();

        if (type === "breaking") {
            let extraX;

            if (x < 150) {
                extraX = random(180, 280);
            } else {
                extraX = random(20, 120);
            }

            const extraY = y + random(20, 45);

            platforms.push(
                new Platform(extraX, extraY, 100, 15, "breaking")
            );

            platforms.push(
                new Platform(x, y, 100, 15, "normal")
            );

        } else {
            platforms.push(
                new Platform(x, y, 100, 15, type)
            );
        }
    }
}

function getRandomPlatformType() {
    const chance = random(0, 100);

    if (chance < 40) {
        return "normal";
    } else if (chance < 70) {
        return "moving";
    } else {
        return "breaking";
    }
}

function drawGameOver() {
    fill("black");
    textAlign(CENTER, CENTER);

    textSize(40);
    text("Game Over", width / 2, 180);

    textSize(25);
    text("Score: " + Math.floor(score), width / 2, 260);

    fill("white");
    restartButton.draw();

    fill("black");
    textSize(20);
    text("Play Again", width / 2, 380);
}

function draw() {
    background("grey");

    if (currentGameState === gameState.intro) {
		drawIntro();
        
    } else if (currentGameState === gameState.active) {

    if (keyIsDown(LEFT_ARROW)) {
        gameCharacter.moveLeft();
    }

    if (keyIsDown(RIGHT_ARROW)) {
        gameCharacter.moveRight();
    }

    gameCharacter.fall();

    for (const platform of platforms) {
        platform.move();
    }

    for (const platform of platforms) {
        if (
            !platform.isBroken &&
            gameCharacter.isColliding(platform)
        ) {
            if (platform.type === "breaking") {
                platform.breakPlatform();
            } else {
                gameCharacter.yPos =
                    platform.yPos - gameCharacter.height;

                gameCharacter.jump();
                break;
            }
        }
    }

    scrollWorld();
    removePlatforms();
    addPlatforms();

    for (const platform of platforms) {
        platform.draw();
    }

    gameCharacter.draw();
    drawScore();
    checkGameOver();
} else if (currentGameState === gameState.lose) {
    drawGameOver();
}
}


function mouseClicked() {
    if (currentGameState === gameState.intro) {
        if (startButton.isHovered()) {
            resetGame();
        }
    } else if (currentGameState === gameState.lose) {
        if (restartButton.isHovered()) {
            resetGame();
        }
    }
}
