export const PORT = 3847;
export const MAX_PLAYERS = 8;
export const TICK_RATE = 60;
/** @deprecated rates live in server/index.ts (pose vs trail cadence) */
export const BROADCAST_EVERY = 2;

export const ARENA_WIDTH = 900;
export const ARENA_HEIGHT = 700;
export const WALL_MARGIN = 2;

/** Baseline = "fast" (previous fixed feel) */
export const PLAYER_SPEED = 2.35;
export const TURN_RATE = 0.055;
export const TRAIL_WIDTH = 3.2;
export const HEAD_RADIUS = 3.4;

export const SPEED_PRESETS = [
  { id: "slow", label: "Slow", blurb: "Chill curves", speed: 1.45, turn: 0.034 },
  { id: "normal", label: "Normal", blurb: "Classic pace", speed: 1.85, turn: 0.043 },
  { id: "fast", label: "Fast", blurb: "Previous default", speed: PLAYER_SPEED, turn: TURN_RATE },
  { id: "super", label: "Super fast", blurb: "Chaos mode", speed: 3.25, turn: 0.076 },
] as const;

export type SpeedId = (typeof SPEED_PRESETS)[number]["id"];
export const DEFAULT_SPEED_ID: SpeedId = "normal";

export function speedPreset(id: SpeedId | string | undefined) {
  return SPEED_PRESETS.find((p) => p.id === id) ?? SPEED_PRESETS.find((p) => p.id === DEFAULT_SPEED_ID)!;
}

/** After this many points of trail, open a gap */
export const GAP_EVERY_MIN = 95;
export const GAP_EVERY_MAX = 170;
/** Gap length in world units */
export const GAP_LENGTH_MIN = 10;
export const GAP_LENGTH_MAX = 16;

export const ROUND_COUNTDOWN = 3;
export const ROUND_END_PAUSE = 2.2;

/** Classic win target grows with player count */
export function winScoreForPlayers(n: number): number {
  return Math.max(5, n * 5 - 5);
}

export const COLORS = [
  { id: "red", hex: "#ff2a2a", name: "Red" },
  { id: "yellow", hex: "#ffe14a", name: "Yellow" },
  { id: "orange", hex: "#ff8c1a", name: "Orange" },
  { id: "green", hex: "#2dff4a", name: "Green" },
  { id: "blue", hex: "#3aa0ff", name: "Blue" },
  { id: "purple", hex: "#c44dff", name: "Purple" },
  { id: "cyan", hex: "#2dfff0", name: "Cyan" },
  { id: "white", hex: "#f4f4f4", name: "White" },
] as const;

export type ColorId = (typeof COLORS)[number]["id"];
