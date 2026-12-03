const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
const FF = '/usr/local/lib/python3.11/dist-packages/imageio_ffmpeg/binaries/ffmpeg-linux-x86_64-v9.0.2';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.join(__dirname, 'video.html'));
  await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); });
  if (process.argv[2] === 'preview') {
    for (const t of process.argv[3].split(',').map(Number)) { await p.evaluate(t => seek(t), t); await p.screenshot({ path: path.join(__dirname, `pv-${t}.jpg`), type: 'jpeg', quality: 80 }); }
  } else {
    const fps = 30, n = Math.round((Number(process.env.DUR) || 50) * fps);
    const ff = spawn(FF, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', '-an', process.argv[3]], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = 0; f < n; f++) { await p.evaluate(t => seek(t), f / fps); const buf = await p.screenshot({ type: 'jpeg', quality: 92 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if (f % 120 === 0) console.log('frame', f); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log('ok');
  }
  await b.close();
})();
