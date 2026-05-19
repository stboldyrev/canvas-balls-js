class Ball {
  radius;
  color;
  direction;
  position;
  constructor(position, direction, radius, color) {
    this.radius = radius;
    this.color = color;
    this.direction = direction;
    this.position = position;
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }

  changeDirection() {
    this.direction.x = -this.direction.x;
    this.direction.y = -this.direction.y;
  }

  move() {
    this.position.x += this.direction.x;

    this.position.y += this.direction.y;
    if (this.position.x > window.innerWidth - this.radius) {
      this.direction.x = -this.direction.x;
    } else if (this.position.y > window.innerHeight - this.radius) {
      this.direction.y = -this.direction.y;
    } else if (this.position.x < 0 + this.radius) {
      this.direction.x = -this.direction.x;
    } else if (this.position.y < 0 + this.radius) {
      this.direction.y = -this.direction.y;
    }
  }

  getCoordinates() {
    return {
      centerX: this.position.x,
      centerY: this.position.y,
      minX: this.position.x - this.radius,
      minY: this.position.y - this.radius,
      maxX: this.position.x + this.radius,
      maxY: this.position.y + this.radius,
      radius: this.radius,
    };
  }
}
