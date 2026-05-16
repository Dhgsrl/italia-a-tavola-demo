# RuView Plugin for Claude Code

RuView is a WiFi Channel State Information (CSI) sensing toolkit. It turns commodity ESP32 / ESP32-S3 hardware into a passive radar that detects human presence, measures vital signs, estimates body pose, tracks sleep stages, counts people, and more — all without cameras.

## What this plugin provides

| Command | What it does |
|---|---|
| `/getting-started` | Install, flash firmware, first capture, verify the pipeline end-to-end |
| `/hardware-setup` | Wire up ESP32 nodes, flash RuView firmware, calibrate antenna geometry |
| `/configure` | Edit profiles, thresholds, antenna layout, and output sinks |
| `/sense-presence` | Detect occupancy; tune zones and false-positive filters |
| `/sense-vitals` | Extract breathing rate, heart rate, and motion index |
| `/sense-pose` | Coarse body-pose estimation from CSI phase and amplitude |
| `/sense-sleep` | Overnight sleep-stage classification (REM / NREM) |
| `/sense-mat` | Multi-Antenna Tracking: people count, trajectories, dwell time |
| `/train-model` | Camera-free model training: label CSI streams, train, evaluate |
| `/train-supervised` | Camera-supervised training: sync video + CSI for ground-truth labels |
| `/multistatic` | Multi-node time-sync, coherent combining, MIMO sensing |
| `/cli` | Full CLI reference: capture, replay, export, daemon, diagnostics |
| `/api` | REST + WebSocket API: endpoints, auth, streaming, SDKs |
| `/wasm` | WASM build, browser bundle, edge inference |
| `/mmwave` | TI IWR mmWave radar integration and point-cloud overlay |
| `/witness-verify` | Cryptographic event attestation and audit log export |

## Key concepts

**CSI (Channel State Information)** — Per-subcarrier amplitude and phase snapshots of the WiFi channel. Human movement perturbs multipath components, making CSI a sensitive motion sensor.

**ESP32 CSI mode** — RuView patches the ESP-IDF `esp_wifi` driver to stream raw CSI frames over USB/UART at up to 100 packets/s per node.

**Pipeline stages** — Raw CSI → preprocessing (outlier removal, Hampel filter, phase sanitisation) → feature extraction (Doppler, range, angle) → inference (on-device WASM or host Python) → event emission (MQTT / WebSocket / file).

**Multistatic** — Multiple TX/RX node pairs whose signals are coherently combined. Increases spatial resolution and reduces dead zones.

## Configuration overview

RuView is configured through `ruview.yaml` (or `ruview.json`). Top-level keys:

```yaml
hardware:
  nodes: []           # list of node definitions (id, role, ip/port, antenna_positions)
  channel: 6          # WiFi channel (1–13, 36–165)
  bandwidth: 40       # MHz (20 / 40 / 80)

pipeline:
  profile: presence   # presence | vitals | pose | sleep | mat | custom
  window_ms: 500      # sliding window size
  stride_ms: 100      # window stride

thresholds:
  motion_db: -65      # dB threshold for motion trigger
  presence_score: 0.7 # classifier confidence cutoff

output:
  mqtt:
    broker: localhost
    topic: ruview/events
  websocket:
    port: 8765
  file:
    path: ./captures/
```

## Environment setup

```bash
# Python environment
python -m venv .venv && source .venv/bin/activate
pip install ruview

# Flash firmware (requires esptool)
ruview flash --port /dev/ttyUSB0 --chip esp32s3

# Start capture daemon
ruview daemon --config ruview.yaml
```

## Support

- Source: https://github.com/ruvnet/RuView
- Issues: https://github.com/ruvnet/RuView/issues
