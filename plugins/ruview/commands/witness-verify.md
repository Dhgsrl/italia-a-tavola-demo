---
description: "Witness verification: cryptographic event attestation and audit log export"
---

Guide the user through RuView's witness verification system, which creates a tamper-evident audit trail of sensing events. Useful for security, compliance, or evidentiary applications.

## What witness verification provides

- **Event signing** — each event is HMAC-SHA256 signed with a local key.
- **Merkle chaining** — events are chained into a hash tree; any tampering invalidates the chain.
- **Checkpoint anchoring** — periodic Merkle roots can be published to an external log (e-mail, REST endpoint, or a blockchain anchor service) for independent verification.
- **Audit log export** — signed logs can be exported and verified by a third party without access to the private key.

## Enabling witness verification

```yaml
witness:
  enabled: true
  key_file: ./keys/witness.key      # created automatically on first run if absent
  chain_file: ./logs/witness.chain  # append-only event chain
  checkpoint_interval_s: 3600       # publish a Merkle root every hour
  checkpoint_sinks:
    - type: file
      path: ./logs/checkpoints.jsonl
    - type: http
      url: https://your-audit-server/api/checkpoint
      headers:
        Authorization: Bearer YOUR_TOKEN
```

## Key management

```bash
# Generate a new witness key pair
ruview witness keygen --output ./keys/witness.key

# Show the public key fingerprint (share this with verifiers)
ruview witness pubkey --key ./keys/witness.key
```

Store `witness.key` securely. If it is lost, historical events cannot be re-verified. If it is compromised, rotate it with `ruview witness rotate`.

## Event structure with attestation

```json
{
  "type": "presence",
  "zone": "zone-entrance",
  "payload": { "present": true, "score": 0.94 },
  "ts": 1716800000.123,
  "seq": 42817,
  "prev_hash": "a3f8c2...",
  "hash": "7b19d4...",
  "sig": "3045022100..."
}
```

- `seq` — monotonically increasing sequence number.
- `prev_hash` — SHA-256 of the previous event (chain link).
- `hash` — SHA-256 of this event's canonical JSON (excluding `sig`).
- `sig` — ECDSA-P256 signature over `hash`, using the witness key.

## Verifying a log

```bash
ruview witness verify \
  --chain ./logs/witness.chain \
  --key ./keys/witness.key \
  --start "2026-05-16T00:00:00Z" \
  --end   "2026-05-16T23:59:59Z"
```

Output:
```
Verifying 14,832 events...
Chain integrity: OK
Signatures:      OK (14,832 / 14,832 valid)
Checkpoints:     3 anchored
Gaps detected:   0
```

Any `FAIL` lines indicate the event was modified after signing.

## Exporting an audit log

```bash
ruview witness export \
  --chain ./logs/witness.chain \
  --key ./keys/witness.key \
  --format json \
  --output audit_export.json
```

The export includes the public key, event chain, and all checkpoint hashes. Provide this file to an auditor; they can verify it independently using:

```bash
ruview witness verify --export audit_export.json --no-key
```

(Signature verification uses the embedded public key.)

## Checkpoint anchoring to external services

For highest assurance, anchor checkpoints to an immutable external log:
- **Email** — configure `type: email` to send the Merkle root to a timestamped inbox.
- **Blockchain** — use `type: http` with an OpenTimestamps or similar API.
- **Notary service** — export checkpoints periodically and have them notarised.

The checkpoint root alone (without the full chain) is sufficient to prove that a specific event existed at a specific time.
