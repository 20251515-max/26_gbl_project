export const state = { coins: 120, level: 1, decoration: 'none', owned: ['none'] };

export const growths = [
  { cost: 40, benefit: '다음 성장 시, 스테이지 시작 코인 +1' },
  { cost: 80, benefit: '성장 효과: 미니게임 제한 시간 +3초' },
  { cost: 0, benefit: '최대 성장! 별자리를 향해 반짝이고 있어요.' }
];

export const decorations = [
  { id: 'none', icon: '○', name: '기본', cost: 0 },
  { id: 'crown', icon: '♛', name: '왕관', cost: 25 },
  { id: 'comet', icon: '✦', name: '별꼬리', cost: 35 }
];

export function spend(cost) { if (state.coins < cost) return false; state.coins -= cost; return true; }
export function earn(coins) { state.coins += coins; }
