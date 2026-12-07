// Game world: players, ball, physics, shooting, scoring, AI steering.
import { W, H, FIELD, GOAL, GOAL_DEPTH, BALL_R, PLAYER_R, SHOT_POWER, ACCEL, FRICTION, BALL_FRICTION } from './config.js';

let goalX = { red: FIELD.x + GOAL_DEPTH, blue: FIELD.x + FIELD.w - GOAL_DEPTH };
let goalY0 = H/2 - GOAL/2, goalY1 = H/2 + GOAL/2;

export function makeWorld() {
  const players = [
    // red outfield
    {x:150,y:140,c:'red',gx:90,gy:90},
    {x:220,y:180,c:'red',gx:200,gy:140},
    {x:220,y:340,c:'red',gx:200,gy:380},
    {x:150,y:380,c:'red',gx:90,gy:430},
    {x:300,y:220,c:'red',gx:270,gy:260},
    {x:300,y:300,c:'red',gx:270,gy:260},
    {x:610,y:140,c:'blue',gx:670,gy:90},
    {x:540,y:180,c:'blue',gx:600,gy:140},
    {x:540,y:340,c:'blue',gx:600,gy:380},
    {x:610,y:380,c:'blue',gx:670,gy:430},
    {x:460,y:220,c:'blue',gx:470,gy:260},
    {x:460,y:300,c:'blue',gx:470,gy:260},
  ];
  return {
    players,
    ball: { x: W/2, y: H/2, vx: 0, vy: 0 },
    scores: { red: 0, blue: 0 },
    timer: 90,
    state: 'menus', // menus | play | goal | over
    kickoffTo: 'red',
    owns: null, // 'red'|'blue' holder for AI assist
  };
}

function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

export function step(world, input, keys, dt) {
  if (world.state !== 'play') return;
  // move players by keys or AI
  const redIn = ['w','a','s','d']; // wasd indices 0..3
  const blueIn = ['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'];
  for (const p of world.players) {
    let dx=0, dy=0;
    if (p.c === 'red') {
      if (keys['w']) dy=-1; if (keys['s']) dy=1;
      if (keys['a']) dx=-1; if (keys['d']) dx=1;
    } else if (input.mode === 'ai') {
      const t = aiSteer(p, world.ball); dx=t.x; dy=t.y;
    } else {
      if (keys['ArrowUp']) dy=-1; if (keys['ArrowDown']) dy=1;
      if (keys['ArrowLeft']) dx=-1; if (keys['ArrowRight']) dx=1;
    }
    const m = Math.hypot(dx,dy);
    if (m > 0) { dx/=m; dy/=m; }
    p.x += dx*ACCEL*60*dt/60*8;
    p.y += dy*ACCEL*60*dt/60*8;
    p.x = clamp(p.x, FIELD.x+PLAYER_R+2, FIELD.x+FIELD.w-PLAYER_R-2);
    p.y = clamp(p.y, FIELD.y+PLAYER_R, FIELD.y+FIELD.h-PLAYER_R);
  }
  // ball physics
  world.ball.vx *= BALL_FRICTION; world.ball.vy *= BALL_FRICTION;
  world.ball.x += world.ball.vx; world.ball.y += world.ball.vy;
  // ball bounds (goals allow crossing at ends)
  if (world.ball.y < FIELD.y+BALL_R) { world.ball.y=FIELD.y+BALL_R; world.ball.vy*=-0.6; }
  if (world.ball.y > FIELD.y+FIELD.h-BALL_R) { world.ball.y=FIELD.y+FIELD.h-BALL_R; world.ball.vy*=-0.6; }
  if (world.ball.x < FIELD.x+BALL_R) {
    if (world.ball.y > goalY0 && world.ball.y < goalY1) {
      // into red goal net → blue scores
      if (world.ball.x < FIELD.x+GOAL_DEPTH) { goal(world,'blue'); return; }
    } else { world.ball.x=FIELD.x+BALL_R; world.ball.vx*=-0.6; }
  }
  if (world.ball.x > FIELD.x+FIELD.w-BALL_R) {
    if (world.ball.y > goalY0 && world.ball.y < goalY1) {
      if (world.ball.x > FIELD.x+FIELD.w-GOAL_DEPTH) { goal(world,'red'); return; }
    } else { world.ball.x=FIELD.x+FIELD.w-BALL_R; }
  }
  // player-ball collision & kicks
  for (const p of world.players) {
    const b=world.ball;
    const dx=b.x-p.x, dy=b.y-p.y;
    const d=Math.hypot(dx,dy);
    const min=BALL_R+PLAYER_R+1;
    if (d<min && d>0){
      // push ball outward and give it a kick in the player's move direction
      const nx=dx/d, ny=dy/d;
      b.x=p.x+nx*min; b.y=p.y+ny*min;
      const pm=Math.hypot(p.vx||0,p.vy||0);
      b.vx = nx*SHOT_POWER*1.2 + p.pvx*0.6;
      b.vy = ny*SHOT_POWER*1.2 + p.pvy*0.6;
    }
    p.pvx = p.x - (p.px??p.x); p.pvy = p.y - (p.py??p.y); p.px=p.x; p.py=p.y;
  }
  // timer
  world.timer -= dt;
  if (world.timer <= 0) { world.timer=0; world.state='over'; }
}

function goal(world, side) {
  world.scores[side]++;
  world.state='goal';
  world.goalSide=side;
  // recenter ball
  world.ball.x=W/2; world.ball.y=H/2; world.ball.vx=0; world.ball.vy=0;
}

export function aiSteer(p, ball) {
  // simple: chase ball, but defenders stay in own half-ish
  let dx=ball.x-p.x, dy=ball.y-p.y;
  const away = p.c==='red' ? -1 : 1; // push toward opponent's side
  if (Math.hypot(dx,dy)<120 && (p.c==='red'?ball.x>W/2-30:ball.x<W/2+30)) {
    // attacker pushes up field; blend
  }
  // head toward a point slightly ahead of ball toward opponent goal
  const targetX = p.c==='red' ? Math.min(ball.x-40, W/2+40) : Math.max(ball.x+40, W/2-40);
  dx=targetX-p.x; dy=ball.y-p.y;
  const m=Math.hypot(dx,dy)||1;
  return {x:dx/m, y:dy/m};
}
