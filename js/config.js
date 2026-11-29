export const GAME_CONFIG = {
  canvas: { width: 360, height: 600 },
  timing: { second: 1000, resultDelay: 300 },
  hud: { x: 16, y: 14, fontSize: '18px' },
  player: {
    startX: 180,
    startY: 500,
    horizontalSpeed: 260,
    pointerMoveLerp: 0.12,
    minX: 25,
    maxX: 335,
    starPoints: [0, -25, 7, -8, 25, -8, 11, 5, 16, 23, 0, 13, -16, 23, -11, 5, -25, -8, -7, -8],
    face: { leftX: 172, rightX: 188, y: 498, radius: 3 }
  },
  obstacle: { despawnY: 670 },
  colors: { player: 0xffd65a, ink: 0x17213e, text: '#f6f2e8', background: '#27345d' }
};
