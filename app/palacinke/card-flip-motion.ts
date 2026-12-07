const clamp = (value: number) => Math.max(0, Math.min(1, value));

// Hold each face briefly; make one half-turn and retrace it when scrolling back.
export function cardFlipMotion(rawProgress: number) {
  const progress = clamp(Number.isFinite(rawProgress) ? rawProgress : 0);
  const phase = clamp((progress - .18) / .64);
  const turn = phase * phase * (3 - 2 * phase);
  return { angle: 180 * turn, tilt: 3 - 6 * turn, coffee: turn >= .5 };
}
