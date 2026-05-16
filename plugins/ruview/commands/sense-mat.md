---
description: "Multi-Antenna Tracking (MAT): people counting, trajectory estimation, dwell time"
---

Help the user set up Multi-Antenna Tracking. Confirm upfront that MAT requires ≥ 2 nodes for reliable people counting and trajectories.

## What MAT provides

- **People count** — number of moving individuals in the sensing area (0–6 typical).
- **Trajectories** — (x, y) position estimates at 5–10 Hz update rate.
- **Dwell time** — how long each tracked target stayed in each zone.
- **Entry / exit events** — when a target crosses a zone boundary.

## Minimum hardware for MAT

| Nodes | Capability |
|---|---|
| 1 node | Motion detection only; no count or position |
| 2 nodes | Count 1–3 people; coarse position (±0.5 m) |
| 3 nodes | Count 1–6 people; good position (±0.3 m) |
| 4+ nodes | Best coverage; track beyond line-of-sight |

## Config

```yaml
hardware:
  nodes:
    - { id: node-0, role: tx_rx, port: /dev/ttyUSB0, antenna_positions: { tx: [0,0,1.2], rx: [0,0,1.2] } }
    - { id: node-1, role: rx_only, port: /dev/ttyUSB1, antenna_positions: { rx: [4,0,1.2] } }
    - { id: node-2, role: rx_only, port: /dev/ttyUSB2, antenna_positions: { rx: [2,3,1.2] } }

pipeline:
  profile: mat
  window_ms: 200
  stride_ms: 50

mat:
  max_targets: 6
  min_track_frames: 5      # frames before a track is reported as confirmed
  max_miss_frames: 10      # frames before a lost track is dropped
```

## Running MAT

```bash
ruview daemon --config ruview.yaml
```

Example track event:
```json
{
  "type": "track",
  "track_id": "t-3",
  "state": "active",
  "pos": { "x": 2.1, "y": 1.4 },
  "velocity": { "vx": 0.3, "vy": -0.1 },
  "zone": "zone-living",
  "dwell_s": 42.0,
  "ts": 1716800000.0
}
```

`state` is `active`, `lost`, or `terminated`.

## Zone dwell time reports

```bash
ruview report dwell \
  --input ./captures/mat_session.csv \
  --zones ruview.yaml \
  --output dwell_report.csv
```

Output columns: `zone_id`, `track_id`, `entry_ts`, `exit_ts`, `dwell_s`.

## Entry / exit alerts

```yaml
zones:
  - id: zone-door
    label: "Entrance"
    bounds: { x: [-0.3, 0.3], y: [0, 1] }
    alerts:
      entry: true
      exit: true
```

Alerts appear as `type: zone_entry` / `type: zone_exit` events on the stream.

## Accuracy notes

Position accuracy depends on geometry. Spread nodes around the perimeter of the area rather than clustering them. A roughly triangular arrangement of 3 nodes over a 4×4 m area gives ~0.3 m RMS position error.
