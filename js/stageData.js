export const stageData = [
  {
    id: 1,
    label: 'STAGE 01',
    title: '떨어지는 밤',
    type: 'survival',
    description: '예고 표시를 보고 안전한 쪽으로 움직이며 20초를 버텨요.',
    guide: '예고를 보고 ← → 키로 이동',
    timeLimit: 20,
    reward: 30,
    skyColor: '#87CEEB',
    startingLives: 3,
    obstacle: { minSize: 16, maxSize: 28, minSpeed: 120, maxSpeed: 165 },
    tutorialPhases: [
      { until: 6, spawnDelay: 1300, warningDuration: 800, lanes: [90, 270] },
      { until: 14, spawnDelay: 1000, warningDuration: 600, lanes: [70, 180, 290] },
      { until: 20, spawnDelay: 900, warningDuration: 450, lanes: [70, 180, 290] }
    ]
  },
  {
    id: 2,
    label: 'STAGE 02',
    title: '흩어진 별빛',
    type: 'collection',
    description: '가짜 별빛과 어둠 구역을 피해 별빛 10개를 모아요.',
    guide: '밝은 별빛만 골라 클릭',
    timeLimit: 30,
    reward: 40,
    skyColor: '#F49A78',
    collectibleCount: 10,
    collectibles: [
      { x: 48, y: 130 }, { x: 142, y: 165 }, { x: 78, y: 260 }, { x: 160, y: 310 },
      { x: 274, y: 122 }, { x: 315, y: 240 }, { x: 232, y: 315 }, { x: 66, y: 420 },
      { x: 176, y: 480 }, { x: 292, y: 445 }
    ],
    decoys: [
      { x: 286, y: 185, penaltySeconds: 3 }, { x: 108, y: 382, penaltySeconds: 3 }, { x: 322, y: 510, penaltySeconds: 3 }
    ],
    hazards: [
      { area: { x: 278, y: 230, width: 145, height: 245 }, startAt: 4, activeFor: 4, repeatEvery: 9, penaltySeconds: 3 },
      { area: { x: 100, y: 420, width: 150, height: 150 }, startAt: 2, activeFor: 3, repeatEvery: 8, penaltySeconds: 3 }
    ]
  },
  {
    id: 3,
    label: 'STAGE 03',
    title: '밤의 미로',
    type: 'maze',
    description: '열리고 닫히는 길과 움직이는 어둠을 살피며 출구로 가요.',
    guide: '가까운 길보다 안전한 길을 판단',
    timeLimit: 30,
    reward: 50,
    skyColor: '#27345D',
    maze: {
      start: { x: 40, y: 550 },
      exit: { x: 310, y: 50, width: 40, height: 40 },
      obstacles: [
        { x: 120, y: 450, width: 80, height: 20 }, { x: 300, y: 450, width: 120, height: 20 },
        { x: 220, y: 330, width: 250, height: 20 }, { x: 115, y: 210, width: 230, height: 20 },
        { x: 245, y: 100, width: 190, height: 20 }, { x: 300, y: 170, width: 20, height: 120 }
      ],
      gates: [
        { x: 200, y: 450, width: 80, height: 20, openFor: 2, closedFor: 4, startsOpen: true }
      ],
      sweepers: [
        { path: [{ x: 80, y: 390 }, { x: 285, y: 390 }], width: 38, height: 18, speed: 105 }
      ],
      deadEndSigns: [{ x: 300, y: 155, text: '막다른 길' }]
    }
  }
];

export function getStage(stageId) {
  return stageData.find((stage) => stage.id === stageId);
}
