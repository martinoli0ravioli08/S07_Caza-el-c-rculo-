let x = 200;
let y = 150;
let r = 30; // radio
let score = 0;

let startTime = 0;
let gameOver = false;

let pausa = false;
let dificil = false;

let flowers = []; // Array para almacenar flores al final

function setup() {
  createCanvas(900, 500);
  x = width / 2;
  y = height / 2;
  moveCircle();
  startTime = millis();
  textAlign(CENTER, CENTER);
}

function draw() {
  background(255);

  if (pausa) {
    fill(150, 100, 255);
    textSize(20);
    text("PAUSA (P para seguir)", width / 2, height / 2);
    textSize(16);
    text(dificil ? "Modo: DIFÍCIL (D)" : "Modo: NORMAL (D)", width / 2, height / 2 + 30);
    return;
  }

  let t = timeLeft();
  if (t === 0) gameOver = true;

  textSize(18);
  fill(150, 100, 255);
  text("Tiempo: " + nf(t, 2), width / 2, height / 10);
  text("Puntos: " + score, width / 2, 2 * height / 10);

  if (!gameOver) {
    fill(187, 41, 255);
    circle(x, y, r * 2);
  } else {
    // Animación de flores
    if (flowers.length === 0) {
      for (let i = 0; i < 50; i++) { // crear 50 flores
        flowers.push(new Flower(random(width), random(-200, -50)));
      }
    }

    for (let f of flowers) {
      f.update();
      f.show();
    }

    textSize(24);
    fill(187, 41, 255);
    text("¡FIN! Puntos: " + score, width / 2, height / 2);
  }
}

function moveCircle() {
  x = random(r, width - r);
  y = random(r, height - r);
}

function mousePressed() {
  if (gameOver) return;
  let d = dist(mouseX, mouseY, x, y);
  if (d < r) {
    moveCircle();
    r = max(10, r - 2);
    score += 1;
  }
}

function timeLeft() {
  let total = dificil ? 10 : 20;
  let elapsed = int((millis() - startTime) / 1000);
  return max(0, total - elapsed);
}

function keyPressed() {
  if (key === 'R' || key === 'r') {
    score = 0;
    gameOver = false;
    flowers = []; // limpiar flores
    startTime = millis();
    moveCircle();
    r = 30;
  }
  if (key === 'P' || key === 'p') pausa = !pausa;
  if (key === 'D' || key === 'd') {
    dificil = !dificil;
    startTime = millis();
  }
}

// Clase Flower para animación
class Flower {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = random(10, 25);
    this.speed = random(1, 3);
    this.color = color(random(150, 255), random(100, 200), random(150, 255));
  }

  update() {
    this.y += this.speed;
    if (this.y > height + this.size) { // reaparece arriba
      this.y = random(-200, -50);
      this.x = random(width);
    }
  }

  show() {
    fill(this.color);
    noStroke();
    ellipse(this.x, this.y, this.size, this.size); // círculo simple como flor
    ellipse(this.x + this.size/2, this.y, this.size/2, this.size/2);
    ellipse(this.x - this.size/2, this.y, this.size/2, this.size/2);
    ellipse(this.x, this.y + this.size/2, this.size/2, this.size/2);
    ellipse(this.x, this.y - this.size/2, this.size/2, this.size/2);
  }
}