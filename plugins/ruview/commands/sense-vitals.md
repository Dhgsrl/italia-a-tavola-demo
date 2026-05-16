---
description: "Contactless vital-signs monitoring: breathing rate, heart rate, and motion index"
---

Guide the user through setting up and interpreting contactless vital-signs monitoring. Ask whether they need breathing rate only, or full heart-rate extraction as well (heart rate requires higher SNR and shorter range ≤ 3 m).

## How it works

Respiration and heartbeat cause micro-Doppler shifts in WiFi CSI:
- **Breathing** (~0.1–0.5 Hz) — chest expansion/contraction, amplitude ~1–3 cm.
- **Heartbeat** (~0.8–3 Hz) — smaller skin displacement, amplitude ~1 mm.

RuView band-pass filters the Doppler spectrum into these two frequency bands, then applies a peak-picking algorithm to extract rates.

## Config

```yaml
pipeline:
  profile: vitals
  window_ms: 2000
  stride_ms: 200

thresholds:
  vitals_snr_min: 8        # dB; below this, rates are not reported (marked null)
  motion_gate_db: -55      # suppress vitals if large motion detected above this level
```

## Running vitals mode

```bash
ruview daemon --config ruview.yaml
```

Example event:
```json
{
  "type": "vitals",
  "zone": "zone-0",
  "breathing_rate_bpm": 14.2,
  "heart_rate_bpm": 68.5,
  "motion_index": 0.12,
  "snr_db": 11.4,
  "confidence": 0.83,
  "ts": 1716800000.0
}
```

Fields set to `null` when SNR is below `vitals_snr_min`.

## Placement for best results

- Subject should be **seated or lying still**, 1–3 m from the node.
- No large moving objects (fans, curtains) in the same room.
- Use a dedicated RX node pointed directly at the subject for heart rate.
- 40 MHz bandwidth provides ~2× subcarrier resolution vs 20 MHz — prefer it when available.

## Interpreting motion_index

`motion_index` is a normalised (0–1) measure of gross body movement. When it exceeds ~0.3, the respiratory and cardiac signals are contaminated by motion; rates reported alongside a high motion_index should be treated as unreliable.

## Plotting live vitals

```bash
ruview monitor vitals --config ruview.yaml
```

Opens a terminal TUI with live scrolling waveforms for breathing and heart rate.

## Accuracy expectations

| Metric | Typical error | Condition |
|---|---|---|
| Breathing rate | ±0.5 bpm | Seated, <3 m, SNR > 10 dB |
| Heart rate | ±3 bpm | Still, <2 m, SNR > 12 dB |
| Detection latency | 2–4 s | First valid reading after stabilisation |

Vitals monitoring is **not a medical device**. Do not use for clinical decisions.
