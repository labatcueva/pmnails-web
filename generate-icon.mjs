import sharp from 'sharp';
import fs from 'fs';

async function generateAppleIcon() {
  const svgBuffer = fs.readFileSync('public/favicon.svg');
  
  await sharp(svgBuffer)
    .resize(180, 180)
    .png()
    .toFile('public/apple-touch-icon.png');
    
  console.log('Apple Touch Icon generado con éxito: public/apple-touch-icon.png');
}

generateAppleIcon();
