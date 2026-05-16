---
description: "Overnight sleep-stage tracking: REM / NREM classification, movement log"
---

Guide the user through a sleep-tracking deployment. Ask where the sensor node will be placed relative to the bed before giving placement advice.

## How sleep tracking works

During sleep, the body produces:
- **Macro movements** — position changes, rolling over (~0.1–2 Hz Doppler burst).
- **Micro movements** — breathing rhythm in the CSI phase (0.1–0.4 Hz), subtle cardiac signal.

RuView's sleep model segments the night into:
| Stage | Indicators used |
|---|---|
| `awake` | High motion index, irregular breathing |
| `light` | Reduced motion, regular slow breathing |
| `deep` (NREM) | Very low motion, slowest breathing rate |
| `rem` | Low motion but elevated heart rate, occasional micro-movements |

Epoch length is 30 s (standard polysomnography convention).

## Config

```yaml
pipeline:
  profile: sleep
  window_ms: 5000
  stride_ms: 1000

thresholds:
  motion_db: -70          # lower threshold catches sleep micro-movements
  vitals_snr_min: 6       # more permissive for lying subject
```

## Placement

- Node should be **beside or above** the bed, 1–2 m from the sleeper.
- Wall-mount at ~0.8–1.0 m height pointing across the bed works well.
- Keep the node away from fans, AC units, or other rhythmic interference sources.

## Running an overnight session

```bash
# Start a named capture session
ruview capture --config ruview.yaml \
  --tag sleep_session \
  --output ./captures/sleep_$(date +%Y%m%d).csv
```

Leave running overnight. Stop with Ctrl+C or set `--duration 32400` (9 hours).

## Generating a sleep report

```bash
ruview report sleep --input ./captures/sleep_20260516.csv --output report.html
```

Opens an HTML report with:
- Hypnogram (stage timeline)
- Total time per stage
- Movement log with timestamps
- Breathing and heart rate trends

## Exporting raw stage data

```bash
ruview export sleep-stages \
  --input ./captures/sleep_20260516.csv \
  --format json \
  --output stages.json
```

Output is a JSON array of `{ ts, epoch, stage, breathing_bpm, hr_bpm, motion_index }` objects, one per 30 s epoch.

## Important caveats

- Sleep staging accuracy vs medical PSG: ~80% epoch agreement (comparable to consumer wearables).
- Two people sharing a bed: the model may merge their signals. Use 2 nodes (one per side) for better separation.
- Not a medical device. Do not use to diagnose sleep disorders.
