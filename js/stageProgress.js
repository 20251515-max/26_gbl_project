const progress = { unlockedStageIds: [1] };

export function isStageUnlocked(stageId) {
  return progress.unlockedStageIds.includes(stageId);
}

export function unlockStage(stageId) {
  if (!isStageUnlocked(stageId)) progress.unlockedStageIds.push(stageId);
}
