function setup() {
    createCanvas(min(windowWidth - 40, 400), 450);
    background("#FFF8EF");
  }
  
  function mouseDragged() {
    
      stroke("#2D8659");
      strokeWeight(8);
      strokeCap(ROUND);
  
      line(pmouseX, pmouseY, mouseX, mouseY);
      return false;
    
  }