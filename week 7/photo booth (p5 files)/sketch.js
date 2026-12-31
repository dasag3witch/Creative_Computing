let video;
let clicks = 0;

function setup() {
createCanvas(640, 360);

video = createCapture(VIDEO);

video.size(640, 360);
video.hide();
  
  frameRate(6);

}

function draw() {

  //image x-left corner, y-left corner, width and height:
  //image(video, 0, 0, 320, 180);
  //image(video, 0, 180, 320, 180);
  //image(video, 320, 0, 320, 180);
  //image(video, 320, 180, 320, 180);
  
  stroke("white");
  strokeWeight(5)
  
  line(320, 0, 320, 640);
  line(0, 180, 640, 180);
  fill(150,200);
  
  if (clicks == 0) {
    console.log("Click to start!")
    rect(0,0,320,180,);
    rect(0,180,320,180);
    rect(320,0,320,180);
    rect(320,180,320,180);
  } else if (clicks == 1) {
    image(video, 0, 0, 320, 180);
    image(video, 0, 180, 320, 180);
    image(video, 320, 0, 320, 180);
    image(video, 320, 180, 320, 180);
      rect(0,180,320,180);
      rect(320,0,320,180);
      rect(320,180,320,180);
  } else if (clicks == 2) {
    image(video, 0, 180, 320, 180);
    image(video, 320, 0, 320, 180);
    image(video, 320, 180, 320, 180);
      rect(320,0,320,180);
      rect(320,180,320,180);
  } else if (clicks == 3) {
      image(video, 320, 0, 320, 180);
      image(video, 320, 180, 320, 180);
      rect(320,0,320,180);
  } else if (clicks == 4) {
      image(video, 320, 0, 320, 180);
  } else {

  }
}
  
function mouseClicked() {
  if (clicks >= 0 && clicks !== 4 && clicks < 5) {
    clicks += 1;
    console.log("click!");
  } else {
    console.log("done!!")
    clicks += 1;
  }
}



