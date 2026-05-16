---
description: "Advanced multistatic sensing: multi-node time-sync, coherent combining, MIMO sensing"
---

Guide the user through a multistatic deployment. This is an advanced topic — confirm the user has ≥ 2 nodes already working in basic mode before proceeding.

## Multistatic vs monostatic

| Mode | Nodes | TX/RX pairs | Benefit |
|---|---|---|---|
| Monostatic | 1 (tx_rx) | 1 | Simple setup |
| Bistatic | 2 | 1 | Longer baseline, eliminates self-interference zone |
| Multistatic | ≥ 3 | N×M | Full spatial coverage, coherent combining gain |

Coherent multistatic combining adds ~3 dB SNR per doubling of RX nodes, significantly extending range and resolving dead zones.

## Time synchronisation

All nodes must share a common clock reference. RuView supports two methods:

### Method A — GPS PPS (highest accuracy, ±50 ns)
Connect a GPS module's PPS signal to GPIO4 on each ESP32. Set:
```yaml
hardware:
  time_sync: gps_pps
  pps_gpio: 4
```

### Method B — NTP + software compensation (practical, ±1 ms)
All nodes connect to the same NTP server:
```yaml
hardware:
  time_sync: ntp
  ntp_server: pool.ntp.org
```
RuView applies a software Kalman filter to compensate residual clock drift between nodes.

## MIMO configuration

For MIMO sensing, use separate TX and RX nodes on different frequency offsets:

```yaml
hardware:
  nodes:
    - id: tx-0
      role: tx_only
      port: /dev/ttyUSB0
      antenna_positions: { tx: [0, 0, 1.5] }
      freq_offset_khz: 0
    - id: rx-0
      role: rx_only
      port: /dev/ttyUSB1
      antenna_positions: { rx: [5, 0, 1.5] }
    - id: rx-1
      role: rx_only
      port: /dev/ttyUSB2
      antenna_positions: { rx: [2.5, 4, 1.5] }
    - id: rx-2
      role: rx_only
      port: /dev/ttyUSB3
      antenna_positions: { rx: [5, 4, 1.5] }
```

## Coherent combining

Enable in the pipeline:
```yaml
pipeline:
  multistatic:
    coherent_combine: true
    combine_method: mrc       # mrc (Maximum Ratio Combining) | eqc | custom
    node_weights: auto        # auto | [0.4, 0.3, 0.3] for manual weights
```

`mrc` weights each RX node's contribution by its SNR — the highest-SNR nodes dominate automatically.

## Running and monitoring sync quality

```bash
ruview daemon --config ruview.yaml

# In another terminal, monitor node sync status
ruview diag multistatic --config ruview.yaml
```

Output:
```
Node       Role    Clock offset (ms)  Packet rate  SNR (dB)
tx-0       TX      0.00 (reference)   100 pkt/s    —
rx-0       RX      +0.12              99 pkt/s     14.2
rx-1       RX      -0.08              100 pkt/s    11.7
rx-2       RX      +0.21              98 pkt/s     9.3
```

Clock offsets > 2 ms degrade coherent combining — switch to GPS PPS if NTP cannot achieve better.

## Spatial coverage map

```bash
ruview map --config ruview.yaml --output coverage.html
```

Renders an interactive HTML heatmap of estimated SNR across the sensing area, based on node positions and antenna patterns.
