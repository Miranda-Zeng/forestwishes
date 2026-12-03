let brushColor = "#2D8659";

function setup() {
    let canvas = createCanvas(min(windowWidth - 40, 400), 450);
    canvas.parent("canva");
    background("#FFF8EF");
  }
  
  function mouseDragged() {
    
    stroke(brushColor);
    strokeWeight(8);
    strokeCap(ROUND);
  
    line(pmouseX, pmouseY, mouseX, mouseY);
    return false;
    
  }

  function changeColor(color) {
    brushColor = color;
  }

  function clearCanvas() {
    background("#FFF8EF");
  }

  function finishTree() {
    let wish = document.getElementById("wish").value;
    if (wish.trim() === "") {
      alert("Please write a wish first!");
      return;
    }
    let canvas = document.querySelector("#canva canvas");
    document.getElementById("treePreview").src = canvas.toDataURL("image/png");
    document.getElementById("wishPreview").textContent = wish;
    document.getElementById("preview").style.display = "flex";
  }

  function closePreview() {
    document.getElementById("preview").style.display = "none";
  }

  function uploadTree() {
    let image = document.getElementById("treePreview").src;
    let newTree = document.createElement("img");
    newTree.src = image;
    newTree.className = "forestTree";
    document.getElementById("trees").appendChild(newTree);
    document.getElementById("preview").style.display = "none";
    document.getElementById("forest").style.display = "block";
    document.getElementById("drawingPage").style.display = "none";
  }