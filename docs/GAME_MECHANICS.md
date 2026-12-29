# Game mechanics

[← Project overview](../README.md)

## Interaction model

The world combines asynchronous social interaction with daily activities and a personal collection. Its main loops are gift exchange, opening gifts, mini-game participation, seasonal rewards and shared messages.

## Gift eligibility

Regular and seasonal gifts use separate eligibility paths. The regular flow checks daily send rules and relevant waiting conditions; seasonal gifts check their own date and recipient conditions. See `sendGift()`, `sentToday()`, `giftWait()` and the limited-gift helpers in [index.html](../index.html).

Keeping these rules distinct avoids the normal-gift limit unintentionally blocking an eligible seasonal gift.

## Matching gifts to openings

A participant can receive the same gift type more than once. The code therefore matches individual records in time order, rather than treating a gift type as a single boolean.

```mermaid
flowchart TD
    A["Gift records for recipient"] --> C["Sort by time"]
    B["Opening records for recipient"] --> C
    C --> D["For each opening, find earliest unused eligible gift of same type"]
    D --> E["Mark matching gift as used"]
    E --> F["Opened gift set"]
```

The following is the actual core of `openedOf()`, reformatted and excerpted from [index.html](../index.html). Variables contain runtime records, not real participant data.

```javascript
const gs = giftsTo(id)
  .map(g => ({ g, t: gDate(g.t).getTime() }))
  .sort((a, b) => a.t - b.t);
const used = new Set();

opensOf(id).slice().sort((a, b) => a.t - b.t).forEach(o => {
  const x = gs.find(x =>
    !used.has(x) && x.g.type === o.type && x.t <= o.t + 12e4
  );
  if (x) {
    used.add(x);
    s.add(gKey(x.g));
  }
});
```

The excerpt is not a standalone function; the surrounding implementation initializes the result set and handles the current user's local state. The matching window tolerates differences in event timing. This is an approximate record-matching method, not a globally unique transaction identifier.

## Delivery and retry behaviour

Eligible outgoing events are retained locally, compared with shared records and retried when necessary. This supports interrupted network sessions and delayed shared-record visibility. It does not guarantee that every action succeeds or that the log is duplicate-free.

## Mini-game and collectibles

The gift-catching game has its own game state and score presentation. Relevant functions include `openGame()`, `gDayBoard()` and `gHist()` in [index.html](../index.html). Collections and opening interactions sit alongside the village's social features.

## Product iteration: scratch card rewards

The public update history records a prize mechanic introduced on 25 December 2026. The proportion of gift-send records for scratch cards rose from **5.6%** (14–24 December) to **46.5%** (26–28 December). On launch day it was **14.7%**.

These are aggregate logged events, not unique people or exposure-adjusted conversion rates. The change coincided with Christmas and other updates; it does not establish causality. Exact prize rules, probabilities and live reward records are intentionally omitted.

See the [project overview](../README.md) for the interim product snapshot.

