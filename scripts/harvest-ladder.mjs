import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const outDir = path.resolve('public/stills/ladder');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const ffmpegBin = 'C:\\Users\\indhu\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\\ffmpeg-9.0-full_build\\bin\\ffmpeg.exe';

console.log('Generating WebP still ladder...');
execSync(`"${ffmpegBin}" -v error -y -i public/video/scrub.mp4 -vf "fps=2.5,scale=640:-2:flags=lanczos" -q:v 72 public/stills/ladder/f%04d.webp`, {
  stdio: 'inherit'
});

const files = fs.readdirSync(outDir).filter(f => f.endsWith('.webp'));
console.log(`Successfully generated ${files.length} WebP ladder frames.`);
