let game;

export function startMiniGame(onFinish) {
  if (game) game.destroy(true);
  class FallingNight extends Phaser.Scene {
    create() {
      this.finished = false; this.remaining = 20; this.cursors = this.input.keyboard.createCursorKeys(); this.targetX = null;
      this.player = this.add.polygon(180, 500, [0,-25, 7,-8, 25,-8, 11,5, 16,23, 0,13, -16,23, -11,5, -25,-8, -7,-8], 0xffd65a);
      this.add.circle(172, 498, 3, 0x17213e); this.add.circle(188, 498, 3, 0x17213e);
      this.timerText = this.add.text(16, 14, '남은 시간 20', { fontSize: '18px', color: '#f6f2e8', fontStyle: 'bold' }); this.obstacles = [];
      this.spawnTimer = this.time.addEvent({ delay: 700, loop: true, callback: () => this.spawnObstacle() });
      this.clock = this.time.addEvent({ delay: 1000, loop: true, callback: () => { this.remaining -= 1; this.timerText.setText(`남은 시간 ${this.remaining}`); if (this.remaining <= 0) this.finish(true); } });
      this.input.on('pointerdown', (pointer) => { this.targetX = Phaser.Math.Clamp(pointer.x, 25, 335); });
    }
    spawnObstacle() { const size = Phaser.Math.Between(18, 34); const obstacle = this.add.rectangle(Phaser.Math.Between(size, 360 - size), -size, size, size, 0x17213e); obstacle.speed = Phaser.Math.Between(145, 210); this.obstacles.push(obstacle); }
    update(_, delta) { if (this.finished) return; const speed = 260 * delta / 1000; if (this.cursors.left.isDown) this.player.x -= speed; if (this.cursors.right.isDown) this.player.x += speed; if (this.targetX) this.player.x = Phaser.Math.Linear(this.player.x, this.targetX, 0.12); this.player.x = Phaser.Math.Clamp(this.player.x, 25, 335); this.obstacles.forEach((obstacle) => { obstacle.y += obstacle.speed * delta / 1000; if (Phaser.Geom.Intersects.RectangleToRectangle(this.player.getBounds(), obstacle.getBounds())) this.finish(false); }); this.obstacles = this.obstacles.filter((obstacle) => { if (obstacle.y > 670) { obstacle.destroy(); return false; } return true; }); }
    finish(success) { if (this.finished) return; this.finished = true; this.spawnTimer.remove(); this.clock.remove(); this.time.delayedCall(300, () => onFinish(success)); }
  }
  game = new Phaser.Game({ type: Phaser.AUTO, width: 360, height: 600, parent: 'phaser-game', backgroundColor: '#27345d', scene: FallingNight });
}

export function stopMiniGame() { if (game) { game.destroy(true); game = undefined; } }
