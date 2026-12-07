// Field & game configuration for Pitch Kings.
export const W = 760;
export const H = 520;
export const FIELD = { x: 20, y: 20, w: 720, h: 480 }; // inner pitch
export const GOAL = 90; // goal mouth height
export const GOAL_DEPTH = 16;
export const BALL_R = 7;
export const PLAYER_R = 11;
export const TIMER_START = 90; // match seconds
export const SHOT_POWER = 7.5;
export const ACCEL = 0.45;
export const FRICTION = 0.86;
export const BALL_FRICTION = 0.985;
export const TEAMS = {
  red: { name: 'RED', color: '#e33a3a', light: '#ff6b6b' },
  blue: { name: 'BLUE', color: '#3a6fe3', light: '#6f9bff' },
};
export const START_POS = [
  // red lineup (left half)
  [150, H/2-150], [220, H/2-80], [220, H/2+80], [150, H/2+150],
  [300, H/2-40], [300, H/2+40],
  // blue lineup (right half)
  [610, H/2-150], [540, H/2-80], [540, H/2+80], [610, H/2+150],
  [460, H/2-40], [460, H/2+40],
];
