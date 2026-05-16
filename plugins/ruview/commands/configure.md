---
description: "Edit RuView config files: profiles, thresholds, antenna layout, output sinks"
---

Walk the user through `ruview.yaml` configuration. First ask what they are trying to achieve — this determines which profile and thresholds matter most.

## Full annotated config

```yaml
# ruview.yaml

hardware:
  nodes:
    - id: node-0
      role: tx_rx          # tx_rx | tx_only | rx_only
      port: /dev/ttyUSB0   # serial port (or ip: 192.168.1.x for WiFi-connected nodes)
      baud: 921600
      chip: esp32s3        # esp32 | esp32s3
      antenna_positions:   # metres, relative to room origin [x, y, z]
        tx: [0.0, 0.0, 1.2]
        rx: [0.0, 0.0, 1.2]
    - id: node-1
      role: rx_only
      port: /dev/ttyUSB1
      antenna_positions:
        rx: [3.0, 0.0, 1.2]

  channel: 6               # WiFi channel (1–13 for 2.4 GHz, 36–165 for 5 GHz)
  bandwidth: 40            # 20 | 40 | 80 MHz
  tx_power: 20             # dBm, 0–20

pipeline:
  profile: presence        # presence | vitals | pose | sleep | mat | custom
  window_ms: 500           # sliding window length
  stride_ms: 100           # step between windows
  hampel_k: 3              # Hampel filter half-window (outlier removal)
  hampel_t: 3.0            # Hampel threshold (σ)
  phase_sanitise: true     # remove phase ambiguity artifacts

thresholds:
  motion_db: -65           # minimum Doppler power (dB) to flag as motion
  presence_score: 0.70     # classifier confidence to emit presence=true
  vitals_snr_min: 8        # minimum SNR (dB) for vitals to be reported
  pose_confidence: 0.60    # minimum confidence for pose label emission

output:
  mqtt:
    enabled: false
    broker: localhost
    port: 1883
    topic_prefix: ruview
    qos: 1
  websocket:
    enabled: true
    host: 0.0.0.0
    port: 8765
  file:
    enabled: true
    path: ./captures/
    rotate_mb: 100         # rotate file after 100 MB
  http_push:
    enabled: false
    url: https://your-server/api/events
    headers:
      Authorization: Bearer YOUR_TOKEN

logging:
  level: info              # debug | info | warn | error
  file: ruview.log
```

## Profile presets

| Profile | Window | Stride | Features enabled |
|---|---|---|---|
| `presence` | 500 ms | 100 ms | Doppler, motion score |
| `vitals` | 2000 ms | 200 ms | Breathing, heartbeat, respiration rate |
| `pose` | 300 ms | 50 ms | Angle-of-arrival, range, Doppler |
| `sleep` | 5000 ms | 1000 ms | Slow motion, posture change, micro-movement |
| `mat` | 200 ms | 50 ms | Multi-target Doppler, angle, count |

## Validating the config

```bash
ruview config validate --config ruview.yaml
```

Any schema errors are printed with line numbers. Fix them and re-validate before starting the daemon.

## Applying changes without restart

```bash
ruview config reload --config ruview.yaml
```

Most fields (thresholds, output sinks, logging level) reload live. Hardware fields (channel, bandwidth, antenna positions) require a full restart.
