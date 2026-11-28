/**
 * Builds docs/poster/poster.html (A0, 841 × 1189 mm) from the benchmark results.
 *
 *   node research/makePoster.ts
 *   chrome --headless --no-pdf-header-footer --print-to-pdf=docs/poster/ClimaWatch_poster_A0.pdf file:///.../docs/poster/poster.html
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import benchmark from './results/benchmark.json' with { type: 'json' }

const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`
const pooled = benchmark.primary.pooled
const gain = pooled.improvementAt15.gbt
const models = [
  ['raw', 'Raw global grid', '#9a9a9a'],
  ['scaled', 'Scale + offset', '#7fa7c4'],
  ['ridge', 'Ridge regression', '#2f6f96'],
  ['gbt', 'Boosted trees', '#123f5e'],
] as const

const bars = (value: (id: (typeof models)[number][0]) => number, label: (v: number) => string, max: number) =>
  `<svg viewBox="0 0 400 140">${models
    .map(([id, name, color], i) => {
      const v = value(id)
      const w = (v / max) * 210
      const y = 6 + i * 33
      return `<text x="0" y="${y + 17}" font-size="13">${name}</text><rect x="125" y="${y}" width="${w.toFixed(1)}" height="25" fill="${color}"/><text x="${(131 + w).toFixed(1)}" y="${y + 17}" font-size="13">${label(v)}</text>`
    })
    .join('')}</svg>`

const matrixRows = models
  .map(([id, name]) => {
    const m = pooled.daily15.models[id]
    return `<tr><td class="l">${name}</td><td>${m.confusion.tp}</td><td>${m.confusion.fp}</td><td>${m.confusion.fn}</td><td>${m.confusion.tn}</td><td>${m.f1.toFixed(2)}</td></tr>`
  })
  .join('')

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>ClimaWatch — poster A0</title><style>
@page { size: 841mm 1189mm; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; width: 841mm; height: 1189mm; overflow: hidden; position: relative; font: 38pt/1.25 Arial, sans-serif; color: #10222f; }
header { background: #123f5e; color: #fff; padding: 34mm 40mm 26mm; }
h1 { font-size: 90pt; line-height: 1.05; margin: 0; }
header p { margin: 10mm 0 0; font-size: 36pt; }
.cols { display: flex; gap: 22mm; padding: 22mm 40mm 0; }
.cols > section { flex: 1; min-width: 0; }
h2 { font-size: 56pt; color: #123f5e; border-bottom: 3mm solid #2f6f96; margin: 0 0 8mm; padding-bottom: 3mm; }
p { margin: 0 0 7mm; }
ul { margin: 0 0 9mm; padding-left: 13mm; }
svg { width: 100%; height: auto; display: block; margin-bottom: 8mm; }
table { width: 100%; border-collapse: collapse; font-size: 29pt; margin-bottom: 9mm; }
th, td { border: 0.7mm solid #10222f; padding: 2mm 3mm; text-align: center; }
td.l { text-align: left; }
.verdict { background: #fff2cc; padding: 6mm 8mm; }
footer { position: absolute; bottom: 0; left: 0; right: 0; background: #123f5e; color: #fff; padding: 12mm 40mm; font-size: 28pt; }
</style></head><body>
<header><h1>Can a small model correct a global air-pollution map for Chișinău and București?</h1>
<p>ClimaWatch · Mihai Chircu (Grade 12) · Liceul Teoretic „Orizont”, filiala Durlești · Supervisor: Azamat Jauysh · III. Information Technology</p></header>
<div class="cols">
<section>
<h2>Question and hypotheses</h2>
<p>Free global grids are coarse and can miss local PM2.5. Written before any model was run:</p>
<p class="verdict"><b>H1:</b> boosted trees cut hourly error by at least 22%.<br><b>Partially supported:</b> ${pct(gain.rmse.estimate)} (95% interval ${pct(gain.rmse.low)}–${pct(gain.rmse.high)}).</p>
<p class="verdict"><b>H2:</b> at least 18% fewer missed unhealthy-air alerts.<br><b>Not supported:</b> ${pct(gain.missRate.estimate)}, but the interval ${pct(gain.missRate.low, 0)}–${pct(gain.missRate.high)} includes zero.</p>
<h2>Method</h2>
<ul><li>January to October 2026, hourly data</li><li>Reference: low-cost Sensor.Community sensors</li><li>No sensor value is used as an input</li><li>4 methods, ridge and trees written from scratch</li><li>6-fold blocked cross-validation: ${pooled.windows} city-days, ${pooled.hours.toLocaleString('en-US')} hours</li></ul>
<h2>The app</h2>
<p>Live air quality for a city, advice by profile, an hour-by-hour planner and a research page, in English, Romanian and Russian.</p>
<p><b>clima-watch.vercel.app</b></p>
</section>
<section>
<h2>Hourly error (RMSE, µg/m³; lower is better)</h2>
${bars((id) => pooled.hourly[id].rmse, (v) => v.toFixed(2), 6.5)}
<h2>Missed unhealthy days (lower is better)</h2>
${bars((id) => pooled.daily15.models[id].missRate, (v) => pct(v, 0), 0.8)}
<h2>Confusion matrices, daily alerts ≥ 15 µg/m³</h2>
<table><tr><th>Method</th><th>Hit</th><th>False</th><th>Missed</th><th>Quiet</th><th>F1</th></tr>${matrixRows}</table>
<h2>What it means</h2>
<ul><li>A simple ridge model is as accurate as trees and much cheaper</li><li>In the model, caching cuts data calls by 80% at 10,000 users</li><li>The modelled health savings are small</li></ul>
<h2>Limits</h2>
<ul><li>Tests calibration, not real forecasts</li><li>Low-cost sensors; only ${pooled.daily15.observedAlertDays} unhealthy days</li><li>Informal peer check only; no formal user or field test yet</li></ul>
</section>
</div>
<footer>AI used: Claude Code (Anthropic); disclosed in the README. Data: Sensor.Community, OpenWeatherMap, ERA5 via Open-Meteo. Code: github.com/MihaiCh2008/clima_watch (MIT).</footer>
</body></html>`

const dir = fileURLToPath(new URL('../docs/poster/', import.meta.url))
await mkdir(dir, { recursive: true })
await writeFile(`${dir}poster.html`, html)
console.log('wrote docs/poster/poster.html')
