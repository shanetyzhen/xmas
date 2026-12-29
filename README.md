<p align="center">
  <img src="og.jpg" alt="Xmas World 2026 — a luminous Christmas tree in a snow globe" width="100%">
</p>

<h1 align="center">Xmas World 2026</h1>

<p align="center"><em>A little world for the people who make the year meaningful.</em></p>

<p align="center">
  <a href="https://shanetyzhen.github.io/xmas/"><strong>Explore the live world ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="#the-experience">Discover the experience</a>
  &nbsp; · &nbsp;
  <a href="#how-it-works">How it works</a>
</p>

<p align="center">Independent design &amp; development · Interactive web experience · Four languages</p>

---

## About

**Xmas World** is a personal, seasonal web experience that extends the tradition of sending Christmas cards into a shared digital village. Each participant has their own character and a place in the world, where friends can exchange gifts, play, leave messages and return to discover new moments together.

The project brings together visual identity, interaction design, game mechanics and a lightweight shared data system. Rather than treating a greeting as a one-time message, Xmas World turns it into an experience that unfolds over time.

## The experience

| Village | Personal space |
| :--- | :--- |
| **Christmas Village** — explore a shared world of personalised characters and visit other villagers. | **My Room** — open gifts, discover interactions and revisit your collections. |
| **Gift Exchange** — send gifts and limited seasonal surprises to other villagers. | **Catch the Gifts** — play a mini-game and compare scores with friends. |
| **Message Tree** — leave messages in a shared space. | **Time Capsule & Year in Review** — preserve memories and reflect on the season. |

The experience also includes a daily quote, seasonal events, a gift collection, live updates and mobile-friendly navigation.

## Design approach

- **A shared sense of place.** A digital village gives each person a recognisable presence beyond a conventional profile or messaging thread.
- **Interaction as a reason to return.** Gift exchange, collecting, community milestones and small daily discoveries create opportunities to revisit the world.
- **A cohesive visual language.** A restrained ivory, charcoal and gold palette, luminous objects and subtle motion connect the different areas of the experience.
- **Personal rather than transactional.** The experience is designed around small gestures, anticipation and shared memories, not purchases.

## The world in numbers

<p align="center"><strong>2,716</strong> gift records &nbsp; · &nbsp; <strong>2,137</strong> gift-opening records</p>

*Snapshot of recorded events on 29 December 2026. These are aggregate log counts, not a count of unique users, and may include retried events.*

## How it works

```mermaid
flowchart LR
    A["Mobile or desktop browser"] <--> B["Xmas World<br/>HTML / CSS / JavaScript"]
    B --> C["Google Forms<br/>event logging"]
    C --> D["Google Sheets<br/>shared records"]
    D --> B
    D --> E["Apps Script"]
    E --> F["OneSignal"]
    F --> A
```

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| Interface | HTML, CSS, JavaScript | Visual identity, interactive scenes and game mechanics |
| Hosting | GitHub Pages | Static website deployment |
| Shared state | Google Forms & Google Sheets | Collect and synchronise interaction records |
| Automation | Google Apps Script | Process selected events and notifications |
| Notifications | OneSignal | Optional web push notifications |

### Repository structure

```text
xmas/
├── index.html            # Main experience
├── sleigh.js             # Sleigh interaction
├── manifest.webmanifest  # Home-screen web app metadata
├── OneSignalSDKWorker.js # Web push service worker
├── og.jpg                # Social preview artwork
└── README.md             # Project overview
```

## Languages & access

The experience supports Traditional Chinese, English, French and Japanese. The public site offers a visitor experience; personalised participation requires an existing invitation code. New character registration has closed for this season.

[Open Xmas World 2026](https://shanetyzhen.github.io/xmas/)

## Project notes

Xmas World is an independent personal project designed and maintained by **Shanety**, with AI-assisted development. The seasonal experience is actively maintained while friends continue to use it.

This repository overview intentionally does not reproduce private participant details, invitation codes, service credentials or individual interaction histories.

<p align="center">✦ &nbsp; Christmas is a place we make together. &nbsp; ✦</p>
