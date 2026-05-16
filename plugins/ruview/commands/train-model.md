---
description: "Camera-free model training: label CSI streams, run the training pipeline, and evaluate accuracy"
---

Guide the user through training a custom model without a camera. This relies on manual labelling of recorded CSI sessions.

## When to use camera-free training

- You want to adapt the bundled model to a specific environment (unusual room geometry, materials, furniture).
- You want to add a custom activity class (e.g., "cooking", "exercising") not in the base model.
- You cannot use cameras for privacy reasons.

## Step 1 — Record labelled sessions

Plan 3–5 sessions per class. Each session = one person performing the activity naturally for 3–5 minutes.

```bash
ruview capture --config ruview.yaml \
  --label sitting \
  --output ./training_data/sitting_01.csv

ruview capture --config ruview.yaml \
  --label walking \
  --output ./training_data/walking_01.csv
# ... repeat for each class
```

Aim for ≥ 15 minutes of labelled data per class across all sessions.

## Step 2 — Inspect the data

```bash
ruview inspect ./training_data/ --summary
```

Prints per-class sample counts, duration, and SNR statistics. Flag any sessions with SNR < 8 dB.

## Step 3 — Preprocess and extract features

```bash
ruview preprocess \
  --input ./training_data/ \
  --output ./features/ \
  --window-ms 300 \
  --stride-ms 50 \
  --config ruview.yaml
```

This runs the same preprocessing pipeline used during inference (Hampel filter, phase sanitisation, Doppler FFT).

## Step 4 — Train

```bash
ruview train \
  --features ./features/ \
  --model-type classifier \
  --output ./models/my_model.onnx \
  --epochs 50 \
  --val-split 0.2
```

Training progress is printed per epoch. Final model is saved as ONNX (compatible with both host inference and on-device WASM runtime).

## Step 5 — Evaluate

```bash
ruview evaluate \
  --model ./models/my_model.onnx \
  --features ./features/ \
  --report eval_report.html
```

The HTML report includes:
- Per-class precision / recall / F1
- Confusion matrix
- ROC curves (for binary classifiers)

## Step 6 — Deploy the model

```yaml
# ruview.yaml
pipeline:
  model: ./models/my_model.onnx   # replaces the bundled default
```

```bash
ruview config validate --config ruview.yaml
ruview daemon --config ruview.yaml
```

## Tips for better accuracy

- Record in the same room where the model will be deployed.
- Include "edge case" variations: different people, different clothes, different starting positions.
- Balance your classes — try to have similar total duration per class.
- If accuracy is below target, consider `/train-supervised` for automatic ground-truth labelling.
