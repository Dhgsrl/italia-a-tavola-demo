---
description: "Camera-supervised training: synchronise video frames with CSI captures for automatic ground-truth labels"
---

Guide the user through camera-supervised training, which automates the labelling step by using a camera as a ground-truth source. Ask if they have a USB webcam or IP camera available before proceeding.

## How it works

1. A camera records the same scene as the RuView node during data collection.
2. A pose-estimation model (MediaPipe or OpenPose) extracts skeleton keypoints from each video frame.
3. Keypoints are mapped to activity classes automatically (e.g., "person prone" → `lying`).
4. Timestamps are used to align video labels with CSI windows.
5. The aligned dataset is fed to the standard training pipeline.

No camera footage is stored permanently — only the derived labels are kept.

## Supported camera types

| Camera | Interface | Notes |
|---|---|---|
| USB webcam | `--camera usb:0` | Any V4L2 device; 30 fps recommended |
| RTSP IP camera | `--camera rtsp://...` | Requires FFmpeg |
| File (pre-recorded) | `--camera file:video.mp4` | For offline labelling |

## Step 1 — Synchronised capture

```bash
ruview capture-supervised \
  --config ruview.yaml \
  --camera usb:0 \
  --duration 600 \
  --output ./supervised_data/session_01/
```

This creates:
```
supervised_data/session_01/
├── csi.csv          # raw CSI frames with timestamps
├── video.mp4        # camera recording (deleted after labelling by default)
└── labels.csv       # auto-generated per-frame labels
```

To keep the video: add `--keep-video`.

## Step 2 — Review auto-labels

```bash
ruview label-review \
  --input ./supervised_data/session_01/ \
  --ui
```

Opens a browser UI showing the video alongside the auto-assigned labels. Use it to correct any misclassifications before training.

## Step 3 — Feature extraction

Same as camera-free:
```bash
ruview preprocess \
  --input ./supervised_data/ \
  --output ./features_supervised/ \
  --config ruview.yaml
```

## Step 4 — Train

```bash
ruview train \
  --features ./features_supervised/ \
  --model-type classifier \
  --output ./models/supervised_model.onnx \
  --epochs 80
```

## Step 5 — Evaluate and deploy

Same steps as in `/train-model` (evaluate → update config → restart daemon).

## Privacy notes

- The camera is used only during the training data-collection session.
- By default, `video.mp4` is deleted after `labels.csv` is generated.
- No video data is transmitted to any server. All processing runs locally.
- If deploying in a shared space, inform occupants that a camera will be used temporarily for training purposes.
