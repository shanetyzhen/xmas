# Architecture

[← Project overview](../README.md)

Xmas World is a mobile-first seasonal web experience hosted on GitHub Pages. Its application code is deliberately concentrated in `index.html`, with the procedural sleigh experience in `sleigh.js`. Shared activity is recorded outside the static site.

## System overview

```mermaid
flowchart LR
    U["Browser / PWA"] <--> I["Interface and game logic"]
    I <--> L["Local state"]
    I --> Q["Outgoing event queue"]
    Q --> F["Google Forms"]
    F --> S["Google Sheets"]
    S --> R["Shared read model"]
    R --> I
    S --> A["Apps Script"]
    A --> I
    A --> N["OneSignal"]
    N -. "Optional push" .-> U
```

| Layer | Responsibility |
| :--- | :--- |
| Presentation | HTML, CSS and JavaScript render the world, room, overlays and navigation. |
| Local state | Browser storage remembers preferences and selected interaction state. |
| Event recording | The client sends events to a form-backed shared data system. |
| Reconciliation | Shared records and local pending events are matched as fresh data arrives. |
| Automation | Apps Script supports selected live data and notification workflows. |
| Graphics | WebGL-based sleigh scene, generated geometry and animation in a separate script. |
| Hosting | GitHub Pages delivers the static site and web app assets. |

## Event lifecycle

1. The user initiates an action in the interface.
2. Eligible gift and opening events can be retained locally before transmission.
3. Shared records are read back and matched against pending events.
4. Missing eligible events can be retried; matched events are settled.
5. The interface refreshes its local view of the shared state.

Relevant implementation: `syncLive()`, `outSend()`, `outMatch()`, `outCheck()` and `earlySettle()` in [index.html](../index.html).

Shared records can arrive late, and retry traffic can produce duplicate log rows. This architecture is lightweight and suitable for the project's seasonal scope; it is not a claim of exactly-once delivery or transaction-level consistency.

## Localisation

The interface supports Traditional Chinese, English, French and Japanese. Language selection is persisted locally where available. For example, this is the existing language setter, reformatted for readability:

```javascript
function setLang(l) {
  if (!LANGS.includes(l)) return;
  ELANG = l;
  try {
    localStorage.setItem("xv26-lang", l);
  } catch (e) {}
}
```

See `setLang()` and `curLang()` in [index.html](../index.html).

## Procedural graphics

[sleigh.js](../sleigh.js) builds geometry in JavaScript and renders the sleigh experience using WebGL. The source includes reusable geometry functions such as `mesh()`, `tube()` and `lathe()`, plus scene construction and animation functions.

| Function | Purpose |
| :--- | :--- |
| `mesh()` | Construct mesh geometry from component fields. |
| `tube()` | Generate a tube around a sampled spatial path. |
| `lathe()` | Generate surfaces of revolution from a profile. |
| `sleighRide()` | Coordinate the sleigh experience. |

## Scope

This document describes the implementation at the December 2026 snapshot. It deliberately omits service endpoints, credentials, invitation codes, private identifiers and production data. A static deployment and client-side checks should not be mistaken for a fully server-authoritative authentication or transaction system.

