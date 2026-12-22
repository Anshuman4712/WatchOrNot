/**
 * Helpers for TMDB image URLs (https://image.tmdb.org/t/p/<size>/<file>).
 * The API returns one size; these build responsive `srcSet`s from it so the
 * browser can pick a sharp version for the screen's size and pixel density.
 */

const SIZE_SEGMENT = /\/t\/p\/[^/]+\//

/** Same image at another TMDB size (e.g. "w780" or "original"). */
export function tmdbImage(url: string, size: string): string {
  return url.replace(SIZE_SEGMENT, `/t/p/${size}/`)
}

function srcSet(url: string, sizes: [size: string, width: number][]): string {
  return sizes.map(([size, width]) => `${tmdbImage(url, size)} ${width}w`).join(', ')
}

/**
 * Poster widths (2:3 images). Starts at w500 so even small cards get at least
 * ~2.5x their display width and stay sharp on scaled and high-DPI screens.
 */
export function posterSrcSet(url: string): string {
  return srcSet(url, [
    ['w500', 500],
    ['w780', 780],
    ['original', 1000],
  ])
}

/** Backdrop widths TMDB offers (16:9 images). "original" is usually 1920 px or wider. */
export function backdropSrcSet(url: string): string {
  return srcSet(url, [
    ['w780', 780],
    ['w1280', 1280],
    ['original', 1920],
  ])
}
