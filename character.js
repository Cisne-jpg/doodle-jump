export default class Character {
    xPos;
    yPos;
    width;
    height;

    constructor(x, y, width, height) {
        this.xPos = x;
        this.yPos = y;
        this.width = width;
        this.height = height;
        this.speed = 5;
        this.yVelocity = 0;
        this.gravity = 0.5;
        this.jumpForce = 12;
        this.previousY = y;
    }

    draw() {
        rect(this.xPos, this.yPos, this.width, this.height);
    }

    jump() {
    this.yVelocity = -this.jumpForce;
    }

    fall() {
    this.previousY = this.yPos;
    this.yVelocity += this.gravity;
    this.yPos += this.yVelocity;
    }

    
    isColliding(object) {
    if (
        this.yVelocity > 0 &&
        this.previousY + this.height <= object.yPos &&
        this.yPos + this.height >= object.yPos &&
        this.xPos + this.width >= object.xPos &&
        this.xPos <= object.xPos + object.width
    ) {
        return true;
    }

    return false;
}

    moveLeft() {
    this.xPos -= this.speed;
}

    moveRight() {
    this.xPos += this.speed;
}
}
