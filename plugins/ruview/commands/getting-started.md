---
description: "Onboarding walkthrough: install dependencies, flash firmware, first capture, verify the full pipeline end-to-end"
---

Guide the user through their first end-to-end RuView experience. Follow these steps in order, pausing to confirm each before continuing.

## Step 1 — Prerequisites check

Ask the user to confirm:
- [ ] Python 3.10+ installed (`python --version`)
- [ ] At least one ESP32 or ESP32-S3 board available
- [ ] USB cable (data-capable, not charge-only)
- [ ] Git installed

If anything is missing, provide the installation command for their OS before continuing.

## Step 2 — Install RuView

```bash
python -m venv .venv
source .venv/bin/activate       # Windows: .venv\Scripts\activate
pip install ruview
ruview --version                 # confirm install succeeded
```

## Step 3 — Flash firmware

```bash
# List connected serial ports
ruview ports

# Flash (replace /dev/ttyUSB0 with the port shown above)
ruview flash --port /dev/ttyUSB0 --chip esp32s3
```

For ESP32 (classic) use `--chip esp32`. The flash takes ~30 s. The board reboots automatically when done.

## Step 4 — Create a minimal config

```bash
ruview init --output ruview.yaml
```

This generates a starter `ruview.yaml`. Open it and set:
- `hardware.nodes[0].port` to the serial port from step 3
- `pipeline.profile` to `presence` for the first test

## Step 5 — First capture

```bash
ruview capture --config ruview.yaml --duration 10 --output first_capture.csv
```

Walk in front of the device while it captures. The terminal should show live packet counts.

## Step 6 — Verify the output

```bash
ruview inspect first_capture.csv --plot
```

A presence-score time series should spike when motion was detected. If the plot is flat or empty, run `/hardware-setup` to diagnose the hardware.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| `No module named ruview` | venv not activated | `source .venv/bin/activate` |
| `Port not found` | Wrong port / driver missing | Run `ruview ports`; install CP210x or CH340 driver |
| `Flash failed` | Board in download mode needed | Hold BOOT, press RESET, release BOOT, retry flash |
| Flat output | Antenna too far or wrong channel | Move to <5 m; set `hardware.channel` to match your AP |

After completing these steps, suggest the user try `/sense-presence` for a live occupancy demo.
