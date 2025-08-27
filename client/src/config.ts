// src/config.ts
export const config = {
  goalRadius: Number(import.meta.env.VITE_GOAL_RADIUS_METERS) || 500,
  goalThreshold: Number(import.meta.env.VITE_GOAL_THRESHOLD_METERS) || 30,
  tileUrl: import.meta.env.VITE_TILE_URL || "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  logLevel: import.meta.env.VITE_LOG_LEVEL || "info",
};
