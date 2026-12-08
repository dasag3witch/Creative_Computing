//initializing,,,

let port;
let Distance = 0; // Perhaps in cm
let connectButton;
let o = 255;

function flower() {
  noStroke();
  push();
  fill(140,188,120);
  translate(0,10);
  cylinder(3,60);
  pop();

  push();
  translate(0,45);
  fill(81,56,56);
  sphere(7);
  pop();

  push();
  translate(10,10);
  rotate(-45);
  fill(140,188,120);
  ellipsoid(5,10);
  pop();

  push();
  translate(-10,10);
  rotate(45);
  fill(140,188,120);
  ellipsoid(5,10);
  pop();

  push();
  translate(0, 45);
  fill(251,182,37,100);
  sphere(15);
  pop();

}

function setup() {
  var canvas = createCanvas(800, 800, WEBGL);
  //canvas.parent("p5");
  port = createSerial();

  connectButton = createButton("Connect to Arduino");
  connectButton.mousePressed(() => {
    port.open(9600);
  });

 
}

//top hat 3d
function draw() {
  clear();
  background(225);

   let rotx = rotateX(Distance*12);


//arduino slosh,,,
  // Read one complete line from Arduino
  let data = port.readUntil("\n");

  if (data.length > 0) {
    let value = Number(data.trim()); // String to number

		// Check number is valid and positive
    if (Number.isFinite(value) && value > 0) {
      Distance = value;
    } else {
    console.log("uh oh"); //error test to see if data is being collected
    }
  }


if (Distance % 11 == 0 || Distance % 12 == 0 || Distance % 13 == 0 || Distance % 14 == 0) {
  console.log("!!!");
}

//top hat build
    angleMode(DEGREES);
      rotate(-10);
      //rotateY(frameCount);
      scale(2);
  console.log(Distance);


  
    

    //hat top
    push();
    fill(0);
    noStroke();
    translate(0,-60,0);
    scale(0.7,1.5,0.7);
    cylinder(50);
    pop();

  //hat base
    push();
    fill(20);
    noStroke();
    scale(1.2,0.2,1.2);
    translate(0,-90,0);
    cylinder();
    pop();

    //hat ribbon
    push();
    fill(130, 22, 22);
    noStroke();
    scale(0.8,0.2,0.8);
    translate(0,-140,0);
    cylinder();
    pop();


    flower()
    for (let x = 0; x !== 3; x += 1){
      rotate(20);
      translate(-5,0);
      flower();
    }

  
    orbitControl();
}

