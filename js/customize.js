import { decorations, state, spend } from './game-state.js';

export function buyOrSelect(id) {
  const item = decorations.find((decoration) => decoration.id === id);
  if (state.owned.includes(id)) { state.decoration = id; return { ok: true, text: `${item.name} 장식을 적용했어요.` }; }
  if (!spend(item.cost)) return { ok: false, text: '코인이 부족해요.' };
  state.owned.push(id); state.decoration = id;
  return { ok: true, text: `${item.name} 장식을 구매하고 적용했어요.` };
}
