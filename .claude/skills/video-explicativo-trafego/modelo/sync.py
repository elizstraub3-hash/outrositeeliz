"""Encaixa o vídeo na narração e gera o MP4 final.
Uso: python3 sync.py narracao.(mp3|wav|m4a|mp4) [--musica fundo.mp3]
1) acha os trechos de fala pelas pausas; 2) agrupa os trechos nas frases do roteiro
(programação dinâmica: duração de cada grupo ≈ tamanho do texto, cortes nas pausas maiores);
3) grava times.js; 4) renderiza o vídeo; 5) junta a voz (e a música baixinha, se houver)."""
import json, os, re, subprocess, sys
FF = '/usr/local/lib/python3.11/dist-packages/imageio_ffmpeg/binaries/ffmpeg-linux-x86_64-v9.0.2'
D = os.path.dirname(os.path.abspath(__file__))
args = sys.argv[1:]; musica = None; so_tempos = '--so-tempos' in args
args = [a for a in args if a not in ('--so-tempos', '--so-juntar')]
if '--musica' in args: i = args.index('--musica'); musica = os.path.abspath(args[i + 1]); del args[i:i + 2]
audio = os.path.abspath(args[0])
lines = [l.strip() for l in open(os.path.join(D, 'roteiro-narracao.txt')) if l.strip()]
wav = os.path.join(D, 'narr.wav')
subprocess.run([FF, '-y', '-loglevel', 'error', '-i', audio, '-vn', '-ac', '1', '-ar', '44100', wav], check=True)
info = subprocess.run([FF, '-i', wav], capture_output=True, text=True).stderr
h, m, s = re.search(r'Duration: (\d+):(\d+):([\d.]+)', info).groups(); dur = int(h) * 3600 + int(m) * 60 + float(s)
out = subprocess.run([FF, '-i', wav, '-af', 'silencedetect=noise=-38dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', out)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', out)]
chunks, cur = [], 0.0
for a, b in zip(ss, se + [dur] * (len(ss) - len(se))):
    if a - cur > .08: chunks.append([cur, a])
    cur = b
if dur - cur > .08: chunks.append([cur, dur])
n, K = len(chunks), len(lines)
if n < K: sys.exit(f'O áudio tem só {n} trechos de fala para {K} frases. Deixe uma pausa entre as frases e tente de novo.')
w = [len(re.sub(r'[^\wÀ-ú]', '', l)) for l in lines]; speech = sum(b - a for a, b in chunks)
exp = [speech * x / sum(w) for x in w]
gap = [chunks[i + 1][0] - chunks[i][1] for i in range(n - 1)]
INF = float('inf'); best = [[INF] * (n + 1) for _ in range(K + 1)]; prv = [[0] * (n + 1) for _ in range(K + 1)]; best[0][0] = 0
for k in range(1, K + 1):
    for j in range(k, n + 1):
        for i in range(k - 1, j):
            if best[k - 1][i] == INF: continue
            d = chunks[j - 1][1] - chunks[i][0]
            c = best[k - 1][i] + (d - exp[k - 1]) ** 2 - (3.0 * gap[j - 1] if j < n else 0)
            if c < best[k][j]: best[k][j], prv[k][j] = c, i
cuts, j = [], n
for k in range(K, 0, -1): i = prv[k][j]; cuts.append((i, j)); j = i
cuts.reverse()
times = [[round(chunks[i][0], 2), round(chunks[j - 1][1], 2), [[round(x, 2), round(y, 2)] for x, y in chunks[i:j]]] for i, j in cuts]
total = round(dur + 1.8, 2)
open(os.path.join(D, 'times.js'), 'w').write(f'window.TIMES = {json.dumps(times)}; window.DUR = {total};')
for (a, b, _), l in zip(times, lines): print(f'{a:6.2f}-{b:6.2f}  {l[:70]}')
print('duração:', total)
if so_tempos: sys.exit(0)
mudo = os.path.join(D, 'video-mudo.mp4'); final = os.path.join(D, 'print-house-explica-ep1.mp4')
if '--so-juntar' not in sys.argv: subprocess.run(['node', os.path.join(D, 'render.js'), 'video', mudo], check=True, cwd=D, env={**os.environ, 'DUR': str(total)})
if musica:
    fc = '[1:a]apad[v];[2:a]volume=0.12,aloop=loop=-1:size=2e9[m];[v][m]amix=inputs=2:duration=first:dropout_transition=0[a]'
    cmd = [FF, '-y', '-loglevel', 'error', '-i', mudo, '-i', wav, '-i', musica, '-filter_complex', fc, '-map', '0:v', '-map', '[a]']
else:
    cmd = [FF, '-y', '-loglevel', 'error', '-i', mudo, '-i', wav, '-filter_complex', '[1:a]apad[a]', '-map', '0:v', '-map', '[a]']
subprocess.run(cmd + ['-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', final], check=True)
print('pronto:', final)
