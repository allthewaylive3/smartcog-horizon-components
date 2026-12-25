// gallery/pictures.ts
// Drawn pictures in place of real ones: a soft shape in a color of its own for each name.
export function drawPicture(name: string): string {
  const seed = [...name].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 360, 7);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl(${seed} 46% 88%)"/><stop offset="1" stop-color="hsl(${seed + 40} 42% 74%)"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="hsl(${seed + 20} 40% 62%)"/><stop offset="1" stop-color="hsl(${seed + 30} 46% 40%)"/></linearGradient></defs><rect width="400" height="400" fill="url(#a)"/><circle cx="${150 + (seed % 100)}" cy="190" r="92" fill="url(#b)"/><ellipse cx="200" cy="330" rx="130" ry="16" fill="hsl(${seed} 20% 40% / .22)"/></svg>`;
}
