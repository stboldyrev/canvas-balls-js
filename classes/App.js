class App {
  constructor(canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    this.ctx = canvas.getContext("2d");
    this.ctx.fillStyle = "black";
    this.ctx.fillRect(0, 0, canvas.width, canvas.height);
    this.ctx.beginPath();
  }

  clear() {
    this.ctx.fillStyle = "rgba(0,0,0,0.08)";

    this.ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
}
