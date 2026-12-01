// Keyboard + mouse state. Movement keys (WASD / arrows), shooting
// (mouse hold or Space), and the one-press actions the state machine
// consumes each frame (Enter, P, R, M, L, 1-5, click).
export function createInput(canvas) {
  const keys = new Set();
  const pressed = new Set();
  const mouse = { x: 640, y: 360, down: false, clicked: false };
  const moveKeys = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];

  function key(e) { return e.code; }
  window.addEventListener('keydown', (e) => {
    if (moveKeys.includes(e.code) || e.code === 'Space') e.preventDefault();
    if (!e.repeat) pressed.add(key(e));
    keys.add(key(e));
  });
  window.addEventListener('keyup', (e) => keys.delete(key(e)));
  window.addEventListener('blur', () => keys.clear());

  function updateMouse(e) {
    const r = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - r.left) / r.width) * canvas.width;
    mouse.y = ((e.clientY - r.top) / r.height) * canvas.height;
  }
  canvas.addEventListener('mousemove', updateMouse);
  canvas.addEventListener('mousedown', (e) => { updateMouse(e); mouse.down = true; mouse.clicked = true; });
  window.addEventListener('mouseup', () => { mouse.down = false; });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  return {
    keys, pressed, mouse,
    // Unit movement vector from held keys (0,0 when none).
    moveVector() {
      let x = 0, y = 0;
      if (keys.has('KeyA') || keys.has('ArrowLeft')) x -= 1;
      if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1;
      if (keys.has('KeyW') || keys.has('ArrowUp')) y -= 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) y += 1;
      if (x !== 0 && y !== 0) { x *= Math.SQRT1_2; y *= Math.SQRT1_2; }
      return { x, y };
    },
    shooting() { return mouse.down || keys.has('Space'); },
    // Consume a one-press key; true once per physical press.
    consume(code) { if (pressed.has(code)) { pressed.delete(code); return true; } return false; },
    consumeClick() { if (mouse.clicked) { mouse.clicked = false; return true; } return false; },
    endFrame() { pressed.clear(); mouse.clicked = false; },
  };
}
