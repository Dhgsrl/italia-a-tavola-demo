---
description: "RuView REST and WebSocket API: endpoints, authentication, streaming events, and SDK usage"
---

Provide the full API reference for RuView's HTTP and WebSocket interfaces. The daemon exposes both on the same port (default 8765).

## Authentication

Set a shared secret in config:
```yaml
output:
  websocket:
    port: 8765
    auth_token: YOUR_SECRET_TOKEN
  http:
    port: 8766
    auth_token: YOUR_SECRET_TOKEN
```

Pass the token as a header:
```
Authorization: Bearer YOUR_SECRET_TOKEN
```

Or as a query parameter: `?token=YOUR_SECRET_TOKEN` (WebSocket URL only).

If `auth_token` is empty, the API is unauthenticated (local development only).

## REST endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/v1/status` | Daemon health, uptime, connected nodes |
| GET | `/api/v1/config` | Current effective config (JSON) |
| PUT | `/api/v1/config` | Partial config update (reloads live) |
| GET | `/api/v1/events?limit=N&since=ISO` | Last N events from history buffer |
| GET | `/api/v1/zones` | Zone definitions |
| GET | `/api/v1/zones/{id}/state` | Current presence/count for a zone |
| GET | `/api/v1/tracks` | Active tracks (MAT mode) |
| GET | `/api/v1/vitals` | Latest vitals reading |
| POST | `/api/v1/capture/start` | Start a named capture session |
| POST | `/api/v1/capture/stop` | Stop capture |
| GET | `/api/v1/captures` | List capture files |
| GET | `/api/v1/captures/{file}` | Download capture CSV |
| DELETE | `/api/v1/captures/{file}` | Delete capture file |

## WebSocket streaming

Connect to `ws://host:8765/ws` (with auth header or `?token=` param).

### Subscribing to event types

After connecting, send a subscription message:
```json
{ "action": "subscribe", "types": ["presence", "vitals", "fall_alert", "track"] }
```

To subscribe to all events: `"types": ["*"]`.

### Event envelope

All events share this outer structure:
```json
{
  "type": "presence",
  "ts": 1716800000.123,
  "node": "node-0",
  "zone": "zone-living",
  "payload": { ... }
}
```

### Keepalive

The server sends a ping frame every 30 s. Respond with pong or the connection is closed after 60 s.

## Python SDK

```python
from ruview import RuViewClient

client = RuViewClient("http://localhost:8766", token="YOUR_SECRET_TOKEN")

# REST
status = client.status()
print(status["uptime_s"])

# WebSocket streaming
async for event in client.stream(types=["presence", "vitals"]):
    print(event)
```

Install: `pip install ruview[sdk]`

## JavaScript / TypeScript SDK

```typescript
import { RuViewClient } from "@ruview/sdk";

const client = new RuViewClient({ url: "ws://localhost:8765", token: "..." });

client.on("presence", (ev) => {
  console.log(ev.zone, ev.payload.present);
});

await client.connect();
```

Install: `npm install @ruview/sdk`

## Rate limits

The REST history endpoint is limited to 10 req/s per client IP. The WebSocket stream has no rate limit but buffers up to 1000 events before dropping oldest.
