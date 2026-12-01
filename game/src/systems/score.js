// Score: the running total and the final receipt. The receipt lists
// where every point came from so the game-over screen can show it.
export function addScore(state, points, label) {
  state.score += points;
  return state.score;
}

export function scoreReceipt(state) {
  return {
    score: state.score,
    kills: state.kills,
    waves: state.wave,
    coins: state.coinsCollected || 0,
    stars: state.stars.reduce((a, b) => a + b, 0),
    maxCombo: state.maxCombo || 1,
    accuracy: state.shotsFired > 0 ? Math.round((state.shotsHit / state.shotsFired) * 100) : 0,
  };
}
