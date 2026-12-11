export default class Platform {
    xPos;
    yPos;
    width;
    height;

    constructor(x, y, width, height, type = "normal") {
    this.xPos = x;
    this.yPos = y;
    this.width = width;
    this.height = height;

    this.type = type;
    this.speed = 2;
    this.isBroken = false;
}

    draw() {
    if (this.isBroken) {
        return;
    }

    if (this.type === "normal") {
        fill("green");
    } else if (this.type === "moving") {
        fill("blue");
    } else if (this.type === "breaking") {
        fill("yellow");
    }

    rect(this.xPos, this.yPos, this.width, this.height);

    fill("white");
    }

	move() {
    if (this.type === "moving") {
        this.xPos += this.speed;

        if (this.xPos <= 0) {
            this.xPos = 0;
            this.speed = Math.abs(this.speed);
        } else if (this.xPos + this.width >= width) {
            this.xPos = width - this.width;
            this.speed = -Math.abs(this.speed);
        }
    }
    }

    breakPlatform() {
        if (this.type === "breaking") {
        this.isBroken = true;
       }
    }


}
