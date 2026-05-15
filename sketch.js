let JengaImg;

function preload() {
  JengaImg = loadImage("assets/images/Jenga-Download-PNG-Image.png"); // (PNGMart, n.d.)
}

function setup() {
  createCanvas(800, 450);

  background(235);

  image(JengaImg, width / 2 - 190, 119, 300, 300);

  let originX = width / 2 - 150;
  let originY = 85;
  stroke(80);
  strokeWeight(2);
  fill(210);

  fill(200);
  rect(originX - 300, originY + 300, 1000, 100, 100); // right bumper

  noStroke();
  fill(50);
  textSize(24);
  textAlign(CENTER);
  text("Jenga Tower Classroom Scene", width / 2, 50);
}

function draw() {}

function mousePressed() {
  fill(110, 69, 29);
  stroke(10);
  strokeWeight(1);

  rect(mouseX, mouseY, 70, 20);
}
function keyPressed() {}
