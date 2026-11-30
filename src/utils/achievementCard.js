/**
 * Renders a high-resolution 1200x630 Imperial Achievement Share Card PNG using HTML5 Canvas
 * so players can download and share their unlocked badges anywhere.
 */

import { PREMIUM_BADGE_ART } from '../components/BadgeArtwork';

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function generateAchievementCardPNG({ badge, profile, earnedDate }) {
  const W = 1200;
  const H = 630;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // 1. Dark Obsidian Base
  ctx.fillStyle = '#0d0807';
  ctx.fillRect(0, 0, W, H);

  // 2. Moonlit Imperial Palace Scenic Backdrop
  const bgImg = await loadImage('/assets/detail-achievement-bg.jpg');
  if (bgImg) {
    const scale = Math.max(W / bgImg.width, H / bgImg.height);
    const dw = bgImg.width * scale;
    const dh = bgImg.height * scale;
    ctx.globalAlpha = 0.62;
    ctx.drawImage(bgImg, (W - dw) / 2, (H - dh) / 2, dw, dh);
    ctx.globalAlpha = 1;
  }

  // Atmospheric dark-gold gradient scrim
  const scrim = ctx.createLinearGradient(0, 0, W, H);
  scrim.addColorStop(0, 'rgba(14, 9, 8, 0.88)');
  scrim.addColorStop(0.45, 'rgba(22, 13, 10, 0.56)');
  scrim.addColorStop(1, 'rgba(12, 8, 7, 0.92)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, W, H);

  // 3. Radiant Golden Sunburst Behind Badge (Left Stage)
  const bx = 300;
  const by = 320;
  const aura = ctx.createRadialGradient(bx, by, 24, bx, by, 270);
  aura.addColorStop(0, 'rgba(255, 232, 148, 0.65)');
  aura.addColorStop(0.35, 'rgba(242, 152, 42, 0.34)');
  aura.addColorStop(0.68, 'rgba(182, 34, 24, 0.14)');
  aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, 640, H);

  // Subtle volumetric light rays
  ctx.save();
  ctx.translate(bx, by);
  for (let i = 0; i < 16; i++) {
    ctx.rotate((Math.PI * 2) / 16);
    const ray = ctx.createLinearGradient(0, 0, 240, 0);
    ray.addColorStop(0, 'rgba(255, 224, 132, 0.22)');
    ray.addColorStop(1, 'rgba(255, 190, 72, 0)');
    ctx.fillStyle = ray;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(240, -14);
    ctx.lineTo(240, 14);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // 4. Ornate Double Gilded Imperial Border
  const goldGrad = ctx.createLinearGradient(0, 0, W, H);
  goldGrad.addColorStop(0, '#fff4c2');
  goldGrad.addColorStop(0.35, '#e8b654');
  goldGrad.addColorStop(0.7, '#a86b1a');
  goldGrad.addColorStop(1, '#ffe69a');

  drawRoundedRect(ctx, 22, 22, W - 44, H - 44, 20);
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 3;
  ctx.stroke();

  drawRoundedRect(ctx, 34, 34, W - 68, H - 68, 14);
  ctx.strokeStyle = 'rgba(232, 182, 84, 0.38)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Corner imperial rivets
  [
    [50, 50],
    [W - 50, 50],
    [50, H - 50],
    [W - 50, H - 50],
  ].forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffe9a6';
    ctx.fill();
  });

  // 5. High-Res Badge Artwork on Left
  const badgeSrc = PREMIUM_BADGE_ART[badge.id] || badge.image;
  const badgeImg = await loadImage(badgeSrc);
  if (badgeImg) {
    const maxDim = 340;
    const scale = Math.min(maxDim / badgeImg.width, maxDim / badgeImg.height);
    const dw = badgeImg.width * scale;
    const dh = badgeImg.height * scale;
    ctx.save();
    ctx.shadowColor = 'rgba(255, 184, 62, 0.55)';
    ctx.shadowBlur = 32;
    ctx.drawImage(badgeImg, bx - dw / 2, by - dh / 2, dw, dh);
    ctx.restore();
  }

  // 6. Right-Side Imperial Typography & Dossier Details
  const tx = 540;

  ctx.fillStyle = '#e8c47a';
  ctx.font = '600 18px Inter, system-ui, sans-serif';
  ctx.fillText('EMPIRE OF CHINESE  •  IMPERIAL ACHIEVEMENT', tx, 118);

  // Thin gold divider line
  const lineGrad = ctx.createLinearGradient(tx, 0, tx + 520, 0);
  lineGrad.addColorStop(0, '#f3ca6b');
  lineGrad.addColorStop(1, 'rgba(243, 202, 107, 0)');
  ctx.fillStyle = lineGrad;
  ctx.fillRect(tx, 136, 520, 2);

  // Badge Title
  ctx.fillStyle = '#fff8e8';
  ctx.font = '700 58px "Cinzel", Georgia, serif';
  ctx.fillText(badge.name, tx, 214, 600);

  // Rarity & XP Pills
  drawRoundedRect(ctx, tx, 240, 148, 38, 10);
  ctx.fillStyle = 'rgba(130, 20, 20, 0.9)';
  ctx.fill();
  ctx.strokeStyle = '#efb956';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#ffe8c2';
  ctx.font = '700 16px Inter, system-ui, sans-serif';
  ctx.fillText(badge.rarity.toUpperCase(), tx + 22, 265);

  drawRoundedRect(ctx, tx + 164, 240, 144, 38, 10);
  ctx.fillStyle = 'rgba(38, 26, 18, 0.92)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(232, 182, 84, 0.6)';
  ctx.stroke();
  ctx.fillStyle = '#f8d57e';
  ctx.fillText(`+${badge.xp ?? 250} XP`, tx + 190, 265);

  // Calligraphy Glory Motto
  ctx.fillStyle = '#f6cf74';
  ctx.font = 'italic 40px "Kaushan Script", Georgia, serif';
  ctx.fillText('Your Glory Lives Forever', tx, 344);

  // Description (word wrapped)
  ctx.fillStyle = '#dfd0b8';
  ctx.font = '400 20px Inter, system-ui, sans-serif';
  const words = (badge.description || '').split(' ');
  let line = '';
  let y = 392;
  const maxWidth = 580;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, tx, y);
      line = words[i];
      y += 30;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, tx, y);

  // Bottom Sovereign Attribution Bar
  drawRoundedRect(ctx, tx, 492, 580, 76, 14);
  ctx.fillStyle = 'rgba(24, 16, 13, 0.88)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(218, 166, 72, 0.35)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Avatar circle inside footer bar
  const avatarImg = await loadImage(profile?.avatar || '/assets/avatar-tian.png');
  if (avatarImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(tx + 44, 530, 25, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(avatarImg, tx + 19, 505, 50, 50);
    ctx.restore();
    ctx.beginPath();
    ctx.arc(tx + 44, 530, 25, 0, Math.PI * 2);
    ctx.strokeStyle = '#f2c461';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  ctx.fillStyle = '#fff5e2';
  ctx.font = '700 20px Inter, system-ui, sans-serif';
  ctx.fillText(profile?.name || 'Tian', tx + 84, 526);

  ctx.fillStyle = '#d4b47c';
  ctx.font = '500 15px Inter, system-ui, sans-serif';
  ctx.fillText(
    `${profile?.title || 'Emperor of the Empire'}  •  Lv. ${profile?.level ?? 32}`,
    tx + 84,
    550
  );

  ctx.fillStyle = '#bfa67e';
  ctx.font = '600 14px Inter, system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`Unlocked ${earnedDate || badge.earnedDate}`, tx + 558, 536);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
}
