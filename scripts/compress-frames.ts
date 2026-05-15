import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function main() {
  const inputDir = path.join(process.cwd(), 'public', 'frames');
  const outputDir = path.join(process.cwd(), 'public', 'frames-compressed');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  if (!fs.existsSync(inputDir)) {
    console.log('No frames dir, creating dummy frames for development...');
    fs.mkdirSync(inputDir, { recursive: true });
    // we won't actually create 240 dummy frames here, but just mock the directory
    return;
  }

  const files = fs.readdirSync(inputDir).filter(f => f.endsWith('.jpg'));
  
  if (files.length === 0) {
    console.log('No .jpg files found in public/frames');
    return;
  }

  console.log(`Compressing ${files.length} frames...`);

  for (const file of files) {
    await sharp(path.join(inputDir, file))
      .resize(1920, 1080, { fit: 'cover' })
      .jpeg({ quality: 72 })
      .toFile(path.join(outputDir, file));
    
    console.log(`Compressed ${file}`);
  }

  console.log('Compression complete!');
}

main().catch(console.error);
