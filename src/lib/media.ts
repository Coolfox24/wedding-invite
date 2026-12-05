export const PAUSE_BACKGROUND_MUSIC_EVENT = 'wedding:pause-background-music';

export function pauseBackgroundMusic() {
  window.dispatchEvent(new Event(PAUSE_BACKGROUND_MUSIC_EVENT));
}
