/**
 * Plays a sound file from the given path.
 * Creates a new Audio instance each time so overlapping sounds are supported
 * (spam-clicking plays all sounds simultaneously — which is funnier).
 */
export function playSound(src: string): void {
  const audio = new Audio(src);
  audio.volume = 1.0;
  audio.play().catch((err) => {
    console.warn("Audio play failed:", err);
  });
}
