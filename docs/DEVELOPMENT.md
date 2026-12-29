# Development & maintenance

[← Project overview](../README.md)

## Repository map

```text
xmas/
├── index.html             Main application, styles and interactive logic
├── sleigh.js              Procedural WebGL sleigh experience
├── manifest.webmanifest   Web app metadata
├── OneSignalSDKWorker.js  Push service worker
├── .nojekyll              Static hosting configuration
├── og.jpg                 Social preview artwork
├── icon-*.png             Web app icons
├── README.md              Project overview
└── docs/
    ├── ARCHITECTURE.md
    ├── GAME_MECHANICS.md
    └── DEVELOPMENT.md
```

## Working approach

The project is designed and maintained by Shanety with AI-assisted implementation and maintenance. The existing implementation uses static assets and browser JavaScript; this document does not introduce a new framework, package manager or build requirement.

1. Read the current source and identify the feature's dependencies.
2. Keep changes scoped to the requested behaviour or interface.
3. Develop in an isolated workspace or development branch.
4. Review the relevant user experience, language variants and mobile behaviour.
5. Use simulated records or a disconnected preview for testing.
6. Synchronise with the current main branch before an authorised release.
7. Verify the resulting deployment and avoid changing live participant records during tests.

Public documentation is not permission to operate production services.

## Suggested regression checklist

| Scenario | Expected behaviour to verify |
| :--- | :--- |
| Language switching | All four supported languages remain selectable and labels stay readable. |
| Mobile layout | Navigation and overlays remain usable on narrow screens. |
| Regular and seasonal gifts | Each flow applies its own eligibility rules. |
| Repeated gift types | Multiple received gifts can be matched to separate openings. |
| Delayed shared records | Pending events are handled without misleading success claims. |
| Mini-game | Score and interface behaviour remain consistent after reopening. |
| Visitor experience | Public browsing does not grant personalised participation. |
| Notification isolation | Test interactions do not send real push or in-app notifications. |

This is a suggested checklist, not a report of completed automated tests. No test framework is claimed.

## Current limitations and future improvements

* The application concentrates many features in a single HTML file; future refactoring should be deliberate and regression-tested.
* The shared event model can contain delays or retry duplicates, so activity statistics require careful interpretation.
* Stronger transaction identifiers, server-authoritative enforcement and reproducible tests would improve robustness if the product grows beyond its seasonal scope.
* Real interface captures and final engagement analysis can be added after the season.

No production endpoints, private records, invitation codes, credentials or operational secrets are reproduced in this documentation.

