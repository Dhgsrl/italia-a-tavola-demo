---
description: "RuView CLI reference: capture, replay, export, daemon, diagnostics, and all global flags"
---

Provide a comprehensive reference for the `ruview` CLI. When the user asks about a specific subcommand, give the full flag reference for that subcommand.

## Global flags

```
ruview [global flags] <command> [command flags]

  --config, -c   Path to ruview.yaml (default: ./ruview.yaml)
  --log-level    debug | info | warn | error (default: info)
  --no-color     Disable ANSI colour output
  --json         Output all log lines as JSON
  --version      Print version and exit
  --help, -h     Show help
```

## Commands

### `ruview daemon`
Start the sensing daemon. Reads config, opens serial ports, and begins emitting events.
```
  --config    Config file path
  --pid       Write PID to this file (for process management)
  --no-fork   Run in foreground (default)
```

### `ruview capture`
Record a raw CSI session to file.
```
  --config        Config file
  --duration      Seconds to capture (0 = infinite, Ctrl+C to stop)
  --output, -o    Output CSV file path
  --label         Activity label to embed in the file (for training)
  --tag           Arbitrary tag string for session metadata
  --compress      Gzip output file
```

### `ruview replay`
Replay a previously captured CSV file through the pipeline.
```
  --input, -i     Input CSV file
  --config        Config file (uses pipeline settings)
  --speed         Playback speed multiplier (default: 1.0)
  --output        Write processed events to file instead of WebSocket
  --no-output     Suppress event output (dry run)
```

### `ruview inspect`
Summarise or visualise a capture file.
```
  --input, -i     Input CSV file or directory
  --plot          Render a terminal plot (requires plotext)
  --stats         Print per-channel statistics
  --summary       Print session metadata only
  --format        text | json | csv
```

### `ruview export`
Export events or processed data from a capture.
```
  --input, -i     Input CSV file
  --type          raw | events | sleep-stages | tracks | vitals
  --format        json | csv | parquet
  --output, -o    Output file path
  --start         ISO timestamp to filter from
  --end           ISO timestamp to filter to
```

### `ruview flash`
Flash RuView firmware to an ESP32 board.
```
  --port          Serial port (e.g. /dev/ttyUSB0)
  --chip          esp32 | esp32s3
  --baud          Flash baud rate (default: 921600)
  --firmware      Path to custom firmware binary (uses bundled if omitted)
  --no-erase      Skip full flash erase (faster but may leave old config)
```

### `ruview ports`
List available serial ports and identify RuView-compatible devices.

### `ruview diag`
Run diagnostics on connected nodes.
```
  --port          Test a specific port
  --all           Test all ports in config
  --multistatic   Show clock sync and packet rate for all nodes
```

### `ruview calibrate`
Calibrate channel and noise floor.
```
  --port          Serial port
  --scan-channels Scan all 2.4 GHz channels and report noise
  --apply         Write recommended channel to config
  --config        Config file to update
```

### `ruview config`
Config file utilities.
```
  validate        Validate config against schema
  reload          Signal daemon to reload config (sends SIGHUP)
  show            Pretty-print the effective config (with defaults filled in)
```

### `ruview train`
Train a custom model (see `/train-model` for the full training workflow).

### `ruview evaluate`
Evaluate a model against a feature set.

### `ruview report`
Generate HTML reports (`sleep`, `dwell`, `vitals`).

### `ruview map`
Generate a coverage heatmap HTML file.

### `ruview label-review`
Browser UI for reviewing auto-generated training labels.

### `ruview monitor`
Live terminal UI for monitoring events.
```
  vitals          Show live vital-signs waveforms
  presence        Show zone occupancy grid
  tracks          Show live trajectory map
```

### `ruview init`
Generate a starter `ruview.yaml`.
```
  --output, -o    Output path (default: ./ruview.yaml)
  --profile       Preset profile to base the config on
```
