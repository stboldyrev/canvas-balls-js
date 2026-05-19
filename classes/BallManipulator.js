class BallManipulator {
  arr = [];

  addBall(ball) {
    this.arr.push(ball);
  }

  checkBounce() {
    for (let i = 0; i < this.arr.length; i++) {
      for (let j = i + 1; j < this.arr.length; j++) {
        let b1 = this.arr[i];
        let b2 = this.arr[j];
        let dx = b2.getCoordinates().centerX - b1.getCoordinates().centerX;
        let dy = b2.getCoordinates().centerY - b1.getCoordinates().centerY;
        let distance = Math.sqrt(dx * dx + dy * dy);
        let minDistance = b1.radius + b2.radius;
        if (distance < minDistance) {
          b2.changeDirection();
          b1.changeDirection();

          let overlap = minDistance / distance;

          let nx = dx / distance;
          let ny = dy / distance;

          b1.position.x -= nx * (overlap / 2);
          b1.position.y -= ny * (overlap / 2);
          b2.position.x += nx * (overlap / 2);
          b2.position.y += ny * (overlap / 2);
        }
      }
    }
  }

  render(ctx) {
    this.arr.forEach((ball) => {
      ball.draw(ctx);
      ball.move();
    });
  }
}
