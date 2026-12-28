---
name: no-analytics
description: The owner asked for no analytics or tracking, so Newly analytics init is removed on purpose
metadata:
  type: project
---
The owner's privacy spec says: no accounts, cloud database, ads, analytics or tracking. All data and photos stay on the device.

**Why:** The app holds private care information about vulnerable people.

**How to apply:** Do not re-add the Newly analytics init in src/app/_layout.tsx, and do not add any backend or third-party SDK that sends data off the device unless the owner explicitly asks.
