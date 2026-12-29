---
name: no-analytics
description: "The owner asked for no analytics or tracking, so Newly analytics init is removed on purpose"
metadata:
  node_type: memory
  type: project
  originSessionId: f1e78c0b-1a34-4734-81f9-ed343ca4e4be
  modified: 2026-12-29T04:05:33.507Z
---

The owner's spec for Gym Buddy Stamps says: store everything on the device, no accounts, ads or tracking, and the app must work fully offline.

**Why:** It is a privacy promise to the app's users (beginners and adults 50+).

**How to apply:** Do not re-add the Newly analytics init in src/app/_layout.tsx, and do not add any backend or third-party SDK that sends data off the device unless the owner explicitly asks.
