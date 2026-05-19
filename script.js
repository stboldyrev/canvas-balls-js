let canvas = document.getElementById("canvasId");
let button = document.querySelector("#buttonId");

let app = new App(canvas);

let ballManipulator = new BallManipulator();
let ctx = canvas.getContext("2d");

button.classList.add("blinking");
button.addEventListener("click", function createBallFunc() {
  this.classList.remove("blinking");

  button.style.pointerEvents = "none";

  setTimeout(() => {
    button.style.pointerEvents = "auto";
  }, 300);

  let pos = new Vector(canvas.width / 2, canvas.height / 2);
  let dir = new Vector(
    (Math.random() * 2 - 1) * 4,
    (Math.random() * 2 - 1) * 4,
  );
  let ball = new Ball(
    pos,
    dir,
    Math.floor(Math.random() * 14 + 17),
    `rgb(${Math.floor(Math.random() * 256) + "," + Math.floor(Math.random() * 256) + "," + Math.floor(Math.random() * 256)})`,
  );

  ballManipulator.addBall(ball);

  if (ballManipulator.arr.length == 24) {
    this.removeEventListener("click", createBallFunc);
    button.style.opacity = "0";
    setTimeout(() => {
      button.remove();
    }, 2000);
  }
});

let inter = setInterval(() => {
  app.clear();
  ballManipulator.checkBounce();
  ballManipulator.render(ctx);
}, 10);
