import { SUMMIT_DETAILS } from './campaign';

export type FlyerThemeId = 'sage' | 'eucalyptus' | 'celadon';
export type FlyerFormatId = 'portrait' | 'square';

export interface PhotoFraming {
  zoom: number;
  offsetX: number; // -1 to 1
  offsetY: number; // -1 to 1
}

export interface FlyerDrawOptions {
  name: string;
  role: string;
  photo: HTMLImageElement | null;
  logo: HTMLImageElement | null;
  theme: FlyerThemeId;
  format: FlyerFormatId;
  framing: PhotoFraming;
}

export interface PortraitCircleBounds {
  cx: number;
  cy: number;
  radius: number;
  width: number;
  height: number;
}

interface ThemePalette {
  id: FlyerThemeId;
  label: string;
  swatch: string;
  bgStops: [string, string, string];
  glowColor: string;
  ringColor: string;
  outerBorder: string;
  accentLine: string;
  organizerText: string;
  headlinePrimary: string;
  headlineGradient: [string, string, string];
  acronymText: string;
  portraitRing: string;
  portraitGlow: string;
  portraitPlaceholderBg: string;
  portraitPlaceholderText: string;
  roleText: string;
  nameText: string;
  summitTitleText: string;
  themeQuoteText: string;
  dividerColor: string;
  dateText: string;
  metaText: string;
  taglineText: string;
  logoBadgeShadow: string;
  logoBadgeBorder: string;
  logoBacking: string;
  leafColor: string;
}

export const FLYER_THEMES: Record<FlyerThemeId, ThemePalette> = {
  sage: {
    id: 'sage',
    label: 'Sage Glow',
    swatch: 'linear-gradient(135deg, #eef6ec 0%, #c8dec7 100%)',
    bgStops: ['#f2f8ef', '#d1e4cf', '#a7c6aa'],
    glowColor: 'rgba(104, 150, 110, 0.28)',
    ringColor: 'rgba(69, 108, 76, 0.22)',
    outerBorder: 'rgba(56, 94, 65, 0.22)',
    accentLine: 'rgba(176, 144, 79, 0.58)',
    organizerText: '#2f543b',
    headlinePrimary: '#1a3d2a',
    headlineGradient: ['#2d5d41', '#4d7a56', '#9a7b3f'],
    acronymText: '#8c6f35',
    portraitRing: '#58825f',
    portraitGlow: 'rgba(73, 114, 79, 0.35)',
    portraitPlaceholderBg: '#e2eee0',
    portraitPlaceholderText: '#2f543b',
    roleText: '#8c6f35',
    nameText: '#163524',
    summitTitleText: '#2c5038',
    themeQuoteText: '#234431',
    dividerColor: 'rgba(156, 127, 67, 0.58)',
    dateText: '#6f5627',
    metaText: '#31543d',
    taglineText: '#224430',
    logoBadgeShadow: 'rgba(32, 66, 47, 0.20)',
    logoBadgeBorder: '#c5a45f',
    logoBacking: '#ffffff',
    leafColor: 'rgba(71, 112, 79, 0.14)',
  },
  eucalyptus: {
    id: 'eucalyptus',
    label: 'Eucalyptus',
    swatch: 'linear-gradient(135deg, #2b5941 0%, #173425 100%)',
    bgStops: ['#244e39', '#1c402e', '#132c1f'],
    glowColor: 'rgba(151, 194, 156, 0.18)',
    ringColor: 'rgba(203, 224, 204, 0.16)',
    outerBorder: 'rgba(216, 190, 130, 0.30)',
    accentLine: 'rgba(216, 190, 130, 0.58)',
    organizerText: '#cfe1ce',
    headlinePrimary: '#f2f7f0',
    headlineGradient: ['#c6dfc5', '#e6eee2', '#d8be82'],
    acronymText: '#d8be82',
    portraitRing: '#b89858',
    portraitGlow: 'rgba(195, 222, 196, 0.26)',
    portraitPlaceholderBg: '#27513c',
    portraitPlaceholderText: '#dbead9',
    roleText: '#d8be82',
    nameText: '#f5faf3',
    summitTitleText: '#c7dcc7',
    themeQuoteText: '#e1ece0',
    dividerColor: 'rgba(216, 190, 130, 0.45)',
    dateText: '#e5cd92',
    metaText: '#bed4be',
    taglineText: '#d8be82',
    logoBadgeShadow: 'rgba(8, 22, 14, 0.45)',
    logoBadgeBorder: '#d8be82',
    logoBacking: '#ffffff',
    leafColor: 'rgba(182, 212, 184, 0.10)',
  },
  celadon: {
    id: 'celadon',
    label: 'Celadon',
    swatch: 'linear-gradient(135deg, #fafcf9 0%, #dfece0 100%)',
    bgStops: ['#fafdf9', '#eef5ec', '#d8e7d6'],
    glowColor: 'rgba(143, 182, 146, 0.22)',
    ringColor: 'rgba(92, 130, 99, 0.18)',
    outerBorder: 'rgba(45, 83, 61, 0.24)',
    accentLine: 'rgba(168, 138, 79, 0.55)',
    organizerText: '#3a5e45',
    headlinePrimary: '#1a3b29',
    headlineGradient: ['#234c35', '#4c7855', '#96773d'],
    acronymText: '#8c6f35',
    portraitRing: '#2d533d',
    portraitGlow: 'rgba(120, 158, 124, 0.28)',
    portraitPlaceholderBg: '#e7f0e5',
    portraitPlaceholderText: '#355840',
    roleText: '#8c6f35',
    nameText: '#163022',
    summitTitleText: '#365840',
    themeQuoteText: '#2c4c37',
    dividerColor: 'rgba(45, 83, 61, 0.22)',
    dateText: '#1f422e',
    metaText: '#44664e',
    taglineText: '#8a6e36',
    logoBadgeShadow: 'rgba(32, 66, 47, 0.14)',
    logoBadgeBorder: '#b89858',
    logoBacking: '#ffffff',
    leafColor: 'rgba(84, 124, 90, 0.11)',
  },
};

export const FLYER_FORMAT_DIMENSIONS: Record<
  FlyerFormatId,
  { width: number; height: number; label: string; ratioLabel: string }
> = {
  portrait: { width: 1080, height: 1350, label: 'Portrait', ratioLabel: '4:5' },
  square: { width: 1080, height: 1080, label: 'Square', ratioLabel: '1:1' },
};

export function getPortraitCircleBounds(format: FlyerFormatId): PortraitCircleBounds {
  if (format === 'square') {
    return { cx: 540, cy: 568, radius: 146, width: 1080, height: 1080 };
  }
  return { cx: 540, cy: 710, radius: 178, width: 1080, height: 1350 };
}

function drawLeafCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  angle: number,
  color: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;

  const leaves = [
    { lx: 0, ly: 0, rx: 14, ry: 44, rot: 0 },
    { lx: -26, ly: 22, rx: 12, ry: 36, rot: -0.62 },
    { lx: 26, ly: 22, rx: 12, ry: 36, rot: 0.62 },
    { lx: -34, ly: 58, rx: 10, ry: 30, rot: -0.85 },
    { lx: 34, ly: 58, rx: 10, ry: 30, rot: 0.85 },
  ];

  for (const leaf of leaves) {
    ctx.save();
    ctx.translate(leaf.lx, leaf.ly);
    ctx.rotate(leaf.rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, leaf.rx, leaf.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

function drawFramedPhoto(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cx: number,
  cy: number,
  radius: number,
  framing: PhotoFraming,
) {
  const diameter = radius * 2;
  const baseScale = Math.max(diameter / img.width, diameter / img.height);
  const scale = baseScale * Math.max(1, Math.min(2.6, framing.zoom));

  const drawW = img.width * scale;
  const drawH = img.height * scale;

  const maxShiftX = Math.max(0, (drawW - diameter) / 2);
  const maxShiftY = Math.max(0, (drawH - diameter) / 2);

  const clampedX = Math.max(-1, Math.min(1, framing.offsetX));
  const clampedY = Math.max(-1, Math.min(1, framing.offsetY));

  const dx = cx - drawW / 2 - clampedX * maxShiftX;
  const dy = cy - drawH / 2 - clampedY * maxShiftY;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, dx, dy, drawW, drawH);
  ctx.restore();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  font: string,
  color: string,
): number {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = 'center';

  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = `${line}${words[i]} `;
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = `${words[i]} `;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }

  if (line.trim()) {
    ctx.fillText(line.trim(), x, currentY);
  }

  return currentY;
}

function drawSpacedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  letterSpacing: number,
) {
  const chars = Array.from(text);
  let totalWidth = 0;
  for (let i = 0; i < chars.length; i++) {
    totalWidth += ctx.measureText(chars[i]).width;
    if (i < chars.length - 1) totalWidth += letterSpacing;
  }

  let cursorX = centerX - totalWidth / 2;
  ctx.textAlign = 'left';
  for (const ch of chars) {
    ctx.fillText(ch, cursorX, y);
    cursorX += ctx.measureText(ch).width + letterSpacing;
  }
  ctx.textAlign = 'center';
}

function drawOfficialLogoBadge(
  ctx: CanvasRenderingContext2D,
  logo: HTMLImageElement | null,
  cx: number,
  topY: number,
  boxSize: number,
  palette: ThemePalette,
) {
  const isDark = palette.id === 'eucalyptus';

  if (logo && logo.complete && logo.naturalWidth > 0) {
    const aspect = logo.naturalWidth / logo.naturalHeight;
    let drawW = boxSize;
    let drawH = boxSize;
    if (aspect > 1) {
      drawH = boxSize / aspect;
    } else {
      drawW = boxSize * aspect;
    }
    const drawX = cx - drawW / 2;
    const drawY = topY + (boxSize - drawH) / 2;

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (isDark) {
      // Dark green backdrop: keep a subtle borderless rounded white backing so colors stay vibrant
      const pad = Math.round(boxSize * 0.04);
      ctx.fillStyle = palette.logoBacking;
      ctx.beginPath();
      ctx.roundRect(
        drawX - pad,
        drawY - pad,
        drawW + pad * 2,
        drawH + pad * 2,
        Math.round(boxSize * 0.12),
      );
      ctx.fill();
      ctx.drawImage(logo, drawX, drawY, drawW, drawH);
    } else {
      // Light pastel green backdrops: blend white JPEG background directly into the flyer with no border
      ctx.globalCompositeOperation = 'multiply';
      ctx.drawImage(logo, drawX, drawY, drawW, drawH);
    }

    ctx.restore();
  } else {
    // Minimal loading placeholder while local JPEG decodes
    ctx.save();
    ctx.fillStyle = palette.headlinePrimary;
    ctx.font = `800 ${Math.round(boxSize * 0.22)}px "Bricolage Grotesque", Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('KPYF', cx, topY + boxSize / 2);
    ctx.textBaseline = 'alphabetic';
    ctx.restore();
  }
}

export function renderAttendanceFlyer(
  canvas: HTMLCanvasElement,
  options: FlyerDrawOptions,
): void {
  const { name, role, photo, logo, theme, format, framing } = options;
  const palette = FLYER_THEMES[theme];
  const { width: W, height: H } = FLYER_FORMAT_DIMENSIONS[format];
  const isSquare = format === 'square';
  const portrait = getPortraitCircleBounds(format);

  if (canvas.width !== W || canvas.height !== H) {
    canvas.width = W;
    canvas.height = H;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const displayFont = '"Bricolage Grotesque", Arial, Helvetica, sans-serif';
  const bodyFont = '"DM Sans", Arial, Helvetica, sans-serif';

  // 1. Soft pastel or muted green atmospheric backdrop
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, palette.bgStops[0]);
  bg.addColorStop(0.55, palette.bgStops[1]);
  bg.addColorStop(1, palette.bgStops[2]);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 2. Centered radial botanical aura behind portrait
  const glow = ctx.createRadialGradient(
    portrait.cx,
    portrait.cy - 40,
    30,
    portrait.cx,
    portrait.cy - 40,
    isSquare ? 480 : 570,
  );
  glow.addColorStop(0, palette.glowColor);
  glow.addColorStop(1, 'rgba(104, 150, 110, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // 3. Subtle botanical leaf silhouettes at corners
  drawLeafCluster(ctx, 108, H - 138, isSquare ? 1.0 : 1.18, 0.42, palette.leafColor);
  drawLeafCluster(ctx, W - 108, H - 138, isSquare ? 1.0 : 1.18, -0.42, palette.leafColor);
  drawLeafCluster(ctx, 94, 116, 0.85, 2.55, palette.leafColor);
  drawLeafCluster(ctx, W - 94, 116, 0.85, -2.55, palette.leafColor);

  // 4. Concentric fine rings around focal portrait
  ctx.save();
  ctx.strokeStyle = palette.ringColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(portrait.cx, portrait.cy, isSquare ? 298 : 368, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 1.5;
  ctx.setLineDash([6, 10]);
  ctx.beginPath();
  ctx.arc(portrait.cx, portrait.cy, isSquare ? 324 : 398, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 5. Architectural outer hairline frame
  const pad = isSquare ? 26 : 32;
  ctx.save();
  ctx.strokeStyle = palette.outerBorder;
  ctx.lineWidth = 2;
  ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
  if (theme === 'celadon') {
    ctx.strokeStyle = palette.accentLine;
    ctx.lineWidth = 1;
    ctx.strokeRect(pad + 9, pad + 9, W - (pad + 9) * 2, H - (pad + 9) * 2);
  }
  ctx.restore();

  // 6. BOLD & BIG Permanent Official KPYF Logo (full crest + ribbon intact)
  const logoBoxSize = isSquare ? 188 : 232;
  const logoTopY = isSquare ? 42 : 54;
  drawOfficialLogoBadge(ctx, logo, W / 2, logoTopY, logoBoxSize, palette);

  // 7. Dominant Campaign Statement
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.headlinePrimary;
  ctx.font = `800 ${isSquare ? 52 : 66}px ${displayFont}`;
  ctx.fillText('I AM', W / 2, isSquare ? 286 : 358);

  const attendingGrad = ctx.createLinearGradient(180, 0, 900, 0);
  attendingGrad.addColorStop(0, palette.headlineGradient[0]);
  attendingGrad.addColorStop(0.55, palette.headlineGradient[1]);
  attendingGrad.addColorStop(1, palette.headlineGradient[2]);
  ctx.fillStyle = attendingGrad;
  ctx.font = `800 ${isSquare ? 82 : 104}px ${displayFont}`;
  ctx.fillText('ATTENDING!', W / 2, isSquare ? 358 : 448);

  // Small summit acronym with flanking hairline rules
  const acY = isSquare ? 394 : 492;
  ctx.fillStyle = palette.acronymText;
  ctx.font = `700 ${isSquare ? 19 : 23}px ${bodyFont}`;
  drawSpacedText(ctx, SUMMIT_DETAILS.acronym, W / 2, acY, 5);

  ctx.save();
  ctx.strokeStyle = palette.accentLine;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 245, acY - 7);
  ctx.lineTo(W / 2 - 122, acY - 7);
  ctx.moveTo(W / 2 + 122, acY - 7);
  ctx.lineTo(W / 2 + 245, acY - 7);
  ctx.stroke();
  ctx.restore();

  // 8. Circular Attendee Portrait
  ctx.save();
  ctx.shadowColor = palette.portraitGlow;
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 12;
  ctx.beginPath();
  ctx.arc(portrait.cx, portrait.cy, portrait.radius + 11, 0, Math.PI * 2);
  ctx.fillStyle = palette.logoBacking;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = palette.portraitRing;
  ctx.lineWidth = isSquare ? 9 : 11;
  ctx.beginPath();
  ctx.arc(portrait.cx, portrait.cy, portrait.radius + 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  if (photo && photo.complete && photo.naturalWidth > 0) {
    drawFramedPhoto(ctx, photo, portrait.cx, portrait.cy, portrait.radius, framing);
  } else {
    ctx.save();
    ctx.beginPath();
    ctx.arc(portrait.cx, portrait.cy, portrait.radius, 0, Math.PI * 2);
    ctx.fillStyle = palette.portraitPlaceholderBg;
    ctx.fill();

    ctx.fillStyle = palette.portraitPlaceholderText;
    ctx.globalAlpha = 0.22;
    ctx.beginPath();
    ctx.arc(portrait.cx, portrait.cy - 26, portrait.radius * 0.27, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(
      portrait.cx,
      portrait.cy + portrait.radius * 0.66,
      portrait.radius * 0.56,
      Math.PI * 1.15,
      Math.PI * 1.85,
    );
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = palette.portraitPlaceholderText;
    ctx.font = `700 ${isSquare ? 20 : 24}px ${bodyFont}`;
    ctx.textAlign = 'center';
    ctx.fillText('YOUR PHOTO', portrait.cx, portrait.cy + 14);
    ctx.font = `500 ${isSquare ? 14 : 16}px ${bodyFont}`;
    ctx.globalAlpha = 0.72;
    ctx.fillText('Upload portrait to preview', portrait.cx, portrait.cy + 42);
    ctx.restore();
  }

  // 9. Role Label + Attendee Name
  const roleY = isSquare ? 762 : 944;
  const cleanRole = (role.trim() || 'PROUD PARTICIPANT').toUpperCase();
  ctx.fillStyle = palette.roleText;
  ctx.font = `700 ${isSquare ? 17 : 21}px ${bodyFont}`;
  drawSpacedText(ctx, cleanRole, W / 2, roleY, 3.8);

  const attendeeName = (name.trim() || 'YOUR FULL NAME').toUpperCase();
  const nameLen = attendeeName.length;
  const nameSize = isSquare
    ? nameLen > 28
      ? 34
      : nameLen > 20
        ? 41
        : 50
    : nameLen > 28
      ? 38
      : nameLen > 20
        ? 47
        : 58;

  ctx.fillStyle = palette.nameText;
  ctx.font = `800 ${nameSize}px ${displayFont}`;
  ctx.fillText(attendeeName, W / 2, isSquare ? 814 : 1006, 920);

  // 10. Summit Title & Theme (high-contrast ink)
  ctx.fillStyle = palette.summitTitleText;
  ctx.font = `700 ${isSquare ? 18 : 22}px ${bodyFont}`;
  drawSpacedText(
    ctx,
    SUMMIT_DETAILS.title.toUpperCase(),
    W / 2,
    isSquare ? 858 : 1066,
    1.8,
  );

  wrapText(
    ctx,
    `“${SUMMIT_DETAILS.theme}”`,
    W / 2,
    isSquare ? 894 : 1110,
    isSquare ? 860 : 880,
    isSquare ? 27 : 34,
    `italic 400 ${isSquare ? 20 : 24}px ${bodyFont}`,
    palette.themeQuoteText,
  );

  // 11. Divider & Event Footer Strip
  const divY = isSquare ? 948 : 1184;
  ctx.save();
  ctx.strokeStyle = palette.dividerColor;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(132, divY);
  ctx.lineTo(W - 132, divY);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = palette.dateText;
  ctx.font = `700 ${isSquare ? 23 : 28}px ${displayFont}`;
  ctx.fillText(
    `${SUMMIT_DETAILS.date.toUpperCase()}   |   ${SUMMIT_DETAILS.time}`,
    W / 2,
    isSquare ? 984 : 1228,
  );

  ctx.fillStyle = palette.metaText;
  ctx.font = `600 ${isSquare ? 15 : 19}px ${bodyFont}`;
  drawSpacedText(
    ctx,
    `${SUMMIT_DETAILS.format.toUpperCase()}  •  BE PART OF THE CONVERSATION`,
    W / 2,
    isSquare ? 1012 : 1266,
    2,
  );

  ctx.fillStyle = palette.taglineText;
  ctx.font = `700 ${isSquare ? 14 : 17}px ${bodyFont}`;
  drawSpacedText(ctx, SUMMIT_DETAILS.tagline, W / 2, isSquare ? 1038 : 1300, 2.2);
}
