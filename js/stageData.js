export const stageData = [
  {
    id: 1,
    label: 'STAGE 01',
    title: '떨어지는 밤',
    type: 'survival',
    description: '20초 동안 쏟아지는 어둠을 피해 별빛을 지켜요.',
    guide: '← → 키로 이동',
    timeLimit: 20,
    reward: 30,
    skyColor: '#87CEEB',
    startingLives: 3,
    obstacle: { spawnDelay: 700, minSize: 18, maxSize: 34, minSpeed: 145, maxSpeed: 210 }
  },
  {
    id: 2,
    label: 'STAGE 02',
    title: '흩어진 별빛',
    type: 'collection',
    description: '30초 안에 흩어진 별빛 10개를 클릭해 모아요.',
    guide: '별빛을 찾아 클릭',
    timeLimit: 30,
    reward: 40,
    skyColor: '#F49A78',
    collectibleCount: 10,
    collectiblePositions: [[48, 120], [146, 160], [268, 108], [86, 245], [210, 270], [320, 230], [54, 390], [164, 440], [276, 385], [326, 500]]
  },
  {
    id: 3,
    label: 'STAGE 03',
    title: '밤의 미로',
    type: 'maze',
    description: '30초 안에 장애물을 피해 출구에 도착해요.',
    guide: '방향키로 미로 이동',
    timeLimit: 30,
    reward: 50,
    skyColor: '#27345D',
    maze: {
      start: { x: 40, y: 550 },
      exit: { x: 310, y: 50, width: 40, height: 40 },
      obstacles: [
        { x: 80, y: 450, width: 220, height: 20 },
        { x: 50, y: 330, width: 220, height: 20 },
        { x: 100, y: 210, width: 220, height: 20 },
        { x: 40, y: 100, width: 200, height: 20 }
      ]
    }
  }
];

export function getStage(stageId) {
  return stageData.find((stage) => stage.id === stageId);
}
