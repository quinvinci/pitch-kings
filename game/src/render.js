// Render the pitch, players, ball, goals and HUD onto the canvas.
import { W, H, FIELD, GOAL, GOAL_DEPTH, BALL_R, PLAYER_R, TEAMS } from './config.js';

export function setup(ctx) {}

function line(ctx, x1,y1,x2,y2,color='#eaffea',w=2) {
  ctx.strokeStyle=color; ctx.lineWidth=w; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
}

export function drawPitch(ctx) {
  const {x,y,w,h}=FIELD;
  // grass base
  ctx.fillStyle='#2f8f43'; ctx.fillRect(x,y,w,h);
  // mowing stripes
  ctx.fillStyle='rgba(0,0,0,0.07)';
  for (let i=0;i<8;i++) if(i%2) ctx.fillRect(x+i*w/8,y,w/8,h);
  // outline
  line(ctx,x,y,x+w,y,'#eaffea',3); line(ctx,x+w,y,x+w,y+h); line(ctx,x+w,y+h,x,y+h); line(ctx,x,y+h,x,y);
  // halfway line & center circle
  line(ctx,W/2,y,W/2,y+h);
  ctx.strokeStyle='#eaffea'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(W/2,H/2,45,0,7); ctx.stroke();
  ctx.beginPath(); ctx.arc(W/2,H/2,4,0,7); ctx.fillStyle='#eaffea'; ctx.fill();
  // penalty boxes
  const gy0=H/2-GOAL/2, gy1=H/2+GOAL/2;
  line(ctx,x,gy0,x+90,gy0); line(ctx,x+90,gy0,x+90,gy1); line(ctx,x+90,gy1,x,gy1);
  line(ctx,x+w,gy0,x+w-90,gy0); line(ctx,x+w-90,gy0,x+w-90,gy1); line(ctx,x+w-90,gy1,x+w,gy1);
  // goals (nets)
  ctx.fillStyle='rgba(255,255,255,0.85)';
  ctx.fillRect(x-GOAL_DEPTH,gy0,GOAL_DEPTH-2,GOAL);
  ctx.fillRect(x+w-GOAL_DEPTH+2,gy0,GOAL_DEPTH-2,GOAL);
  ctx.fillStyle='#222'; ctx.fillRect(x-4,gy0-4,8,GOAL+8);
  ctx.fillRect(x+w-4,gy0-4,8,GOAL+8);
}

export function drawWorld(ctx, world) {
  // players
  for (const p of world.players) {
    const t = TEAMS[p.c];
    ctx.beginPath(); ctx.arc(p.x,p.y,PLAYER_R,0,7);
    ctx.fillStyle=t.color; ctx.fill();
    ctx.strokeStyle='#000'; ctx.lineWidth=2; ctx.stroke();
    // jersey number
    ctx.fillStyle='#fff'; ctx.font='bold 12px sans-serif';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(p.n||'·', p.x, p.y);
  }
  // ball
  ctx.beginPath(); ctx.arc(world.ball.x,world.ball.y,BALL_R,0,7);
  ctx.fillStyle='#fff'; ctx.fill(); ctx.strokeStyle='#555'; ctx.lineWidth=1.5; ctx.stroke();
}

export function drawScrim(ctx, world) {
  if (world.state==='goal') {
    ctx.fillStyle='rgba(0,0,0,0.35)'; ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#fff'; ctx.font='bold 40px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(`GOAL! ${TEAMS[world.goalSide].name}`, W/2, H/2-20);
  } else if (world.state==='over') {
    ctx.fillStyle='rgba(0,0,0,0.5)'; ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#fff'; ctx.font='bold 42px sans-serif'; ctx.textAlign='center';
    const rs=world.scores.red, bs=world.scores.blue;
    ctx.fillText(rs===bs?'DRAW':(rs>bs?'RED WINS':'BLUE WINS'), W/2, H/2-30);
    ctx.font='22px sans-serif'; ctx.fillText(`${rs} – ${bs}`, W/2, H/2+20);
  }
}
