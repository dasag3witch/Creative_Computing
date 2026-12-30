let socket;
let sensorValue = 0;

function setup() {
  createCanvas(600, 400);

  socket = new WebSocket("ws://localhost:8765");

  socket.onopen = () => {
    console.log("Connected to Python bridge");
  };

  socket.onmessage = (event) => {
    sensorValue = Number(event.data);
  };
}


function draw() {
  background(100);

  let diameter = map(sensorValue, 0, 65535, 20, 210);

  //eyeball :0
  noStroke();
  fill("white");
  circle(width/2, height/2, 230);
  triangle(60,200, 242,300, 242,100);
  triangle(540,200, 358,300, 358,100);

  if (diameter >=20 && diameter < 50) {
    fill("black");
    circle(width / 2, height / 2, diameter);
  }
  else if (diameter > 50 && diameter <= 100) {
    fill("brown");
    circle(width/2, height/2, diameter);
    fill("red");
    circle(width/2-50, height/2-30, diameter/5);
    fill("black");
    circle(width/2, height/2, diameter/2);
  }
  else {
    fill("blue");
    circle(width/2, height/2, diameter);
    //circle 2
    fill(32,70,174);
    circle(width/2, height/2, diameter/2);
    //circle 3
    fill(0,41,154);
    circle(width/2, height/2, diameter/4);
  
    fill("skyblue");
    //cloud 1
    circle(width/2+70, height/2-40, diameter/4);
    circle(width/2+50, height/2-40, diameter/6.7);
    ellipse(width/2+60, height/2-30, diameter/2,diameter/6.7);
    //cloud 2
    circle(width/2-60, height/2+80, diameter/3);
    circle(width/2-90, height/2+80, diameter/4);
    ellipse(width/2-70, height/2+90, diameter/1.67,diameter/4);
    //cloud 3
    translate(40,50);
    scale(0.5);
    fill(186,222,255);
    circle(width/2+70, height/2-40, diameter/4);
    circle(width/2+50, height/2-40, diameter/6.67);
    ellipse(width/2+60, height/2-30, diameter/2,diameter/6.67);
  }
}
