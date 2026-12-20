import jsQR from 'jsqr';

const RUN = /M(\d+)[,\s]\s*(\d+)\s*h(\d+)v1H\d+z/g;
const QUIET_ZONE = 4;
const SCALE = 4;

export function decodeQrSvg(svg: SVGElement) {
  const viewBox = svg.getAttribute('viewBox');
  const paths = svg.querySelectorAll('path');
  if (!viewBox || paths.length < 2) return undefined;

  const size = Number(viewBox.split(/\s+/)[2]);
  const matrix = Array.from({ length: size }, () => Array<boolean>(size).fill(false));

  const fgPath = paths[paths.length - 1].getAttribute('d') ?? '';
  for (const [, xStr, yStr, wStr] of fgPath.matchAll(RUN)) {
    const x = Number(xStr);
    const y = Number(yStr);
    for (let i = 0; i < Number(wStr); i += 1) {
      if (x + i < size && y < size) matrix[y][x + i] = true;
    }
  }

  const dimension = (size + QUIET_ZONE * 2) * SCALE;
  const pixels = new Uint8ClampedArray(dimension * dimension * 4).fill(255);

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (!matrix[y][x]) continue;
      for (let dy = 0; dy < SCALE; dy += 1) {
        for (let dx = 0; dx < SCALE; dx += 1) {
          const px = (x + QUIET_ZONE) * SCALE + dx;
          const py = (y + QUIET_ZONE) * SCALE + dy;
          const offset = (py * dimension + px) * 4;
          pixels[offset] = 0;
          pixels[offset + 1] = 0;
          pixels[offset + 2] = 0;
          pixels[offset + 3] = 255;
        }
      }
    }
  }

  return jsQR(pixels, dimension, dimension)?.data;
}
