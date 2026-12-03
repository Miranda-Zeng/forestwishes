function setup() {
    createCanvas(500, 400);
    background(255);
  }
  
  function mouseDragged() {
    
      stroke("#2D8659");
      strokeWeight(8);
      strokeCap(ROUND);
  
      line(pmouseX, pmouseY, mouseX, mouseY);
      return false;
    
  }