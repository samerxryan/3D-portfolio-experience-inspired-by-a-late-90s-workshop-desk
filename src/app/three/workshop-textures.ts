import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeColorTexture(
  canvas: HTMLCanvasElement,
  anisotropy: number,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  if (repeatX > 1 || repeatY > 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

export function createWalnutDeskTextures(anisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const [canvas, ctx] = makeCanvas(1024, 512);
  const [bump, bCtx] = makeCanvas(1024, 512);

  ctx.fillStyle = '#472c1b';
  ctx.fillRect(0, 0, 1024, 512);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, 1024, 512);

  const planks = 5;
  const plankH = 512 / planks;
  const tones = ['#4a2e1d', '#402617', '#523421', '#3b2214', '#4d311e'];

  for (let p = 0; p < planks; p++) {
    const y0 = p * plankH;
    ctx.fillStyle = tones[p % tones.length];
    ctx.fillRect(0, y0, 1024, plankH);
    for (let i = 0; i < 180; i++) {
      const y = y0 + (i / 180) * plankH;
      const shade = Math.sin(i * 0.42 + p * 2.1) * 0.5 + 0.5;
      ctx.strokeStyle =
        shade > 0.5 ? `rgba(116, 76, 44, ${0.18 * shade})` : `rgba(28, 16, 9, ${0.25 * (1 - shade)})`;
      ctx.lineWidth = 1 + (i % 2);
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= 1024; x += 64) {
        ctx.lineTo(x, y + Math.sin(x * 0.008 + p * 1.9 + i * 0.14) * 4);
      }
      ctx.stroke();

      bCtx.strokeStyle = shade > 0.5 ? 'rgba(170,170,170,0.2)' : 'rgba(90,90,90,0.22)';
      bCtx.beginPath();
      bCtx.moveTo(0, y);
      bCtx.lineTo(1024, y);
      bCtx.stroke();
    }
    ctx.fillStyle = 'rgba(14, 8, 4, 0.55)';
    ctx.fillRect(0, y0, 1024, 2);
  }

  const map = finalizeColorTexture(canvas, anisotropy);
  const bumpMap = new THREE.CanvasTexture(bump);
  bumpMap.anisotropy = anisotropy;
  bumpMap.needsUpdate = true;
  return {map, bumpMap};
}

export function createWoodSlatWallTexture(anisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#332016';
  ctx.fillRect(0, 0, 512, 512);

  const slats = 10;
  const sw = 512 / slats;
  for (let i = 0; i < slats; i++) {
    const x = i * sw;
    ctx.fillStyle = i % 2 === 0 ? '#3b2518' : '#301d13';
    ctx.fillRect(x, 0, sw, 512);
    ctx.fillStyle = '#1b1009';
    ctx.fillRect(x, 0, 3, 512);
  }
  return finalizeColorTexture(canvas, anisotropy, 2, 1);
}

export function createCuttingMatTexture(anisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 640);
  // Rich deep emerald-teal cutting mat matching reference screenshots
  ctx.fillStyle = '#096d62';
  ctx.fillRect(0, 0, 1024, 640);

  for (let i = 0; i < 3600; i++) {
    const x = (i * 197) % 1024;
    const y = (i * 353) % 640;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.04)';
    ctx.fillRect(x, y, 2, 2);
  }

  const pad = 34;
  const step = 40;
  ctx.strokeStyle = 'rgba(225, 248, 242, 0.42)';
  ctx.lineWidth = 1.4;
  for (let x = pad; x <= 1024 - pad; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, pad);
    ctx.lineTo(x, 640 - pad);
    ctx.stroke();
  }
  for (let y = pad; y <= 640 - pad; y += step) {
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(1024 - pad, y);
    ctx.stroke();
  }

  // Bold border & diagonal guides matching reference mat
  ctx.strokeStyle = 'rgba(235, 250, 246, 0.85)';
  ctx.lineWidth = 3;
  ctx.strokeRect(pad, pad, 1024 - pad * 2, 640 - pad * 2);

  ctx.strokeStyle = 'rgba(235, 250, 246, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, 640 - pad);
  ctx.lineTo(680, pad);
  ctx.moveTo(1024 - pad, 640 - pad);
  ctx.lineTo(344, pad);
  ctx.stroke();

  // Edge cm numbers
  ctx.fillStyle = 'rgba(235, 250, 246, 0.9)';
  ctx.font = 'bold 16px monospace';
  ctx.textAlign = 'center';
  let idx = 8;
  for (let x = pad + step; x <= 1024 - pad - step; x += step) {
    ctx.fillText(String(idx).padStart(2, '0'), x, 640 - pad + 22);
    idx++;
  }

  return finalizeColorTexture(canvas, anisotropy);
}

export interface CrtDisplayState {
  title: string;
  subtitle: string;
  lines: string[];
  accent: string;
}

export function createCrtCanvasController(anisotropy: number): {
  texture: THREE.CanvasTexture;
  draw: (state: CrtDisplayState) => void;
} {
  const [canvas, ctx] = makeCanvas(512, 384);
  const texture = finalizeColorTexture(canvas, anisotropy);

  const draw = (state: CrtDisplayState) => {
    // Classic bright teal System 7 desktop background matching Hero screenshot
    ctx.fillStyle = '#087d82';
    ctx.fillRect(0, 0, 512, 384);

    // Classic cream menu bar
    ctx.fillStyle = '#f2efe6';
    ctx.fillRect(0, 0, 512, 26);
    ctx.fillStyle = '#111414';
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('File   Edit   View   Special   Help', 18, 18);
    ctx.textAlign = 'right';
    ctx.fillText('7:42 PM', 494, 18);

    // Left column desktop folder icons (matching screenshot!)
    const iconLabels = ['Disk', 'Projects', 'About', 'Lab', 'Mail'];
    iconLabels.forEach((lbl, idx) => {
      const y = 46 + idx * 58;
      ctx.fillStyle = '#f2efe6';
      ctx.fillRect(22, y, 28, 22);
      ctx.strokeStyle = '#111414';
      ctx.lineWidth = 2;
      ctx.strokeRect(22, y, 28, 22);
      ctx.fillStyle = '#111414';
      ctx.fillRect(26, y + 4, 20, 6);
      ctx.fillStyle = '#f2efe6';
      ctx.font = '11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(lbl, 36, y + 36);
    });

    // If a specific project or note is loaded, show a clean System 7 window
    if (state.title !== 'WORKSHOP 98') {
      const wx = 96;
      const wy = 66;
      const ww = 374;
      const wh = 248;

      ctx.fillStyle = '#072224';
      ctx.fillRect(wx + 5, wy + 5, ww, wh);
      ctx.fillStyle = '#f2efe6';
      ctx.fillRect(wx, wy, ww, wh);
      ctx.strokeStyle = '#0e1212';
      ctx.lineWidth = 3;
      ctx.strokeRect(wx, wy, ww, wh);

      // Striped System 7 titlebar
      ctx.fillStyle = state.accent;
      ctx.fillRect(wx + 2, wy + 2, ww - 4, 28);
      ctx.fillStyle = '#0e1212';
      for (let y = wy + 7; y < wy + 26; y += 4) {
        ctx.fillRect(wx + 8, y, ww - 16, 1);
      }
      ctx.fillStyle = '#f2efe6';
      ctx.fillRect(wx + 100, wy + 4, 174, 24);
      ctx.fillStyle = '#0e1212';
      ctx.font = 'bold 14px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(state.title.slice(0, 16), wx + ww / 2, wy + 21);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#0e1212';
      ctx.font = 'bold 26px monospace';
      ctx.fillText(state.title, wx + 20, wy + 74);
      ctx.fillStyle = '#0b7a75';
      ctx.font = '15px monospace';
      ctx.fillText(state.subtitle, wx + 20, wy + 102);

      ctx.fillStyle = '#252929';
      ctx.font = '14px monospace';
      state.lines.forEach((line, idx) => {
        ctx.fillText(`> ${line}`, wx + 20, wy + 144 + idx * 28);
      });
    }

    // Bottom-right Trash icon
    ctx.fillStyle = '#f2efe6';
    ctx.fillRect(458, 326, 26, 32);
    ctx.strokeStyle = '#111414';
    ctx.lineWidth = 2;
    ctx.strokeRect(458, 326, 26, 32);
    ctx.fillStyle = '#f2efe6';
    ctx.font = '11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Trash', 471, 372);

    // Subtle scanlines
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    for (let y = 0; y < 384; y += 3) {
      ctx.fillRect(0, y, 512, 1);
    }

    texture.needsUpdate = true;
  };

  draw({
    title: 'WORKSHOP 98',
    subtitle: 'Samer Rayen Ncib · Cloud',
    lines: [],
    accent: '#eae6dc',
  });

  return {texture, draw};
}

export function createFloppyLabelTexture(
  title: string,
  subtitle: string,
  accent: string,
  anisotropy: number,
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#ece9df';
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 256, 36);

  ctx.fillStyle = '#141717';
  ctx.font = 'bold 28px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(title, 128, 126);

  ctx.fillStyle = '#404545';
  ctx.font = 'bold 16px monospace';
  ctx.fillText(subtitle, 128, 162);

  ctx.fillStyle = '#707575';
  ctx.font = '13px monospace';
  ctx.fillText('© 2026', 128, 224);

  return finalizeColorTexture(canvas, anisotropy);
}

export function createCassetteLabelTexture(anisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 320);
  ctx.fillStyle = '#161818';
  ctx.fillRect(0, 0, 512, 320);

  // Orange-red upper cassette sticker matching hero screenshot
  ctx.fillStyle = '#d44515';
  ctx.fillRect(28, 24, 456, 178);
  ctx.fillStyle = '#e89b3c';
  ctx.fillRect(28, 168, 456, 24);

  // Tape window cutouts
  ctx.fillStyle = '#1b1d1d';
  ctx.fillRect(108, 92, 296, 62);
  ctx.fillStyle = '#eae6dc';
  ctx.beginPath();
  ctx.arc(154, 123, 22, 0, Math.PI * 2);
  ctx.arc(358, 123, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#151818';
  ctx.font = 'bold 28px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('TAPEIFY', 44, 68);
  ctx.textAlign = 'right';
  ctx.fillText('FL-C60', 468, 68);

  return finalizeColorTexture(canvas, anisotropy);
}

export function createRolodexCardTexture(
  cardTitle: string,
  value: string,
  heading: string,
  anisotropy: number,
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 320);
  ctx.fillStyle = '#f4f1e8';
  ctx.fillRect(0, 0, 512, 320);

  // Ruled lines
  ctx.strokeStyle = 'rgba(11, 122, 117, 0.25)';
  ctx.lineWidth = 2;
  for (let y = 70; y < 290; y += 38) {
    ctx.beginPath();
    ctx.moveTo(22, y);
    ctx.lineTo(490, y);
    ctx.stroke();
  }

  ctx.fillStyle = '#141717';
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('NCIB, Samer Rayen', 28, 52);

  ctx.fillStyle = '#0b7a75';
  ctx.font = 'bold 20px monospace';
  ctx.fillText(cardTitle, 28, 98);

  ctx.fillStyle = '#606666';
  ctx.font = 'italic 18px monospace';
  ctx.fillText(heading.slice(0, 32), 28, 136);

  ctx.fillStyle = '#101414';
  ctx.font = 'bold 28px monospace';
  ctx.fillText(value.slice(0, 26), 28, 204);

  // Tiny teal action button painted on card
  ctx.fillStyle = '#0b7a75';
  ctx.fillRect(28, 232, 152, 48);
  ctx.fillStyle = '#f2efe6';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('WRITE ↗', 50, 263);

  return finalizeColorTexture(canvas, anisotropy);
}

export function createPosterTexture(
  title: string,
  accent: string,
  secondary: string,
  anisotropy: number,
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 640);
  ctx.fillStyle = '#efe8d8';
  ctx.fillRect(0, 0, 512, 640);

  ctx.fillStyle = accent;
  ctx.fillRect(46, 56, 420, 360);

  ctx.fillStyle = '#181818';
  ctx.beginPath();
  ctx.arc(256, 236, 118, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = secondary;
  ctx.fillRect(148, 206, 216, 62);

  ctx.fillStyle = '#181818';
  ctx.font = 'bold 38px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(title, 256, 496);

  ctx.fillStyle = '#55524b';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('WORKSHOP PRINT', 256, 540);

  return finalizeColorTexture(canvas, anisotropy);
}

export function createPlaqueTexture(
  line1: string,
  line2: string,
  anisotropy: number,
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 148);
  ctx.fillStyle = '#151311';
  ctx.fillRect(0, 0, 256, 148);

  ctx.strokeStyle = '#c28b42';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 240, 132);

  ctx.fillStyle = '#e5a957';
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(line1, 128, 64);

  ctx.fillStyle = '#c9a675';
  ctx.font = '16px monospace';
  ctx.fillText(line2, 128, 102);

  return finalizeColorTexture(canvas, anisotropy);
}

export function createRadialShadowTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
  grad.addColorStop(0, 'rgba(6, 8, 10, 0.62)');
  grad.addColorStop(0.6, 'rgba(6, 8, 10, 0.24)');
  grad.addColorStop(1, 'rgba(6, 8, 10, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
