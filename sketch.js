
// set the velocity, velocity noise(change),bouncing and reaction to the cursor
class Mover {
  constructor(x, y, col) {
    this.baseX = x;
    this.baseY = y;

    this.x = x;
    this.y = y;

    // intial velocity
    this.vx = random(-1, 1);
    this.vy = random(-1, 1);

    this.ax = 0;
    this.ay = 0;

    this.mass = random(0.8, 1.4);
    this.bounce = 0.85; 
    this.col = col;
    this.size = random(3, 6);

    // random change on velocity by using noise
    this.t = random(1000);
  }

  applyForce(fx, fy) {
    this.ax += fx / this.mass;
    this.ay += fy / this.mass;
  }

  noiseForce() {
  
    let nx = map(noise(this.t), 0, 1, -0.4, 0.4);
    let ny = map(noise(this.t + 500), 0, 1, -0.4, 0.4);

    this.applyForce(nx, ny);

    // let the timer for noise to increase
    this.t += 0.01;
  }

  mouseInteraction() {
    let d = dist(this.x, this.y, mouseX, mouseY);

    // mouse/cursor reaction, attract by clicking left button
    if (mouseIsPressed && mouseButton === LEFT) {
      let force = map(d, 0, 200, 1.2, 0.05);
      let fx = (mouseX - this.x) * force * 0.03;
      let fy = (mouseY - this.y) * force * 0.03;
      this.applyForce(fx, fy);
    }

    // repel by clicking the right button
    if (mouseIsPressed && mouseButton === RIGHT || keyIsDown(SHIFT)) {
      let force = map(d, 0, 250, 2.5, 0.05);
      let fx = -(mouseX - this.x) * force * 0.03;
      let fy = -(mouseY - this.y) * force * 0.03;
      this.applyForce(fx, fy);
    }

    // highlight
    if (d < 150) {
      this.highlight = map(d, 150, 0, 0, 160);
    } else {
      this.highlight = 0;
    }
  }

  physicsUpdate() {
    // put the force and change the velocity
    this.vx += this.ax;
    this.vy += this.ay;

    // fraction
    this.vx *= 0.97;
    this.vy *= 0.97;
    this.x += this.vx;
    this.y += this.vy;

    // erase the variable on velocity after the movement
    this.ax = 0;
    this.ay = 0;

    // bouncing at the edge of screen
    if (this.x < 0 || this.x > width) {
      this.vx *= -this.bounce;
      this.x = constrain(this.x, 0, width);
    }
    if (this.y < 0 || this.y > height) {
      this.vy *= -this.bounce;
      this.y = constrain(this.y, 0, height);
    }
  }

  show() {
    noStroke();
    fill(
      red(this.col) + this.highlight,
      green(this.col) + this.highlight,
      blue(this.col) + this.highlight,
      180
    );
    ellipse(this.x, this.y, this.size, this.size);
  }

  update() {
    this.noiseForce();
    this.mouseInteraction();
    this.physicsUpdate();
  }
}

//functions for mapping up the particles
let movers = [];

function setup() {
  createCanvas(800, 960);
  background(170, 210, 255);
  createDoraemonPattern();
}

function createDoraemonPattern() {
  let cx = width / 2;
  let cy = height * 0.42;

  let addCircle = (count, minR, maxR, col, offsetY = 0) => {
    for (let i = 0; i < count; i++) {
      let ang = random(TWO_PI);
      let r = random(minR, maxR);
      let x = cx + cos(ang) * r;
      let y = cy + sin(ang) * r + offsetY;
      movers.push(new Mover(x, y, col));
    }
  };

  // paint the color for the face(face color, eyes, mouse.etc)
  addCircle(900, 200, 260, color(70, 140, 255));
  addCircle(800, 0, 175, color(255, 255, 255));
  addCircle(300, 0, 45, color(255, 255, 255), -100);
  addCircle(300, 0, 45, color(255, 255, 255), -100);
  addCircle(150, 0, 15, color(30, 30, 30), -102);
  addCircle(150, 0, 15, color(30, 30, 30), -102);
  addCircle(300, 0, 25, color(255, 60, 60), -40);
  addCircle(50, 0, 7, color(255, 255, 255), -48);
  for (let i = 0; i < 350; i++) {
    let ang = random(0, PI);
    let r = random(100, 150);
    let x = cx + cos(ang) * r;
    let y = cy + 90 + sin(ang) * r * 0.7;
    movers.push(new Mover(x, y, color(40, 40, 40)));
  }

  addCircle(350, 0, 60, color(255, 220, 80), 230);
}
//accumulate the trace
function draw() {

  for (let m of movers) {
    m.update();
    m.show();
  }
//mouse pressing highlight
  if (mouseIsPressed) {
    noStroke();
    for (let i = 150; i > 0; i -= 10) {
      fill(255, 255, 255, map(i, 150, 0, 20, 0));
      ellipse(mouseX, mouseY, i);
    }
  }

  fill(0, 150);
  textAlign(CENTER);
  textSize(42);
  text("Final Project", width / 2, height - 40);
}
