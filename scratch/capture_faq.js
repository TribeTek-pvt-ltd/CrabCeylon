const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const viewports = [
  { name: 'desktop', w: 1440, h: 900 },
  { name: 'mobile', w: 500, h: 900 },
];

for (const vp of viewports) {
  const out = path.resolve(__dirname, `faq_render_${vp.name}.png`);
  const cmd = `"${edgePath}" --headless --disable-gpu --virtual-time-budget=3000 --window-size=${vp.w},${vp.h} --screenshot="${out}" http://127.0.0.1:3000/test-faq`;
  console.log(`Capturing FAQ ${vp.name}...`);
  try {
    execSync(cmd);
    console.log(`Saved ${vp.name}, size:`, fs.statSync(out).size);
  } catch (e) {
    console.error(`Error on ${vp.name}:`, e.message);
  }
}
