---
title: "TownCrier & Hearsay: Custom Wake-Word Voice Control, Bot Automation, Voice Blending, and Multi-Bot UI Reworks"
date: 2026-12-03T11:38:40-08:00
lastmod: 2026-12-03T11:56:00-08:00
draft: false
post_type: "project-update"
projects:
  - "TownCrier"
  - "Hearsay"
tags:
  - "project-update"
  - "whisper"
  - "bot-automation"
  - "plugins"
  - "tts"
  - "fyne-docshots"
repo_url: "https://github.com/mrpoundsign/TownCrier"
release_url: "https://github.com/mrpoundsign/TownCrier/releases/tag/v0.4.2"
docs_url: "/TownCrier/"
summary: "A tour through TownCrier (9 releases from v0.0.15 to v0.4.2, across 12 tagged iterations) and its viewer-only sister app Hearsay (5 releases from v0.0.5 to v0.1.0) — covering custom wake-word voice control, Streamer.bot-class automation, custom Kokoro/Supertonic voice blending, stereo multi-stream viewer radio, and full Obsidian Slate UI reworks driven by fyne-docshots and multi-bot critique."
cover: "cover.png"
cover_alt: "TownCrier Obsidian Slate Dashboard showing active neural TTS output, speech queue controls, session totals, and unified multi-platform live activity feed"
cover_caption: "TownCrier's redesigned Obsidian Slate Dashboard with active neural TTS, queue controls, and the embedded live activity feed."
show_toc: true
---

## Overview

Between November 17 and December 2, [TownCrier](/TownCrier/) went through **9 releases (`v0.0.15` → `v0.4.2`, across 12 tagged iterations)** in its biggest sprint yet—and its viewer-only sister app [Hearsay](/Hearsay/) shipped **5 releases (`v0.0.5` → `v0.1.0`)** right alongside it on the same shared Go core.

On stream and in the workshop, I have been pairing TownCrier's customizable wake-word pipeline with my own stream persona—**Oktothorpe** (**"Okto"** for short)—so I can control OBS, my stream, and desktop workflows hands-free just by talking (and any user can pick whatever wake word or voice persona they want). Meanwhile, Hearsay brings that same neural TTS, live chat hygiene, and TikTok/YouTube/Kick/Twitch connectivity to viewers without requiring any streamer login—and both apps went through full UI reworks guided by our automated headless screenshot harness (`fyne-docshots`) and multi-bot visual design critiques.

Below, the update is split into **New Features** (what changed for streamers and viewers) and **Technical Details** (how the Vulkan, Go/Fyne, Protobuf, ONNX, shared-core, and docshots pieces work under the hood).

{{< project-links
  name="TownCrier"
  version="v0.4.2"
  website="/TownCrier/"
  release="https://github.com/mrpoundsign/TownCrier/releases/latest"
  docs="/TownCrier/automation.html"
  repo="https://github.com/mrpoundsign/TownCrier"
>}}

## New Features

### Offline Live Subtitles & Translation (STT / CC)

While both features share the underlying local Whisper engine under **Settings → Speech Recognition**, **Live Subtitles (CC)** and **Voice Commands** are completely separate features that can be enabled and configured independently:

- **Offline live subtitles (`/overlay/subtitles`)**: Runs 100% locally with four quantized GGML models (**Tiny ~31 MB**, **Base ~57 MB**, **Small ~181 MB**, **Large-v3-Turbo ~547 MB**), streaming partial captions with progressive stabilization, rolling box scroll, and text outline/alignment controls.
- **Multi-language translation & Taglish support**: Feeds concurrent multi-target translation alongside bilingual/Taglish code-switching detection.
- **OBS mic-mute sync & cleaner settings split**: Automatically pauses transcription when your OBS microphone is muted so background noise never turns into stray captions. Microphone hardware lives in **Audio & Devices**, Whisper model and GPU toggles live in **Speech Recognition**, and caption styling lives in **Subtitles**.

![TownCrier Settings Speech Recognition tab showing the shared microphone signal bar, Whisper Small Q5_1 model, and Integrated iGPU Only selector](speech-recognition.png "Settings → Speech Recognition — shared local Vulkan Whisper engine powering Subtitles (CC) and Voice Commands independently.")

### Hands-Free Voice Commands (Custom Wake Words)

Built as a dedicated voice-trigger feature on top of the same local Whisper engine, **Voice Commands** connect spoken phrases straight into TownCrier's Bot Automation workflows:

- **Custom wake-word personas (e.g., "Oktothorpe" / "Okto" on my stream)**: Enable **Voice Detection** and set any wake word and TTS response voice to build your own stream assistant. On my stream, I named mine **"Oktothorpe"** (or **"Okto"** for short) so I can switch OBS scenes, trigger stream actions, and control other tools hands-free with my voice—and everyone can define whatever wake phrase and persona they like.
- **Tuning & reliable matching**: Includes a live **Whisper Transcript Tester**, **Phonetic / Sound-Alike** matching, audio chime feedback when the wake word fires, and selectable TTS response voices for spoken confirmations.

![TownCrier Bot Commands and Voice tab showing Chat Commands above Whisper Voice Commands with Phonetic match and Wake Word badges](bot-commands-voice.png "Bot → Commands & Voice — !commands alongside Whisper Voice Commands with phonetic matching and wake-word badges.")

### Streamer.bot-Class Bot Automation Core

- **Triggers → Queues → Sub-Actions**: Chat `!commands` (with optional TTS suppression), voice commands, timers, OBS mic-mute state changes, Twitch Channel Points & Bits Power-Ups, Kick Kicks & custom rewards, TikTok gift catalog & Like events, YouTube membership tiers, and raids all feed into one execution pipeline.
- **Live OBS Studio WebSocket v5 control**: Auto-discovers scenes, sources, and filters for sub-actions, **OBS Scene Conditions**, and a Closed Captions (`CC`) sub-action.
- **Variables, loops, regex & Twitch actions**: Supports **Global / Session / Per-Action / Argument** variables, **List / Array** variables, **For Each** loops, regex transforms in **Set Variable**, case-insensitive **If / Else** branching, Twitch shoutouts/clips/markers/`Lookup User` checks, **Foldable Action Groups**, **Test Run Variables** for dry runs, and lazy `%user.streamTitle%` / `%targetUser.category%` tokens. Common patterns like `!so` and `!addstreamer` are documented in the [Bot Actions, Arguments, Variables & Recipes](/TownCrier/actions.html) guide.

### Unified OBS Canvas & Native Overlay Editors

- **Unified OBS Canvas (`/overlay`)**: Combines Now Speaking, Filtered Live Chat (with native platform emotes, Twitch cheermotes, session auto-clear, and auto-fade), Voice Subtitles, and plugin widgets into a single transparent Browser Source with drag-to-reorder z-index layers and optional card borders.
- **Native desktop editors & `/overlay/preview`**: Moved **Canvas Layout** (interactive drag/resize/snap grid), **Chat & TTS Style**, **Subtitles Style**, and **Plugin Styles** directly into **Settings → OBS & Overlays**, paired with an instant-reloading preview at `/overlay/preview` (leaving `/overlay/designer` opt-in and off by default).

![TownCrier Settings OBS and Overlays tab showing Core Overlays, Unified Canvas URL, and individual overlay controls](obs-overlays.png "Settings → OBS & Overlays — native layout and style editors paired with instant OBS live preview and copyable Browser Source URLs.")

### Custom Neural Voice Blending & Voice Picker Upgrades

- **Kokoro-82M & Supertonic Voice Blender**: Blend any two voices inside a model family with a live slider, **Preview Blend**, `Swap A ⇄ B`, gender tagging, and automatic usage checks before deleting a custom blend.
- **Voice picker search & gender pills**: Added multi-term search and `Feminine` / `Masculine` / `Neutral` filter pills across voice selectors, plus fixed the speaker ID mapping across 22 Kokoro International voices.
- **Natural speech & translation hygiene**: Calibrated ellipsis and punctuation pauses so `all...blah` stops reading `"dot"` aloud, scaled viewer speeds as multipliers, added `[a,b]`/elongation **Ignore-Translation** phrases, and filtered invisible Hangul/Braille display names.

![TownCrier Settings Text-to-Speech Voice Blender showing Supertonic F1 and M1 blend slider, live sample preview, and saved custom voices](voice-blender.png "Settings → Text-to-Speech → Voice Blender — pure-Go style-vector blending with live synthesis preview.")

### Plugin Ecosystem & PoundControl Integration

- **Dual plugin support**: Load zero-privilege `.wasm` plugins or drop-in `.link.json` native companions (like [CrowdDJ](/CrowdDJ/)) with explicit SHA-256 trust approval in **Settings → Plugins**.
- **Native plugin UI & canvas widgets**: Plugins can render native settings tabs, persist state, and add custom widgets to the Unified OBS Canvas (`overlay.widgets.v1`).
- **Dynamic [PoundControl](/PoundControl/) bridge**: `com.github.mrpoundsign.towncrier.wasm` discovers TownCrier Bot Actions and plugin actions automatically and generates borderless 144×144 SVG deck tiles with Wear OS Watch labels.

![TownCrier Settings Plugins tab showing CrowdDJ Companion awaiting SHA-256 fingerprint approval](settings-plugins.png "Settings → Plugins — dual WASM/Native plugin host with SHA-256 trust approval for unsandboxed native companions.")

### Full Obsidian Slate UI Rework (Built with `fyne-docshots` & Multi-Bot Critique)

- **Multi-pass desktop overhaul**: Rebuilt the Dashboard around a zero-chrome live activity feed, made chatter usernames clickable to open a Twitch-style **Chatter Moderation & Profile** modal (**Delete**, **Timeout...**, **Ban User...**, **Mute TTS**, **Assign Voice**, **Open Profile**), added an **App Log** viewer tab, grouped Settings with breadcrumb navigation and `Ctrl+K` / `Ctrl+F` **Settings Search**, and verified clean layout scaling up to 200%–300% zoom.
- **Screenshot-driven iteration**: Rather than eyeballing screenshots manually after every refactor, we introduced an automated headless screenshot harness (`fyne-docshots`) and ran iterative visual design critiques across multiple AI reviewer bots (`ui-design-eval`) to catch spacing collisions, clipped badges, low-contrast surfaces, and modal layout bugs across every screen.

![TownCrier Chatter Moderation modal over the Dashboard showing recent messages, Delete, Timeout, Ban User, Mute TTS, and Assign Voice controls](viewer-mod-modal.png "Clickable usernames open the Twitch-style Chatter Moderation & Profile modal directly from Dashboard or Logs.")

### Hearsay: The Viewer-Only Sister App

While TownCrier is built for broadcasters, [Hearsay](/Hearsay/) keeps an explicit viewer-only scope: a zero-login desktop radio deck for viewers, co-stream fans, and low-vision listeners who want to tune into multiple Twitch, YouTube, Kick, and TikTok chats simultaneously with Left / Center / Right stereo panning.

- **Same `fyne-docshots` + multi-bot UI overhaul**: Rebuilt the main deck with a dedicated full-width **Now Speaking** bar (moving **UI Scale** and **Text Size** into a **Display** popover), platform color accents, aligned mixer sliders with active Emerald Mint **L / C / R** buttons, removable Add/Remove chip lists in Settings (auto-stripping `@`), cleaner High-Contrast styling, and multi-line Live Log wrapping that adapts cleanly to UI scaling.
- **Concurrent vertical & horizontal YouTube Live streams**: Automatically detects and joins both horizontal and vertical simultaneous YouTube Live streams on the same channel.
- **Viewer QoL & translation parity**: Added an in-app SHA-256 self-updater (`⬆ Update` badge + smart installer preserving voice packs), per-chatter voice speed multipliers, **Ignored Translation Phrases** with array expansion (`(hi, hello) nana`) and elongation matching, separated login handles vs. display names with validated TikTok profile URLs, and silent no-text / invisible-name filtering.

![Hearsay Radio Deck main window showing three live streams with stereo L C R panning sliders, saved streamers library, and unified live chat log](hearsay-main-deck.png "Hearsay Radio Deck — zero-login multi-stream spatial audio mixer and unified live chat reader.")

{{< project-links
  name="Hearsay"
  version="v0.1.0"
  website="/Hearsay/"
  release="https://github.com/mrpoundsign/Hearsay/releases/latest"
  repo="https://github.com/mrpoundsign/Hearsay"
>}}

## Technical Details

### Local Vulkan `whisper.cpp` & Audio Pipeline

- **Zero-dependency Vulkan helper**: Bundles `towncrier-whisper.exe` (Windows) / `towncrier-whisper` (Linux) supporting NVIDIA, AMD (including Ryzen Radeon Vega iGPUs), and Intel HD/UHD GPUs. Enabling **Integrated iGPU Only** sets `GGML_VK_VISIBLE_DEVICES` so transcription avoids competing with a discrete gaming GPU.
- **Model integrity & VAD**: Downloads quantized GGML weights with fail-closed SHA-256 verification and HuggingFace ETag update checks. A shared WASAPI microphone tap (`CaptureMonitor.SetOnSamples`) feeds offline Silero VAD, `TranslateMulti`, `IsMixedTaglish`, and WASAPI playback stall auto-recovery.

### Bot Execution Engine, Variables & Async Dispatch

- **Persistent scopes & atomic ops**: Variable scopes are backed by SQLite with atomic list mutations (`list_add_unique`), case-insensitive `If / Else` routing, regex extraction/replacement, and non-blocking `POST /api/bot/run` + Bot Actions dispatch so slow waits never stall [PoundControl](/PoundControl/) tiles.
- **Lazy Helix resolution & clean shutdown**: Tokens like `%user.streamTitle%` and `%targetUser.category%` resolve lazily via cached Twitch Helix `/channels` calls while preserving `%targetUser%` on Raid and Gift Sub events. Fixed shutdown deadlocks in `CaptureMonitor` and `sttWg`.

### Dual-Backend Protobuf Plugin Host (`proto/plugin/v1`)

- **WASM sandbox + native subprocesses**: `.wasm` modules execute in a pure-Go `wazero` sandbox, while `.link.json` native subprocesses require SHA-256 binary fingerprint verification before launch.
- **Declarative UI & widget ABI**: `ui.proto` drives native Obsidian Slate UI via `UIPatchBatch` (preserving `TextInput` focus and cursor position across updates), exposes SQLite-backed plugin KV storage, and serves Unified Canvas widgets over `overlay.widgets.v1`.

### Pure-Go Voice Blending & ONNX Metadata Parsing

- **Zero-duplication blend weights**: Interpolates speaker style vectors linearly in Go—writing `voice.blended.bin` for Supertonic INT8 and a lightweight streaming ONNX external-data wrapper (`voices.blended.bin`) for Kokoro-82M without duplicating upstream ~345 MB `model.onnx` files.
- **ONNX speaker metadata & text hygiene**: A pure-Go ONNX `metadata_props` reader (`pkg/tts/onnx_metadata.go`) resolved a +1 speaker ID offset across 22 Kokoro International voices and added `zm_yunxia`, while `chat.HasVisibleText` filters invisible Hangul/Braille display names.

### Automated Headless Screenshots (`fyne-docshots`) & Visual Regression Loop

- **Shared `//go:build docshots` harness**: Implemented `TestGenerateDocShots(t *testing.T)` in `internal/ui/docshots_test.go` across both TownCrier and Hearsay using Fyne's headless test driver (`fyne.io/fyne/v2/test`), gated behind `//go:build docshots` so normal `go test ./...` runs stay untouched.
- **Zero-side-effect fixtures & determinism**: Redirects config/secrets to `t.TempDir()` and memory stores, stubs audio/GPU probes, serves mock OBS WebSocket v5 and icon/avatar assets over loopback `httptest.NewServer`, pins clocks and tokens so unchanged PNGs skip rewriting cleanly without binary churn, and honors `DOCSHOTS_OUT_DIR` so multi-bot `ui-design-eval` critiques compare before/after renders cleanly via `./build.sh screenshots` (feeding Hearsay's `docs/` lightbox gallery as well).

### Shared Core, OAuth Hardening, TikTok Lifecycle & Installer Compression

- **Shared core reuse**: Hearsay imports TownCrier's core Go packages directly—reusing `pkg/platform.ProfileURL`, `chat.HasVisibleText`, updated `gotiktoklive` streaming support, and WASAPI stall recovery—while adding width- and text-scale-aware row measurement caching (`widthAwareBox` / `topAndFillLayout`) in its Live Log.
- **Unified OAuth & streaming transport**: Consolidated background refresh and 401 recovery under `pkg/platform/oauth.TokenManager` across Twitch, Kick, and YouTube, added Dual-PC LAN binding + OS keyring storage, upgraded `gotiktoklive` for HTTP keep-alive, typed events, and graceful close, and wired SSE live reload for `/overlay/preview`.
- **Smaller zstd installer footprints**: Switched build-time embedded payloads to zstd compression (`appinstaller` + `go-winres`), shrinking `TownCrier-Setup.exe` from ~139.5 MB to ~54.4 MB and `Hearsay-Setup.exe` from ~77.2 MB to ~42.4 MB (with `.payload-sha256` fast-path caching on portable launches).

## What's Next

{{< callout type="tip" title="Guides & Downloads" >}}
If you are setting up voice commands with your own wake word or building OBS overlays from scratch, start with the [Getting Started Guide](/TownCrier/getting-started.html), the [Voice, OBS & Bot Automation Guide](/TownCrier/automation.html), or the new [Bot Actions & Recipes Guide](/TownCrier/actions.html).
{{< /callout >}}

Already merged on `dev` ahead of the next tagged release (alongside active `-race` stress testing and final `WM_CLOSE` / SSE shutdown hardening):

- **Expandable Type-Aware Variable Editing & Automatic Refactoring**: Stacked type-aware editors for Declared, Runtime, Per-User, and Per-Action variables that automatically migrate live values and rewrite references (`%global.*%`, `%session.*%`, `%action.*%`, `.join`, `[N]`) across steps and `if_else` branches when renamed or moved between scopes.
- **Live `Test Run Results` Modal**: Clicking **Test Run** on an Action now opens a live execution tracer showing per-step timing, resolved outputs, `before → after` variable mutations, and cancellation controls.
- **OBS Chat Overlay Upgrades**: Overlay-only **TikTok Live Likes** (live room heart counter + debounced feed rows with zero DB/TTS spam), **Platform Icons**, circular **User Avatars**, and **Chatter Platform Name Colors**, plus fixed standalone font scaling on `/overlay/chat` and `/overlay/tts`.

![TownCrier Bot Test Run Results modal showing per-step execution status, duration, resolved outputs, and variable mutations](bot-test-results.png "Sneak peek from dev: the new Test Run Results modal tracing Lookup User, If/Else, Set Variable, and Send Chat live.")
