// The in-app splash: the basmala fades in, holds, then the whole layer fades
// out over the app. Everything runs on the phone; nothing waits on the network.
export type SplashTiming = { fadeIn: number; hold: number; fadeOut: number; fromScale: number };

export function splashTiming(reduceMotion: boolean): SplashTiming {
  return reduceMotion
    ? { fadeIn: 200, hold: 500, fadeOut: 200, fromScale: 1 }
    : { fadeIn: 600, hold: 450, fadeOut: 250, fromScale: 0.98 };
}

export const splashTotal = ({ fadeIn, hold, fadeOut }: SplashTiming) => fadeIn + hold + fadeOut;
