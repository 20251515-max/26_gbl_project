export const state = { coins: 0, level: 1, decoration: 'none', owned: ['none'] };

export const growths = [
  { cost: 40, benefit: '성장 효과: 스테이지 1 최대 생명력 +1' },
  { cost: 80, benefit: '성장 효과: 스테이지 2·3 제한 시간 +5초' },
  { cost: 0, benefit: '최대 성장! 별자리를 향해 반짝이고 있어요.' }
];

export const decorations = [
  { id: 'none', icon: '○', name: '기본', cost: 0 },
  { id: 'crown', icon: '♛', name: '왕관', cost: 25 },
  { id: 'comet', icon: '✦', name: '별꼬리', cost: 35 }
];

export function spend(cost) { if (state.coins < cost) return false; state.coins -= cost; return true; }
export function earn(coins) { state.coins += coins; }

export function getStageModifiers(stage) {
  return {
    extraLives: stage.type === 'survival' && state.level >= 2 ? 1 : 0,
    extraTime: ['collection', 'maze'].includes(stage.type) && state.level >= 3 ? 5 : 0
  };
}
