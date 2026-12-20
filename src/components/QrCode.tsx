import qrcode from 'qrcode-generator';
import { useMemo } from 'react';

const MARGIN = 4;

interface QrCodeProps {
  value: string;
  size: number;
  color: string;
  bgColor: string;
}

export function QrCode({ value, size, color, bgColor }: QrCodeProps) {
  const { numCells, fgPath } = useMemo(() => {
    const qr = qrcode(0, 'M');
    qr.addData(value);
    qr.make();
    const count = qr.getModuleCount();

    // 与 antd QRCodeSVG 相同的行连续块编码，保证测试的 SVG 解码器兼容
    const ops: string[] = [];
    for (let y = 0; y < count; y += 1) {
      let start: number | null = null;
      for (let x = 0; x <= count; x += 1) {
        const dark = x < count && qr.isDark(y, x);
        if (dark && start === null) start = x;
        if (!dark && start !== null) {
          ops.push(`M${start + MARGIN} ${y + MARGIN}h${x - start}v1H${start + MARGIN}z`);
          start = null;
        }
      }
    }
    return { numCells: count + MARGIN * 2, fgPath: ops.join('') };
  }, [value]);

  return (
    <svg height={size} width={size} viewBox={`0 0 ${numCells} ${numCells}`} role="img">
      <path fill={bgColor} d={`M0,0 h${numCells}v${numCells}H0z`} shapeRendering="crispEdges" />
      <path fill={color} d={fgPath} shapeRendering="crispEdges" />
    </svg>
  );
}
