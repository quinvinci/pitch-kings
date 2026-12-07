// Pitch Kings main loop and orchestration.
import { W, H, TIMER_START } from './config.js';
import { makeWorld, step } from './world.js';
import { drawPitch, drawWorld, drawScrim } from './render.js';
import { setupInput } from './input.js';

const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const { keys, input } = setupInput(canvas);

let world = makeWorld();
window.getWorld = () => world; // debug hook for screenshots
let last = performance.now();

function reset() {
  world = makeWorld();
  world.state = 'play';
  world.timer = TIMER_START;
  document.getElementById('msg').textContent = 'Kick off!';
}

document.getElementById('kick').addEventListener('click', reset);
document.getElementById('mode').addEventListener('click', (e) => {
  input.mode = input.mode==='ai' ? 'two' : 'ai';
  e.target.textContent = 'Mode: ' + (input.mode==='ai' ? 'Blue = AI' : '2 players');
  reset();
});
document.getElementById('msg').addEventListener('click', () => { if (world.state!=='play') reset(); });

function fmt(t) {
  const s = Math.max(0, Math.ceil(t));
  return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
}

function frame(now) {
  const dt = Math.min(0.05, (now-last)/1000); last=now;
  step(world, input, keys, dt);
  drawPitch(ctx);
  drawWorld(ctx, world);
  drawScrim(ctx, world);
  // HUD
  document.getElementById('p1n').textContent = `RED ${world.scores.red}`;
  document.getElementById('p2n').textContent = `${world.scores.blue} BLUE`;
  document.getElementById('clock').textContent = fmt(world.timer);
  if (world.state==='goal' && world.goalFlash===undefined) {
    world.goalFlash = 2;
  }
  if (world.goalFlash!==undefined) {
    world.goalFlash -= dt;
    if (world.goalFlash<=0) { world.goalFlash=undefined; world.state='play'; }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
