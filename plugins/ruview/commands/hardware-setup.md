---
description: "ESP32 / ESP32-S3 wiring, firmware flash, channel calibration, and antenna placement guidelines"
---

Help the user set up RuView hardware correctly. Ask which board they have (ESP32, ESP32-S3, or a custom PCB) before proceeding.

## Supported hardware

| Board | Notes |
|---|---|
| ESP32-S3-DevKitC-1 | Recommended. Built-in antenna, USB-C, 2 cores |
| ESP32-DevKitC-V4 | Classic, stable CSI support, good range |
| ESP32-WROOM-32 | Module form-factor; needs carrier board |
| Custom / third-party | Must expose UART or native USB and use ESP-IDF ≥ 5.0 |

## Wiring (single-node setup)

For a minimal setup no external wiring is needed — the on-board PCB antenna is used. For improved range or directional sensing:

```
External antenna via U.FL connector:
  Board U.FL ──── coax ──── 2.4 GHz dipole (2–5 dBi)

Power:
  USB (5 V) → board → 3.3 V regulated on-board
  OR 3.3 V direct to 3V3 pin (max 500 mA)
```

Do **not** connect anything to GPIO0 during normal operation (used for BOOT mode).

## Firmware flash

```bash
# Install esptool if not already present
pip install esptool

# Identify the port
python -m esptool chip_id         # or: ruview ports

# Erase flash before first install
esptool.py --port /dev/ttyUSB0 erase_flash

# Flash RuView firmware
ruview flash --port /dev/ttyUSB0 --chip esp32s3 --baud 921600
```

For ESP32 (classic): `--chip esp32`.

## Antenna placement

Best results follow these rules:
1. **Line of sight** — no metal shelves, concrete walls, or appliances between node and sensing zone.
2. **Height** — mount 1.2–1.5 m above floor, antenna pointing toward the zone.
3. **Distance** — sensing range is 0.5–8 m depending on profile. Optimal is 2–4 m.
4. **Multi-node** — for MAT or multistatic, separate nodes by ≥ 1.5 m and avoid direct LOS between nodes (causes self-interference).

## Channel calibration

```bash
# Scan environment and recommend a quiet channel
ruview calibrate --port /dev/ttyUSB0 --scan-channels

# Apply recommended channel to config
ruview calibrate --port /dev/ttyUSB0 --apply --config ruview.yaml
```

Calibration takes ~60 s. It selects the 2.4 GHz channel with lowest ambient CSI variance (least existing WiFi traffic).

## Verifying hardware health

```bash
ruview diag --port /dev/ttyUSB0
```

Expected output:
```
[OK] Firmware: ruview-1.x.x
[OK] CSI mode: enabled
[OK] Packet rate: 95–100 pkt/s
[OK] RSSI: -45 dBm (good)
[WARN] Temperature: 52°C (acceptable, ensure ventilation)
```

If CSI mode shows `disabled`, the firmware flash was incomplete — repeat the flash step.
