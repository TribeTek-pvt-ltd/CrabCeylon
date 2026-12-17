const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const shots = [
  { name: 'menu_desktop', w: 1440, h: 1950, url: 'http://127.0.0.1:3000/menu' },
  { name: 'menu_mobile', w: 500, h: 1600, url: 'http://127.0.0.1:3000/menu' },
];

for (const s of shots) {
  const out = path.resolve(__dirname, `${s.name}.png`);
  const cmd = `"${edgePath}" --headless --disable-gpu --virtual-time-budget=3500 --window-size=${s.w},${s.h} --screenshot="${out}" ${s.url}`;
  console.log(`Capturing ${s.name}...`);
  execSync(cmd);
  console.log(`Saved ${s.name}, size:`, fs.statSync(out).size);
}

