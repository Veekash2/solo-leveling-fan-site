# Solo Leveling: Unofficial Fan Site

A fan-made React site about *Solo Leveling*, styled like the series' glowing "System" windows.

- **The System:** an interactive status window and Daily Quest. Finish the quest to level up and spend ability points (saved in your browser).
- **Dungeons:** scan for a gate (ranked E to S from your phone's magnetometer, or a simulated reading), enter it, fight monsters from the D&D 5e SRD API, and earn ability points. Adapted from [Mobile-Dungeons](https://github.com/GoncaloP0710/Mobile-Dungeons) (MIT).
- **Shadow Focus:** a focus timer where leaving the tab fails the session; finished sessions earn XP, level up your focus and awaken shadow soldiers. Adapted from [shadow-focus-quest](https://github.com/sonnymay/shadow-focus-quest) (MIT).
- **Hunter ranks, hunters and the shadow army** with original write-ups.
- **Story timeline** with the late-story spoiler hidden behind a toggle.
- **Animated hero and gallery:** an original night-city scene behind the hero, and six animated anime-style gallery scenes (gate, dungeon corridor, ice cavern, lava rift, shadow legion, System notice).
- **Animated dungeon backgrounds:** each gate rank gets its own scene (E misty forest, D torch-lit corridor, C temple ruins, B ice cavern, A lightning storm, S lava rift).
- **Animated anime-style card art:** original cel-shaded SVG drawings of each card's role (weapons, emblems, elements, shadow creatures), not the series' character designs.
- **Image slots and a gallery** for your own images (see `src/images/README.md`). Image files are git-ignored so they stay on your machine.

## Run it

```bash
npm install
npm run dev
```

Build with `npm run build`. Every push to `main` deploys to GitHub Pages: https://veekash2.github.io/solo-leveling-fan-site/

 Stack: React, TypeScript, Vite, lucide-react icons.

## Design

The visual direction came from the [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) design-system search:
HUD / sci-fi interface style, a cyan and purple palette, Orbitron + JetBrains Mono fonts, and staggered reveal motion.
It respects reduced-motion settings and supports keyboard navigation.

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for licenses and data attribution.

## Disclaimer

Unofficial fan project, not affiliated with Chugong, DUBU, Redice Studio, D&C Media, Kakao or the anime's producers.
*Solo Leveling* and its characters belong to their owners. All text and artwork in this repository are original fan creations;
no official images are included.
