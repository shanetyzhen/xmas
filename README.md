<p align="center">
  <img src="og.jpg" alt="Xmas World 2026 project artwork" width="100%">
</p>

<h1 align="center">Xmas World 2026</h1>
<p align="center"><em>A little world for the people who make the year meaningful.</em></p>
<p align="center"><a href="https://shanetyzhen.github.io/xmas/"><strong>Explore the live experience ↗</strong></a></p>

## Overview

Xmas World turns a personal Christmas greeting into a shared digital village. Friends have their own characters and spaces to exchange gifts, play, leave messages and revisit memories throughout the season.

**My role:** Product design, visual identity, feature planning and live product operations, with AI-assisted development.

## Experience showcase

<p align="center">
  <img src="docs/gift-library.svg" alt="Eight original everyday gift icons from Xmas World, arranged as a collection" width="100%">
</p>

<sub>Original in-app vector artwork, rendered as a collection overview. No personal user data.</sub>

| Discover | Connect | Remember |
| :--- | :--- | :--- |
| Christmas Village | Gift Exchange | Year in Review |
| Personal Rooms | Message Tree | Time Capsule |
| Daily Quote | Catch the Gifts | Gift Collection |

The experience combines individual spaces with shared rituals: choosing gifts, leaving messages, playing and revisiting memories. The charcoal, ivory and gold palette carries across these interactions.

## The world in numbers

| Gift-send records | Gift-opening records | Distinct recipient IDs |
| :---: | :---: | :---: |
| **2,716** | **2,137** | **79** |

**634** gift-send records on Christmas Day, the highest daily volume recorded so far.

*Interim snapshot, 29 December 2026, 15:37 (UTC+8). Event counts may include retries; IDs do not necessarily represent unique individuals.*

## Product iteration: scratch card rewards

On 25 December, a prize mechanic was introduced to the existing scratch card gift.

**Share of all gift-send records**

| Before · 14–24 Dec | Launch day · 25 Dec | After · 26–28 Dec |
| :---: | :---: | :---: |
| **5.6%** | **14.7%** | **46.5%** |
| 48 / 859 | 93 / 634 | 485 / 1,044 |
| ▰ | ▰▰▰ | ▰▰▰▰▰▰▰▰▰ |

The scratch card became a much larger share of gift selection following the update. This is an observed association, not proof of causation: seasonal timing and other changes may also have influenced behaviour.

Other live iterations include mobile performance improvements, clearer gift eligibility, notification guidance, personalised activity reviews and visitor access.

## How it works

<p align="center">
  <img src="docs/gift-flow.svg" alt="Illustrated gift flow: choose, send, open" width="90%">
</p>

<sub>Animated explanation of the gift interaction using original in-app artwork. This is an illustration, not a screen recording.</sub>

```mermaid
flowchart LR
    B["Browser / PWA"] <--> L["Local state"]
    B --> F["Google Forms"]
    F --> S["Google Sheets"]
    S --> B
    S --> A["Apps Script"]
    A --> B
    A --> N["OneSignal"]
    N -. "Optional push" .-> B
```

| Technical highlight | Implementation |
| :--- | :--- |
| Shared data and event reconciliation | Local pending events, shared records and retry handling |
| Gift matching | Time-ordered, one-to-one matching of same-type gift openings |
| Procedural graphics | WebGL scene with generated meshes and animation |
| Localisation | Four-language interface and persisted preferences |

**Explore the code:** [Main application](index.html) · [Procedural sleigh](sleigh.js)

### Technical documentation

| Guide | What's inside |
| :--- | :--- |
| [Architecture](docs/ARCHITECTURE.md) | System diagram, event lifecycle, localisation and procedural graphics |
| [Game mechanics](docs/GAME_MECHANICS.md) | Eligibility, gift matching, code example and product iteration |
| [Development](docs/DEVELOPMENT.md) | Repository structure, maintenance workflow and regression checklist |

## Built with

| Layer | Technology |
| :--- | :--- |
| Interface | HTML, CSS, JavaScript |
| Hosting | GitHub Pages |
| Shared activity | Google Forms, Google Sheets |
| Automation | Google Apps Script |
| Optional web push | OneSignal |

**Four languages:** Traditional Chinese, English, French and Japanese.

Designed and maintained by **Shanety**. The seasonal experience is still active. A fuller case study, anonymised interface captures and final results are planned after the season.

<p align="center">✦ &nbsp; Christmas is a place we make together. &nbsp; ✦</p>

