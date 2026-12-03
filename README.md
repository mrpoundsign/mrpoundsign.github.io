# MrPoundsign (`mrpoundsign.github.io`)

Root landing page and workshop blog for **[https://mrpoundsign.com/](https://mrpoundsign.com/)** built with **Hugo Extended**, featuring Mookie Design branding, the obsidian-crimson &amp; blueprint-amber stream palette, and sections covering:

- **About &amp; Creative Pillars** — OnShape CAD &amp; 3D printing, 55W CO2 laser builds, open-source Go desktop apps, and vector/craft side quests.
- **3D Modeling &amp; Maker Work** — Featured assistive wheelchair prints (Quantum Wheelchair Modular Quick-Mount &amp; Cupholder with TPU Grip), functional CAD assemblies, reverse-engineered repair parts, and hybrid 3D-print + CO2 laser builds ([MakerWorld](https://makerworld.com/@PoundsignDesign) | [Poundsign Design](https://poundsigndesign.com/)).
- **Livestreams on Twitch** — Stream vibe, TownCrier neural TTS, CrowdDJ (`!sr`) music queue, and chat commands at [twitch.tv/mrpoundsign](https://twitch.tv/mrpoundsign).
- **Open-Source Software Suite**:
  - **[TownCrier](https://mrpoundsign.com/TownCrier/)** ([Automation Guide](https://mrpoundsign.com/TownCrier/automation.html) | [GitHub](https://github.com/mrpoundsign/TownCrier)) — Local Neural TTS, Stream Automation Bot, Whisper CC &amp; Voice Control for OBS
  - **[PoundControl](https://mrpoundsign.com/PoundControl/)** ([Wasm ABI](https://mrpoundsign.com/PoundControl/wasm-abi.html) | [GitHub](https://github.com/mrpoundsign/PoundControl)) — Cross-Platform Macro Deck, OBS Controller &amp; Extensible Plugin Studio
  - **[CrowdDJ](https://mrpoundsign.com/CrowdDJ/)** ([Install](https://mrpoundsign.com/CrowdDJ/install.html) | [GitHub](https://github.com/mrpoundsign/CrowdDJ)) — Livestream Song-Request Queue &amp; YouTube Music DJ System
  - **[Hearsay](https://mrpoundsign.com/Hearsay/)** ([GitHub](https://github.com/mrpoundsign/Hearsay)) — Multi-Stream Live Chat Reader &amp; Spatial Audio Mixer for Viewers
  - **[SVGTuber](https://mrpoundsign.com/SVGTuber/)** ([GitHub](https://github.com/mrpoundsign/SVGTuber)) — Real-Time Vector VTuber Engine for Inkscape &amp; OBS Studio
  - **[InkAnim](https://mrpoundsign.com/InkAnim/)** ([Docs](https://mrpoundsign.com/InkAnim/docs/) | [GitHub](https://github.com/mrpoundsign/InkAnim)) — Multi-Platform Inkscape SVG to Animated GIF Studio
  - **[StreamTanks](https://mrpoundsign.com/StreamTanks/)** ([Play Live](https://twitch.tv/octothorpebot) | [GitHub](https://github.com/mrpoundsign/StreamTanks)) — Interactive Twitch Chat Artillery Game &amp; OBS Overlay
  - **[StitchLens](https://mrpoundsign.com/StitchLens/)** ([GitHub](https://github.com/mrpoundsign/StitchLens)) — Interactive 3D Crochet Pattern Visualizer &amp; Stitch-Graph Debugger
- **Workshop Blog (`/blog/`)** — Project updates, workshop roundups, software release notes, CAD/3D-printing build logs, and devlogs with RSS (`/blog/index.xml`), project archives (`/projects/`), and tag archives (`/tags/`).

## Local Development & Publishing

Requires **Hugo Extended** (`v0.171.0`+):

```powershell
# Preview locally (including drafts)
hugo server -D

# Production build check (outputs to ./public/, gitignored)
hugo --gc --minify
```

### Scaffolding Standardized Blog Posts

Posts live as page bundles under `content/blog/<YYYY-MM-DD>-<slug>/index.md` using one of five archetypes:

```powershell
hugo new content --kind project-update content/blog/2026-12-03-towncrier-overlay-widgets
hugo new content --kind roundup        content/blog/2026-12-03-workshop-roundup
hugo new content --kind release        content/blog/2026-12-03-towncrier-v0-5-0
hugo new content --kind build-log      content/blog/2026-12-03-wheelchair-tray-mount
hugo new content --kind devlog         content/blog/2026-12-03-svgtuber-physics-notes
```

Deployment runs automatically via [`.github/workflows/pages.yml`](.github/workflows/pages.yml) on pushes to `main` (requires GitHub Pages Source set to **GitHub Actions**).
