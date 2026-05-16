---
description: "WASM build and browser deployment: bundle RuView inference for edge and browser use"
---

Guide the user through building and deploying the RuView inference pipeline as a WebAssembly module. This enables in-browser or edge (Cloudflare Workers, Deno Deploy, etc.) inference without a Python daemon.

## What the WASM build includes

- CSI preprocessing (Hampel filter, phase sanitisation, Doppler FFT)
- ONNX Runtime Web for model inference
- Event serialisation (JSON output)

It does **not** include serial port communication — CSI frames must be supplied externally (e.g., streamed from the ESP32 via WebSerial or fed from a file).

## Prerequisites

```bash
pip install ruview[wasm]     # adds wasm-pack and Emscripten toolchain helpers
```

Or install manually:
```bash
curl https://rustwasm.github.io/wasm-pack/installer/init.sh -sSf | sh
# Emscripten SDK: https://emscripten.org/docs/getting_started/downloads.html
```

## Building the WASM module

```bash
ruview wasm build \
  --model ./models/my_model.onnx \  # or omit to use bundled default
  --output ./dist/ruview-wasm/ \
  --target web                       # web | node | bundler | no-modules
```

Output:
```
dist/ruview-wasm/
├── ruview_bg.wasm
├── ruview.js
├── ruview.d.ts
└── package.json
```

## Embedding in a web app

```html
<script type="module">
  import init, { RuViewProcessor } from './ruview-wasm/ruview.js';

  await init();

  const processor = new RuViewProcessor({
    profile: 'presence',
    window_ms: 500,
    stride_ms: 100,
  });

  // Feed raw CSI frames (Uint8Array from WebSerial or WebSocket)
  function onCsiFrame(rawBytes) {
    const events = processor.process(rawBytes);
    for (const ev of events) {
      console.log(ev.type, ev.payload);
    }
  }
</script>
```

## Reading from ESP32 via WebSerial

```javascript
const port = await navigator.serial.requestPort();
await port.open({ baudRate: 921600 });

const reader = port.readable.getReader();
while (true) {
  const { value, done } = await reader.read();
  if (done) break;
  onCsiFrame(value);
}
```

WebSerial is supported in Chrome/Edge 89+. Not available in Firefox or Safari.

## Deploying to Cloudflare Workers

```bash
ruview wasm build --target no-modules --output ./dist/worker/
```

In your Worker:
```javascript
import wasm from './ruview_bg.wasm';
import { RuViewProcessor } from './ruview.js';

await initSync(wasm);

export default {
  async fetch(request) {
    // ... process incoming CSI frames from request body
  }
};
```

## Bundle size

| Build target | Wasm size | JS glue size |
|---|---|---|
| web (optimised) | ~1.2 MB | ~40 KB |
| web + ONNX runtime | ~3.8 MB | ~120 KB |
| Quantised model | ~0.9 MB | ~40 KB |

Use `--quantise` flag during `ruview wasm build` to reduce the bundled model size by ~4×, with ~2% accuracy drop.
