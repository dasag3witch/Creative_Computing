
let x = 0.5;
colors = ["orange","red"]
let y = 0;
let d1rotation = 0;
let d2flight = 0;


function setup() {
  let cnv = createCanvas(500, 500, WEBGL);
  // Help blind or low-vision users understand your sketch
  describe("An interactive garden.");
  debugMode();
  angleMode(DEGREES);


}


function sunflower() {
  //stem
  scale(x);
  translate(-80,-105);
  noStroke();
  push();
  fill(40,102,38);
  translate(0,30);
  cylinder(6,150);
  pop();

  //middle
  push();
  translate(0,-40);
  fill(55,45,41);
  sphere(15);
  pop();
  
  //leaves
  push();
  translate(15,40);
  rotate(45);
  fill(40,102,38);
  ellipsoid(10,20);
  pop();

  push();
  translate(-15,35);
  rotate(-45);
  fill(40,102,38);
  ellipsoid(10,20);
  pop();

  //petals,,,
  push();
  push();
  translate(0,-75);
  fill(colors[y]);
  ellipsoid(8,25);
  pop();
  
  push();
  translate(0,-10);
  fill(colors[y]);
  ellipsoid(8,25);
  pop();

  push();
  rotate(90);
  translate(-40,-30);
  fill(colors[y]);
  ellipsoid(8,25);
  pop();

  push();
  rotate(90);
  translate(-40,30);
  fill(colors[y]);
  ellipsoid(8,25);
  pop();

  push();
  translate(-20,-60);
  rotate(-45);
  fill(colors[y]);
  ellipsoid(8,25);
  pop();

  push();
  translate(20,-20);
  rotate(-45);
  fill(colors[y]);
  ellipsoid(8,25);
  pop();

  push();
  translate(-20,-20);
  rotate(45);
  fill(colors[y]);
  ellipsoid(8,25);
  pop();

  push();
  translate(20,-60);
  rotate(45);
  fill(colors[y]);
  ellipsoid(8,25);
  pop();
  pop();
}
function dandelion1() {
  //stem
  rotateY(d1rotation);
  scale(x);
  translate(0,-40);
  noStroke();
  push();
  fill(140,188,120);
  translate(0,10);
  cylinder(3,60);
  pop();

  //middle
  push();
  translate(0,-25);
  fill(244,76,120,150);
  sphere(10);
  pop();

  push();
  translate(10,10);
  rotate(45);
  fill(140,188,120);
  ellipsoid(5,10);
  pop();

  push();
  translate(-10,10);
  rotate(-45);
  fill(140,188,120);
  ellipsoid(5,10);
  pop();

  push();
  fill(255,255,255,200);
  translate(0,-20);
  ellipsoid(15,4);
  pop();
  
  push();
  fill(255,255,255,200);
  translate(0,-23);
  ellipsoid(15,4);
  pop();
  
  push();
  fill(255,255,255,200);
  translate(0,-26);
  ellipsoid(15,4);
  pop();
  
  push();
  fill(255,255,255,200);
  translate(0,-29);
  ellipsoid(15,4);
  pop();
}
function dandelion2() {  

  //stem
  scale(x);
  translate(80,-40);
  noStroke();
  push();
  fill(81,120,82);
  translate(0,10);
  cylinder(3,60);
  pop();

  push();
  noStroke();
  translate(0,-25);
  fill("yellow");
  sphere(10);
  pop();

  push();
  translate(10,10);
  rotate(45);
  fill(81,120,82);
  ellipsoid(5,10);
  pop();

  push();
  translate(-10,10);
  rotate(-45);
  fill(81,120,82);
  ellipsoid(5,10);
  pop();

  push();
  translate(0,d2flight);
  fill(255,255,255,200);
  translate(0,-25);
  sphere(20);
  pop();
}


function grow() {


    x += 0.0006;
  
}

function mouseClicked() {
  if (y == 0) {
    y = 1;
  } else {
    y = 0;
  }
}

function keyPressed() {
  if (key == "g" ) {
    d1rotation += 30;
    //console.log("g pressed!"); // rotates the middle dandelion [g]
  } else if (key == "h") {
    d2flight -= 10;
    //console.log("h pressed!"); // causes the second dandelion's seeds to fly away (upwards) [h]
  } else if (key == "r") {
    x = 0.5;
    d2flight = 0;
    d1rotation = 0;
    y = 0;                      //reset key :) [r]
  }

}


function draw() {
  background("skyblue");
  
  //soil!!
  push();
  fill(112,63,39);
  box(700,10,700);
  pop();
  orbitControl();

  push();
  sunflower();
  pop();

  push();
  dandelion1();
  pop();

  push();
  dandelion2();
  pop();



if (x < 2 && x != 0.45) {
  grow();
  //console.log(x); //testing if the code runs correctly via log >.<
} else {
  x = 2; // stops the growth when flowers are big enough
}


  

}



