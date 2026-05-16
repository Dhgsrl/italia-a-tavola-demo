---
description: "Coarse body-pose estimation using WiFi CSI phase and amplitude"
---

Help the user configure and interpret pose estimation. Note upfront that WiFi-based pose is coarse (standing / sitting / lying / walking / falling) — it does not produce skeleton keypoints like a camera system.

## Supported pose classes

| Class | Description |
|---|---|
| `standing` | Upright, stationary or slow sway |
| `sitting` | Seated at chair/desk height |
| `lying` | Horizontal (bed, sofa, floor) |
| `walking` | Active locomotion |
| `falling` | Rapid vertical drop event |
| `unknown` | Insufficient confidence |

## Config

```yaml
pipeline:
  profile: pose
  window_ms: 300
  stride_ms: 50

thresholds:
  pose_confidence: 0.60    # emit pose label only above this confidence
```

Pose classification uses the on-device ONNX runtime. The model is bundled with the firmware and runs locally — no cloud required.

## Running pose mode

```bash
ruview daemon --config ruview.yaml
```

Example event:
```json
{
  "type": "pose",
  "zone": "zone-0",
  "pose": "sitting",
  "confidence": 0.78,
  "range_m": 2.3,
  "angle_deg": 15.0,
  "ts": 1716800000.0
}
```

## Fall detection

Falling emits an additional high-priority alert:
```json
{
  "type": "fall_alert",
  "zone": "zone-living",
  "confidence": 0.92,
  "ts": 1716800000.0
}
```

Subscribe to `ruview/alerts/fall` on MQTT or listen for `type=fall_alert` on the WebSocket.

To test fall detection, have a person simulate a falling motion (controlled drop onto a sofa) — do not create a real fall risk.

## Multi-node pose

With ≥ 2 nodes, RuView fuses angle-of-arrival from both nodes to improve pose discrimination:

```yaml
hardware:
  nodes:
    - id: node-0
      role: tx_rx
      antenna_positions: { tx: [0, 0, 1.2], rx: [0, 0, 1.2] }
    - id: node-1
      role: rx_only
      antenna_positions: { rx: [3.0, 0, 1.2] }
```

Accuracy improvement with 2 nodes: ~8% on the standing/sitting/lying split.

## Limitations

- Pose of multiple simultaneous people is unreliable with < 3 nodes.
- Thick concrete walls between node and subject significantly degrade accuracy.
- Clothing and body size variability is handled by the bundled model's data augmentation, but extreme cases (bulky coats, wheelchairs) may misclassify.
- For higher accuracy, consider `/train-supervised` to fine-tune the model on your specific environment.
