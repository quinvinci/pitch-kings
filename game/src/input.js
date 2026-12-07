// Key and click input handling.
export function setupInput(canvas) {
  const keys = {};
  const input = { mode: 'two', pointer: null, kick: false };
  window.addEventListener('keydown', e => { keys[e.key]=true; input.kick=false; });
  window.addEventListener('keyup', e => { keys[e.key]=false; });
  canvas.addEventListener('mousedown', e => {
    const r=canvas.getBoundingClientRect();
    input.pointer={x:e.clientX-r.left, y:e.clientY-r.top}; input.kick=true;
  });
  canvas.addEventListener('mousemove', e => {
    const r=canvas.getBoundingClientRect();
    input.pointer={x:e.clientX-r.left, y:e.clientY-r.top};
  });
  return { keys, input };
}
