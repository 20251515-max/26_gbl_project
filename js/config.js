export const GAME_CONFIG = {
  canvas: { width: 360, height: 600 },
  timing: { second: 1000, resultDelay: 300 },
  hud: { x: 16, y: 14, rowGap: 26, fontSize: '18px' },
  player: {
    startX: 180,
    startY: 500,
    movementSpeed: 260,
    minX: 25,
    maxX: 335,
    starPoints: [0, -25, 7, -8, 25, -8, 11, 5, 16, 23, 0, 13, -16, 23, -11, 5, -25, -8, -7, -8],
    face: { leftOffsetX: -8, rightOffsetX: 8, offsetY: -2, radius: 3 }
  },
  obstacle: { despawnY: 670 },
  collectible: { points: 5, innerRadius: 7, outerRadius: 15 },
  colors: { player: 0xffd65a, ink: 0x17213e, text: '#f6f2e8', background: '#27345d' }
};
