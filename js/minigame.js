import { GAME_CONFIG } from './config.js';

let game;
let activeScene;

class StageScene extends Phaser.Scene {
  constructor(stage, onFinish, modifiers) {
    super();
    this.stage = stage;
    this.onFinish = onFinish;
    this.modifiers = modifiers;
    this.touchDirections = new Set();
  }

  createBase() {
    const { canvas, colors, hud, timing } = GAME_CONFIG;
    this.finished = false;
    this.remaining = this.stage.timeLimit + this.modifiers.extraTime;
    activeScene = this;
    this.cameras.main.setBackgroundColor(this.stage.skyColor);
    this.timerText = this.add.text(hud.x, hud.y, `남은 시간 ${this.remaining}`, { fontSize: hud.fontSize, color: colors.text, fontStyle: 'bold' });
    this.clock = this.time.addEvent({ delay: timing.second, loop: true, callback: () => this.tickClock() });
    this.scale.resize(canvas.width, canvas.height);
  }

  createPlayer(position) {
    const { colors, player } = GAME_CONFIG;
    const star = this.add.polygon(0, 0, player.starPoints, colors.player);
    const leftEye = this.add.circle(player.face.leftOffsetX, player.face.offsetY, player.face.radius, colors.ink);
    const rightEye = this.add.circle(player.face.rightOffsetX, player.face.offsetY, player.face.radius, colors.ink);
    this.player = this.add.container(position.x, position.y, [star, leftEye, rightEye]);
  }

  tickClock() {
    this.remaining -= 1;
    this.timerText.setText(`남은 시간 ${this.remaining}`);
    if (this.remaining <= 0) this.finish(this.successWhenTimeRunsOut);
  }

  finish(success) {
    if (this.finished) return;
    this.finished = true;
    this.clock.remove();
    this.time.delayedCall(GAME_CONFIG.timing.resultDelay, () => this.onFinish(success));
  }

  isMoving(direction) {
    return this.touchDirections.has(direction);
  }
}

class SurvivalScene extends StageScene {
  create() {
    const { hud, colors, player } = GAME_CONFIG;
    this.successWhenTimeRunsOut = true;
    this.createBase();
    this.lives = this.stage.startingLives + this.modifiers.extraLives;
    this.cursors = this.input.keyboard.createCursorKeys();
    this.createPlayer({ x: player.startX, y: player.startY });
    this.livesText = this.add.text(hud.x, hud.y + hud.rowGap, `생명력 ${this.lives}`, { fontSize: hud.fontSize, color: colors.text, fontStyle: 'bold' });
    this.obstacles = [];
    this.spawnTimer = this.time.addEvent({ delay: this.stage.obstacle.spawnDelay, loop: true, callback: () => this.spawnObstacle() });
  }

  spawnObstacle() {
    const { colors, canvas } = GAME_CONFIG;
    const { minSize, maxSize, minSpeed, maxSpeed } = this.stage.obstacle;
    const size = Phaser.Math.Between(minSize, maxSize);
    const obstacle = this.add.rectangle(Phaser.Math.Between(size, canvas.width - size), -size, size, size, colors.ink);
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
    const { obstacle, player, timing } = GAME_CONFIG;
    const speed = player.movementSpeed * delta / timing.second;
    if (this.cursors.left.isDown || this.isMoving('left')) this.player.x -= speed;
    if (this.cursors.right.isDown || this.isMoving('right')) this.player.x += speed;
    this.player.x = Phaser.Math.Clamp(this.player.x, player.minX, player.maxX);
    for (const item of this.obstacles) {
      item.y += item.speed * delta / timing.second;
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
    if (this.spawnTimer) this.spawnTimer.remove();
    super.finish(success);
  }
}

class CollectionScene extends StageScene {
  create() {
    const { collectible, colors, hud } = GAME_CONFIG;
    this.successWhenTimeRunsOut = false;
    this.createBase();
    this.collected = 0;
    this.collectedText = this.add.text(hud.x, hud.y + hud.rowGap, `별빛 ${this.collected} / ${this.stage.collectibleCount}`, { fontSize: hud.fontSize, color: colors.text, fontStyle: 'bold' });
    this.stage.collectiblePositions.forEach(([x, y]) => {
      const item = this.add.star(x, y, collectible.points, collectible.innerRadius, collectible.outerRadius, colors.player);
      item.setInteractive({ useHandCursor: true });
      item.on('pointerdown', () => this.collect(item));
    });
  }

  collect(item) {
    if (this.finished || !item.active) return;
    item.destroy();
    this.collected += 1;
    this.collectedText.setText(`별빛 ${this.collected} / ${this.stage.collectibleCount}`);
    if (this.collected === this.stage.collectibleCount) this.finish(true);
  }
}

class MazeScene extends StageScene {
  create() {
    const { colors } = GAME_CONFIG;
    this.successWhenTimeRunsOut = false;
    this.createBase();
    this.cursors = this.input.keyboard.createCursorKeys();
    this.createPlayer(this.stage.maze.start);
    this.obstacles = this.stage.maze.obstacles.map((item) => this.add.rectangle(item.x, item.y, item.width, item.height, colors.ink));
    const exit = this.stage.maze.exit;
    this.exit = this.add.rectangle(exit.x, exit.y, exit.width, exit.height, colors.text);
    this.add.text(exit.x, exit.y, '출구', { fontSize: '14px', color: '#17213e' }).setOrigin(0.5);
  }

  update(_, delta) {
    if (this.finished) return;
    const { player, timing } = GAME_CONFIG;
    const speed = player.movementSpeed * delta / timing.second;
    if (this.cursors.left.isDown || this.isMoving('left')) this.player.x -= speed;
    if (this.cursors.right.isDown || this.isMoving('right')) this.player.x += speed;
    if (this.cursors.up.isDown || this.isMoving('up')) this.player.y -= speed;
    if (this.cursors.down.isDown || this.isMoving('down')) this.player.y += speed;
    this.player.x = Phaser.Math.Clamp(this.player.x, player.minX, player.maxX);
    this.player.y = Phaser.Math.Clamp(this.player.y, player.minX, GAME_CONFIG.canvas.height - player.minX);
    if (this.obstacles.some((item) => Phaser.Geom.Intersects.RectangleToRectangle(this.player.getBounds(), item.getBounds()))) this.finish(false);
    if (Phaser.Geom.Intersects.RectangleToRectangle(this.player.getBounds(), this.exit.getBounds())) this.finish(true);
  }
}

export function startMiniGame(stage, onFinish, modifiers) {
  if (game) game.destroy(true);
  const sceneTypes = { survival: SurvivalScene, collection: CollectionScene, maze: MazeScene };
  const SceneType = sceneTypes[stage.type];
  game = new Phaser.Game({
    type: Phaser.AUTO,
    width: GAME_CONFIG.canvas.width,
    height: GAME_CONFIG.canvas.height,
    parent: 'phaser-game',
    backgroundColor: stage.skyColor,
    scene: new SceneType(stage, onFinish, modifiers)
  });
}

export function stopMiniGame() {
  activeScene = undefined;
  if (game) { game.destroy(true); game = undefined; }
}

export function setTouchDirection(direction, isPressed) {
  if (!activeScene) return;
  if (isPressed) activeScene.touchDirections.add(direction);
  else activeScene.touchDirections.delete(direction);
}
