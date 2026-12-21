## Install

In Foundry → **Add-on Modules → Install Module**, paste the manifest URL:

```
https://github.com/takaqiao/pf2e-character-audit/releases/latest/download/module.json
```

## Compatibility

- Foundry VTT: minimum v13; verified v14
- PF2e system v7+

## What it does

- **Publication audit** — scans every owned item for its publication source, license, and Remaster status. Surfaces homebrew, custom Lore, and legacy-source items.
- **Prerequisite verification** — parses each owned feat's prerequisites and evaluates against the current actor state (tristate: pass / fail / unknown).
- **Build completeness** — verifies attribute boosts, languages, feat slots (ancestry / class / skill / general / archetype), skill increases, apex item, dual class, starting equipment and 20+ other rules.

Four entry points: character sheet header, party sheet header, Actors directory toolbar, Actors directory right-click menu.

## Changes

- Correct the [Animist Perception warning](https://github.com/takaqiao/pf2e-character-audit/issues/1). The class grants trained Perception at level 1 and expert at level 9. No character sheet edits are needed.
- Correct the Animist's save and class DC checks. The audit now recognizes additional ranks from feats such as Canny Acumen and Master Spotter.
- Align the API and report version with the installed module.

Verified in Foundry 14.371 with PF2e 8.7.2 across levels 1–20.
