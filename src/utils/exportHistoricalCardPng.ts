/**
 * Exports a crisp 1200x630 editorial museum summary card as a downloadable PNG
 * for Campaigns, Commanders, or On-This-Day historical events.
 */
export interface HistoricalCardSpec {
  filename: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  stats?: { label: string; value: string }[];
  summary: string;
  footer?: string;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.replace(/\s+/g, ' ').trim().split(' ');
  const lines: string[] = [];
  let current = '';

  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
      if (lines.length >= maxLines) break;
    } else {
      current = test;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines && words.length > 0) {
    const last = lines[maxLines - 1];
    if (!text.trim().endsWith(last)) {
      lines[maxLines - 1] = last.replace(/[.,;:\s]+$/, '') + '…';
    }
  }
  return lines;
}

export function exportHistoricalCardPng(spec: HistoricalCardSpec): void {
  const W = 1200;
  const H = 630;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background — warm archival obsidian
  ctx.fillStyle = '#0e0e0d';
  ctx.fillRect(0, 0, W, H);

  // Subtle editorial outer frame
  ctx.strokeStyle = '#2d2a24';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  // Top antique brass accent rule
  ctx.fillStyle = '#c89d4e';
  ctx.fillRect(60, 56, 72, 4);

  // Eyebrow
  ctx.fillStyle = '#d4a853';
  ctx.font = '600 18px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillText(spec.eyebrow.toUpperCase(), 60, 96);

  // Main Title (Serif)
  ctx.fillStyle = '#f5f5f4';
  ctx.font = '700 42px "Noto Serif", Georgia, serif';
  const titleLines = wrapCanvasText(ctx, spec.title, W - 120, 2);
  let y = 152;
  for (const line of titleLines) {
    ctx.fillText(line, 60, y);
    y += 52;
  }

  // Subtitle
  if (spec.subtitle) {
    ctx.fillStyle = '#a8a29e';
    ctx.font = '500 21px "Be Vietnam Pro", "Segoe UI", sans-serif';
    const subLines = wrapCanvasText(ctx, spec.subtitle, W - 120, 1);
    ctx.fillText(subLines[0] || '', 60, y + 4);
    y += 38;
  }

  // Optional Stats Row
  const stats = (spec.stats || []).slice(0, 3);
  if (stats.length > 0) {
    y += 14;
    const boxW = Math.floor((W - 120 - (stats.length - 1) * 18) / stats.length);
    const boxH = 82;
    stats.forEach((st, idx) => {
      const bx = 60 + idx * (boxW + 18);
      ctx.fillStyle = '#161513';
      ctx.fillRect(bx, y, boxW, boxH);
      ctx.strokeStyle = '#2c2924';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, y, boxW, boxH);

      ctx.fillStyle = '#a8a29e';
      ctx.font = '600 14px "Be Vietnam Pro", "Segoe UI", sans-serif';
      ctx.fillText(st.label.toUpperCase(), bx + 18, y + 28);

      ctx.fillStyle = '#f3dfb6';
      ctx.font = '700 22px "Be Vietnam Pro", "Segoe UI", sans-serif';
      const valLines = wrapCanvasText(ctx, st.value, boxW - 36, 1);
      ctx.fillText(valLines[0] || '', bx + 18, y + 60);
    });
    y += boxH + 28;
  } else {
    y += 20;
  }

  // Summary prose
  ctx.fillStyle = '#d6d3d1';
  ctx.font = '400 21px "Be Vietnam Pro", "Segoe UI", sans-serif';
  const maxSummaryLines = stats.length > 0 ? 4 : 6;
  const sumLines = wrapCanvasText(ctx, spec.summary, W - 120, maxSummaryLines);
  for (const line of sumLines) {
    ctx.fillText(line, 60, y);
    y += 32;
  }

  // Footer rule & brand
  ctx.strokeStyle = '#292723';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(60, H - 72);
  ctx.lineTo(W - 60, H - 72);
  ctx.stroke();

  ctx.fillStyle = '#c89d4e';
  ctx.font = '700 16px "Noto Serif", Georgia, serif';
  ctx.fillText('Đại Biên Niên Sử Thế Giới', 60, H - 44);

  ctx.fillStyle = '#78716c';
  ctx.font = '500 15px "Be Vietnam Pro", "Segoe UI", sans-serif';
  const rightText = spec.footer || '3.300.000 TCN – 12/2026 • Tư liệu Lịch sử';
  const tw = ctx.measureText(rightText).width;
  ctx.fillText(rightText, W - 60 - tw, H - 44);

  // Trigger download
  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = spec.filename.endsWith('.png') ? spec.filename : `${spec.filename}.png`;
  a.click();
}
