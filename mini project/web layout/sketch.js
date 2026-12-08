let port;
let Distance = 0; // Perhaps in cm
let connectButton;


function setup() {
  createCanvas(400, 400, WEBGL);
  port = createSerial();

  connectButton = createButton("Connect to Arduino");
  connectButton.mousePressed(() => {
    port.open(9600);
  });

  displayMode 

}

//top hat 3d
function draw() {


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


//top hat build
    background(255);
    angleMode(DEGREES);
      rotateX(frameCount*Distance*0.1);
      //rotateY(frameCount);
  
    

    //hat top
    push();
    fill(20);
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
    fill("maroon");
    noStroke();
    scale(0.8,0.2,0.8);
    translate(0,-140,0);
    cylinder();
    pop();


    
    orbitControl();
}

