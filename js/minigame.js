import { GAME_CONFIG } from './config.js';

let game;

export function startMiniGame(stage, onFinish) {
  if (game) game.destroy(true);

  class FallingNight extends Phaser.Scene {
    create() {
      const { canvas, colors, hud, player, timing } = GAME_CONFIG;
      this.finished = false;
      this.remaining = stage.timeLimit;
      this.lives = stage.startingLives;
      this.cursors = this.input.keyboard.createCursorKeys();
      this.player = this.add.polygon(player.startX, player.startY, player.starPoints, colors.player);
      this.add.circle(player.face.leftX, player.face.y, player.face.radius, colors.ink);
      this.add.circle(player.face.rightX, player.face.y, player.face.radius, colors.ink);
      this.timerText = this.add.text(hud.x, hud.y, `남은 시간 ${this.remaining}`, { fontSize: hud.fontSize, color: colors.text, fontStyle: 'bold' });
      this.livesText = this.add.text(hud.x, hud.y + hud.rowGap, `생명력 ${this.lives}`, { fontSize: hud.fontSize, color: colors.text, fontStyle: 'bold' });
      this.obstacles = [];
      this.spawnTimer = this.time.addEvent({ delay: stage.obstacle.spawnDelay, loop: true, callback: () => this.spawnObstacle() });
      this.clock = this.time.addEvent({ delay: timing.second, loop: true, callback: () => this.tickClock() });
      this.cameras.main.setBackgroundColor(stage.skyColor);
      this.scale.resize(canvas.width, canvas.height);
    }

    tickClock() {
      this.remaining -= 1;
      this.timerText.setText(`남은 시간 ${this.remaining}`);
      if (this.remaining <= 0) this.finish(true);
    }

    spawnObstacle() {
      const { colors } = GAME_CONFIG;
      const { minSize, maxSize, minSpeed, maxSpeed } = stage.obstacle;
      const size = Phaser.Math.Between(minSize, maxSize);
      const obstacle = this.add.rectangle(Phaser.Math.Between(size, GAME_CONFIG.canvas.width - size), -size, size, size, colors.ink);
      obstacle.speed = Phaser.Math.Between(minSpeed, maxSpeed);
      this.obstacles.push(obstacle);
    }

    takeDamage() {
      this.lives -= 1;
      this.livesText.setText(`생명력 ${this.lives}`);
      if (this.lives <= 0) this.finish(false);
    }

    update(_, delta) {
      if (this.finished) return;
      const { obstacle, player } = GAME_CONFIG;
      const speed = player.horizontalSpeed * delta / GAME_CONFIG.timing.second;
      if (this.cursors.left.isDown) this.player.x -= speed;
      if (this.cursors.right.isDown) this.player.x += speed;
      this.player.x = Phaser.Math.Clamp(this.player.x, player.minX, player.maxX);
      for (const item of this.obstacles) {
        item.y += item.speed * delta / GAME_CONFIG.timing.second;
        if (Phaser.Geom.Intersects.RectangleToRectangle(this.player.getBounds(), item.getBounds())) {
          item.destroy();
          this.takeDamage();
          break;
        }
      }
      this.obstacles = this.obstacles.filter((item) => {
        if (!item.active) return false;
        if (item.y > obstacle.despawnY) { item.destroy(); return false; }
        return true;
      });
    }

    finish(success) {
      if (this.finished) return;
      this.finished = true;
      this.spawnTimer.remove();
      this.clock.remove();
      this.time.delayedCall(GAME_CONFIG.timing.resultDelay, () => onFinish(success));
    }
  }

  game = new Phaser.Game({
    type: Phaser.AUTO,
    width: GAME_CONFIG.canvas.width,
    height: GAME_CONFIG.canvas.height,
    parent: 'phaser-game',
    backgroundColor: stage.skyColor,
    scene: FallingNight
  });
}

export function stopMiniGame() {
  if (game) { game.destroy(true); game = undefined; }
}
