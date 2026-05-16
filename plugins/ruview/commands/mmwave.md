---
description: "mmWave radar integration: TI IWR series configuration, point-cloud overlay with WiFi CSI"
---

Guide the user through integrating a Texas Instruments mmWave radar (IWR6843, IWR1843, or MMWAVEICBOOST) alongside RuView's WiFi CSI pipeline. Ask which IWR device they have before giving specific config.

## Why combine mmWave + WiFi CSI?

| Sensor | Strengths | Weaknesses |
|---|---|---|
| WiFi CSI | Whole-room coverage, no extra hardware, low power | Lower spatial resolution, sensitive to interference |
| mmWave radar | High spatial resolution (cm), direct range/velocity, unaffected by WiFi traffic | Narrow field of view (~120°), shorter range, extra cost |

Fusing both gives high-accuracy localisation across a wide area.

## Supported TI devices

| Device | Range | FoV | Interface |
|---|---|---|---|
| IWR6843ISK | 0.1–8 m | 120° AZ, 30° EL | USB / UART |
| IWR1843BOOST | 0.1–20 m | 120° AZ | USB / UART |
| AWR1843BOOST | 0.1–20 m | 120° AZ | USB / UART |

## Firmware and toolchain

Download TI mmWave SDK (≥ 3.5) from TI.com. Flash `xwr6843_mmw_demo` or `xwr18xx_mmw_demo` using Uniflash. Configure the UART data port at 921600 baud.

## RuView config for mmWave

```yaml
hardware:
  nodes:
    - id: wifi-0
      role: tx_rx
      port: /dev/ttyUSB0
      antenna_positions: { tx: [0,0,1.2], rx: [0,0,1.2] }
  mmwave:
    enabled: true
    device: iwr6843
    port: /dev/ttyUSB1       # data port
    config_port: /dev/ttyUSB2  # config/command port
    baud: 921600
    antenna_position: [2.0, 0.0, 1.5]   # metres, in the same coordinate frame as WiFi nodes
    profile_cfg: ./mmwave_profiles/iwr6843_presence.cfg

pipeline:
  fusion:
    enabled: true
    method: kalman           # kalman | weighted_average | learned
    mmwave_weight: 0.6       # weight of mmWave position vs WiFi (0–1)
```

## mmWave profile (.cfg)

A minimal profile for room-scale presence:
```
sensorStop
flushCfg
dfeDataOutputMode 1
channelCfg 15 7 0
adcCfg 2 1
adcbufCfg -1 0 1 1 1
profileCfg 0 60 329 7 57.14 0 0 70 1 256 5209 0 0 158
chirpCfg 0 0 0 0 0 0 0 1
chirpCfg 1 1 0 0 0 0 0 2
chirpCfg 2 2 0 0 0 0 0 4
frameCfg 0 2 16 0 100 1 0
lowPower 0 0
guiMonitor -1 1 1 0 0 0 1
cfarCfg -1 0 2 8 4 3 0 15 1
```

Adjust `frameCfg` rate (100 ms = 10 Hz) to match your use case.

## Fused point-cloud events

With fusion enabled, track events include both WiFi and mmWave contributions:
```json
{
  "type": "track",
  "track_id": "t-0",
  "pos": { "x": 1.9, "y": 2.1 },
  "pos_error_m": 0.15,
  "sources": ["wifi", "mmwave"],
  "mmwave_range_m": 2.3,
  "mmwave_velocity_ms": -0.2,
  "ts": 1716800000.0
}
```

## Visualising the fused output

```bash
ruview monitor tracks --config ruview.yaml --show-mmwave
```

Renders a 2D top-down map with WiFi coverage overlay and mmWave point clouds combined.
