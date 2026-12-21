// Generates public/og-default.png (1200x630) and public/apple-touch-icon.png (180x180)
// from original SVG artwork using `sharp` (already installed as an Astro dependency).
// Run with: npm run og
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1a3a66"/><stop offset="1" stop-color="#071427"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <g stroke="#c9a24b" stroke-opacity=".12">
    ${Array.from({ length: 26 }, (_, i) => `<path d="M${i * 48} 0V630M0 ${i * 48}H1200"/>`).join('')}
  </g>
  <g transform="translate(820 90)" fill="none" stroke="#c9a24b" stroke-width="3" stroke-linejoin="round">
    <path d="M200 0 400 110v220L200 440 0 330V110z" stroke-opacity=".9"/>
    <path d="M200 0v440M0 110l400 220M400 110 0 330" stroke-opacity=".45"/>
    <circle cx="200" cy="220" r="150" stroke-dasharray="4 10" stroke-opacity=".5"/>
  </g>
  <rect x="80" y="150" width="90" height="6" rx="3" fill="#c9a24b"/>
  <text x="80" y="250" font-family="Georgia, 'Times New Roman', serif" font-size="78" font-weight="700" fill="#ffffff">Smart City Dholera</text>
  <text x="80" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="40" fill="#e3c777">Invest inside Dholera</text>
  <text x="80" y="400" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#c6d3e6">Verified information · RERA-first · Guided site visits</text>
  <text x="80" y="560" font-family="Arial, Helvetica, sans-serif" font-size="28" letter-spacing="3" fill="#c9a24b">SMARTCITYDHOLERA.IN</text>
</svg>`;

const iconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 40 40">
  <rect width="40" height="40" fill="#0b1f3a"/>
  <g fill="none" stroke="#c9a24b" stroke-width="1.6" stroke-linejoin="round">
    <path d="M20 7 33 14v12L20 33 7 26V14z"/><path d="M20 7v26M7 14l26 12M33 14 7 26" opacity=".7"/>
  </g>
</svg>`;

await writeFile('public/og-default.png', await sharp(Buffer.from(ogSvg)).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer());
await writeFile('public/apple-touch-icon.png', await sharp(Buffer.from(iconSvg)).png({ compressionLevel: 9 }).toBuffer());
console.log('Generated public/og-default.png and public/apple-touch-icon.png');
