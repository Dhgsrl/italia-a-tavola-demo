---
description: "Human presence detection: zone definition, occupancy events, false-positive tuning"
---

Help the user set up and tune presence detection. Ask for the room size and number of zones they want to monitor before proceeding.

## What presence detection does

RuView presence detection works by:
1. Computing per-subcarrier Doppler power from consecutive CSI frames.
2. Feeding a sliding window of Doppler features to a lightweight binary classifier.
3. Emitting `presence=true` / `presence=false` events with confidence score and zone ID.

Typical accuracy: >95% at 2–4 m range, >90% at 4–7 m, degrades beyond 7 m.

## Quick start

```yaml
# ruview.yaml
pipeline:
  profile: presence
  window_ms: 500
  stride_ms: 100

thresholds:
  motion_db: -65
  presence_score: 0.70
```

```bash
ruview daemon --config ruview.yaml
```

Events appear on the WebSocket stream (`ws://localhost:8765`) as:
```json
{ "type": "presence", "zone": "zone-0", "present": true, "score": 0.91, "ts": 1716800000.123 }
```

## Defining zones

Zones map physical areas to named regions in the config:

```yaml
zones:
  - id: zone-living
    label: "Living Room"
    bounds: { x: [0, 4], y: [0, 3] }   # metres from room origin
  - id: zone-kitchen
    label: "Kitchen"
    bounds: { x: [4, 7], y: [0, 3] }
```

Zone assignment requires ≥ 2 nodes (for angle-of-arrival). With a single node, only whole-room presence is available.

## Tuning false positives

| Symptom | Cause | Fix |
|---|---|---|
| Triggers from pet / fan | Low `motion_db` threshold | Raise `motion_db` from -65 to -60 |
| Misses slow-moving person | High `presence_score` cutoff | Lower `presence_score` from 0.70 to 0.60 |
| Rapid on/off flicker | Window too short | Increase `window_ms` to 1000 |
| Slow to clear after leave | Long hysteresis | Add `hysteresis_off_s: 5` under `thresholds` |

```yaml
thresholds:
  motion_db: -60
  presence_score: 0.65
  hysteresis_on_s: 0.5    # seconds before emitting present=true
  hysteresis_off_s: 10    # seconds before emitting present=false
```

## Consuming presence events

**MQTT:**
```bash
mosquitto_sub -t "ruview/events/presence/#" -v
```

**Python WebSocket client:**
```python
import asyncio, websockets, json

async def listen():
    async with websockets.connect("ws://localhost:8765") as ws:
        async for msg in ws:
            ev = json.loads(msg)
            if ev["type"] == "presence":
                print(ev["zone"], "→", "IN" if ev["present"] else "OUT")

asyncio.run(listen())
```

## Recording a baseline

Before tuning, record 5 minutes of empty-room data:
```bash
ruview capture --config ruview.yaml --duration 300 --tag empty --output baseline.csv
```
Use this to set `motion_db` just above the 99th-percentile noise floor shown by `ruview inspect baseline.csv --stats`.
