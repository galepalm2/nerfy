# YouTube Automation — Feasibility Audit

**Status:** Audit only. No implementation has been started as a result of this document.
**Date:** 2026-08-25
**Scope:** Determine what a config-driven, locally-run pipeline can realistically automate for producing original YouTube videos, and where Claude Code's involvement should stop.

Target model:

```
ME → editable project/config → local scripts → automated processing → finished YouTube-ready files
```

Claude Code's role is limited to writing/modifying/debugging/maintaining the scripts. It is explicitly **not** a per-video dependency.

---

## 1. What I actually have to do (cannot be automated away)

- **Decide the creative content**: concept, visual direction, title, which asset(s) to select for a given video. A config file *represents* these decisions; it does not generate them.
- **One-time legal judgment when onboarding any new asset source**: reading and classifying that source's actual license terms (not its marketing label like "royalty free"). This is a human/legal call, not a scriptable one.
- **Manually acquire assets from sources that have no automation-permitted path** (see Section 5): Freesound (for commercial use), Incompetech, YouTube Audio Library, and any source without a verified commercial API.
- **Tag license/attribution metadata at import time** for any asset whose source doesn't expose reliable machine-readable licensing (this includes Wikimedia Commons and manually-downloaded files in general). This is a data-entry step, not a creative one, but it cannot be soundly inferred by a script.
- **Final human review of output** before publishing (quality control is a deliberate checkpoint, not an automation gap).
- **Actually publishing to YouTube** — out of scope for this pipeline as defined (pipeline ends at "finished YouTube-ready files," not "published"). Noted separately below.

## 2. What can be completely automated (once assets + config exist)

- Ingestion of a file dropped into an IMPORT folder: type identification, hashing, exact-duplicate detection, ffprobe/exif metadata extraction, move into library structure.
- Reading a project config file and resolving it to concrete asset paths + parameters.
- All audio processing describable with FFmpeg filters: normalization, volume, mixing, looping, trimming, fades, crossfades, extending short ambience to a target duration, exact-duration output.
- All video processing describable with FFmpeg: image-to-video, video looping, concatenation, transitions, resolution/frame-rate/codec control, muxing with the processed audio.
- Deterministic output filename generation and output-folder organization.
- Search + download from Pixabay's and Pexels's official APIs (images/video), within their published rate limits.
- Startup checks in the scripts themselves: verifying FFmpeg is installed, config validates against an expected schema, required folders exist.

## 3. What requires one-time setup

- Install FFmpeg (and confirm `ffprobe` is on PATH).
- Register for a free Pixabay API key and a free Pexels API key.
- Define the folder structure and the config file schema (project config, library manifest).
- Build (once, manually) a starter asset library: download a set of CC0/no-attribution music and ambience tracks by hand from Pixabay Music, Freesound (filtered to CC0), etc. This is manual **acquisition**, but it happens once per asset, not once per video.
- Decide default output presets (resolution, codec, bitrate targets) and encode them as config defaults.
- If Freesound's automated commercial API is ever wanted instead of manual downloads: contact Freesound directly to negotiate commercial API terms (not self-serve — see Section 5).

## 4. What can be scripted after setup

- **Library**: import-folder watcher/processor — hash, identify, dedupe, categorize (by folder/tag entered at import, not content classification), write metadata record, move into place.
- **Audio**: normalize → loop/trim to length → fade/crossfade → mix music+ambience(+narration) layers at configured volumes → render stem.
- **Video**: resolve visual source(s) → loop/trim/concat/transition per config → mux with audio stem → encode to target resolution/codec/container.
- **Project creation**: a script that scaffolds a new project folder from a template config, pre-filled with defaults, ready for manual editing.
- **Export**: apply YouTube-appropriate encode settings, name the output file, place it in an organized export folder.

## 5. External sources

| Source | Automated search | Automated download | Commercial use | No attribution | Automation permitted (commercial) | Manual fallback |
|---|---|---|---|---|---|---|
| Pixabay (images/video) | Yes (API) | Yes (API) | Yes | Yes | Yes | Yes |
| Pixabay (music/SFX) | No (no confirmed API for audio) | No | Yes | Yes | N/A | Yes |
| Pexels (photos/video) | Yes (API) | Yes (API) | Yes | Yes (direct use); API display use has its own attribution clause — see notes | Yes, within rate limits | Yes |
| Freesound | Yes (API, non-commercial only) | Yes (API, non-commercial only) | Depends on per-sound license (CC0/CC-BY yes, CC-BY-NC excluded by our rules) | Depends (CC0 yes, CC-BY no) | **No** — commercial API use requires direct agreement with Freesound | Yes (manual download of CC0-filtered files) |
| Incompetech | No | No | Yes | No (attribution required unless paid Standard License purchased) | N/A (no API) | Yes |
| YouTube Audio Library | No (ToS prohibits automated access) | No (only the built-in manual download button is authorized) | Yes, for library use | Varies per track | **No — not a valid automation path** | Yes, manual only |
| NASA Image and Video Library | Likely yes (images-api.nasa.gov) — not independently re-verified live in this session | Likely yes | Yes for NASA-created PD content; not universal (insignia, third-party content, identifiable persons excluded) | Not legally required | Conditionally yes, narrow content niche only | Yes |
| Wikimedia Commons | Yes (MediaWiki API) | Yes | Yes (NC-only licenses are disallowed on Commons) | Varies per file | Search/download yes; **automated license-metadata extraction is unreliable today** (inconsistent formatting, "Structured Data on Commons" still incomplete) | Yes |
| Internet Archive | Yes (documented API) | Yes | Varies per item — mixed collection, not uniformly free | Varies per item | Mechanically yes, but only safe with strict per-item license-field filtering | Yes |
| Free Music Archive | Unverified in this audit | Unverified in this audit | Varies per track, mixed | Varies | **Unknown — exclude until verified** | Presumed yes |

Sources not investigated in this audit (OpenGameArt, Musopen, CC Mixter, Coverr, Videvo, etc.): excluded by default per the "don't expand scope on unverified sources" constraint. Any of these would need the same verification pass before being added.

### The distinction the audit found in practice

Freesound is the clearest case of "asset usable ≠ automation permitted": a CC0 sound on Freesound is fully commercially usable by anyone, but Freesound's API terms of use state the API itself is free only for non-commercial purposes — commercial API access requires contacting Freesound to license it separately. The fix isn't to avoid Freesound; it's to treat it as a **manual-acquisition source** (a human downloads the CC0 file through the website, same as buying a track) rather than something the pipeline calls at build time.

YouTube Audio Library is similar but stricter: even manual download is only authorized through YouTube's own built-in download feature (an explicit ToS carve-out); any automated/scraped access is expressly prohibited, and per-track attribution requirements are shown only in the UI, not exposed anywhere machine-readable.

## 6. Recommended minimum toolchain

- **FFmpeg + ffprobe** — the only processing engine actually required for Stages 5–7. Free, local, open-source, extremely stable API surface (loudnorm, afade/acrossfade, aloop/-stream_loop, concat/xfade, scale/fps — all have been stable for years).
- **A general-purpose scripting runtime** to orchestrate FFmpeg calls and read/write config (language choice is an implementation decision, not a feasibility question — any of PowerShell/Python/Node is sufficient; none is required by any external constraint found in this audit).
- **A hashing function** for duplicate detection — built into any standard library, no extra dependency.
- **Pixabay API key + Pexels API key** (both free) — for automated visual sourcing.
- **JSON or YAML for config/manifests** — a flat file per project and a flat library-index file are sufficient at this scale; a database is not justified by anything in this audit.

Nothing else is required. No cloud service, no paid API, no database engine, no browser-automation/scraping tool is necessary to hit the stated goal — and several of those (scraping YouTube Audio Library or Freesound's API for commercial use) would actively violate the applicable terms of service, so they're excluded on those grounds, not just as unnecessary complexity.

## 7. What remains manual — explicit list

- Choosing what a video is about (concept, direction, title).
- The very first pass of building the asset library: manually downloading CC0/no-attribution music, ambience, and SFX files from Pixabay Music, Freesound (CC0-filtered), and similar sources, one time each.
- Entering license/attribution metadata for any asset whose source doesn't provide it in a reliable machine-readable form (notably anything pulled from Wikimedia Commons, and anything downloaded from Incompetech or YouTube Audio Library if those are used at all).
- Reviewing rendered output before it's treated as "done."
- Uploading/publishing to YouTube itself (outside the stated pipeline's scope).
- Any future decision to onboard a new asset source: that source's terms must be re-verified the same way this audit verified the current list — none of that can be delegated to a script.

## 8. Overall automation level

After one-time setup and one-time manual asset acquisition, **the per-video mechanical workflow (Stages 3 through 7 — ingestion, project resolution, audio processing, video processing, export)** is realistically **fully scriptable with local tools and zero Claude Code involvement**, using only tools whose behavior is stable and well-documented (FFmpeg) or backed by an official, terms-compliant API (Pixabay, Pexels for new visual assets).

I won't assign a single blended percentage across the *entire* creative pipeline including Stage 1 (concept/direction) — that's a human-judgment stage by definition, and reducing it to a number would misrepresent what was actually verified here. What can be stated with confidence: within the mechanical/repetitive portion of the workflow — everything after "I've decided what this video is and which already-vetted assets it uses" — there is no identified technical or licensing blocker to running it script-only, per video, indefinitely, without Claude.

## 9. Proposed build order (foundations only — not implementation)

1. Config schema + project folder scaffolding (Stage 4/8) — defines the contract every other script reads from.
2. Library manifest format + import-folder ingestion script (Stage 3) — establishes hashing, dedup, and metadata storage before any asset volume builds up.
3. Audio pipeline script against the manifest + config (Stage 5).
4. Video pipeline script against the manifest + config (Stage 6), muxing in the audio stem from step 3.
5. Export/naming script (Stage 7).
6. Thin script-management/CLI layer last (Stage 9) — wraps the above with tool-existence checks, config validation, and a help command, once there's more than one script worth wrapping.

Asset-library population (manual downloads from Pixabay Music/Freesound CC0/etc.) should happen in parallel with step 2, since ingestion needs real files to be tested against.

---

## Appendix — Stage-by-stage detail

### Stage 1 — Creative input
Every item listed by the user (concept, visual direction, music choice, ambience choice, duration, title, project settings) can be represented as a field in a config file. A config file removes the need to *re-explain* these to Claude Code each time; it does not remove the need to *decide* them. That distinction is the entire value this stage can offer.

### Stage 2 — Asset library sourcing
Covered in Section 5's table. Key generalizable finding: an API's existence and its *commercial-use terms* are two separate facts that must both be checked — Pixabay/Pexels pass both; Freesound passes the first but fails the second by default; YouTube Audio Library fails the first entirely.

### Stage 3 — Asset ingestion
Fully automatable: file-type identification (extension + magic bytes), ffprobe/exif metadata extraction, SHA-256 hashing, **exact**-duplicate detection via hash comparison, move-into-library-location. Not reliably automatable: content-based categorization (e.g., automatically knowing a file "is a rain sound") and license/attribution capture for sources without machine-readable licensing — both need a human-entered tag at import time.

### Stage 4 — Project creation
A config file (JSON/YAML) fully represents a project as specified. This is standard config-driven scripting; no external dependency or licensing question is involved.

### Stage 5 — Audio processing
FFmpeg supports, via stable/documented filters: `loudnorm`/`dynaudnorm` (normalization), `volume` (level), `amix` (multi-layer mixing), `-stream_loop`/`aloop` (looping, including extending short ambience to a target length), `atrim`/`-ss`/`-t` (trimming), `afade` (fade in/out), `acrossfade` (crossfade), `apad`/`-shortest` (exact-duration sync). All are long-stable, well-documented ffmpeg features, not exotic or version-fragile.

### Stage 6 — Video processing
FFmpeg supports: `-loop 1` (still image to video), `-stream_loop` (video looping), `concat` demuxer/filter (multiple sources), `xfade` (transitions, ~40 presets), `scale`/`fps` (resolution/frame rate), `libx264`/`libx265` (encoding), standard muxing of a separate audio stem. All stable, all local, no service dependency.

### Stage 7 — Export
MP4 container, H.264 video, AAC audio is YouTube's long-standing recommended upload format; YouTube transcodes on ingest, so this combination is forgiving rather than fragile. Filename generation and output-folder organization are trivial local scripting. Actual upload to YouTube is outside the stated pipeline (ends at "finished files"); if wanted later, the YouTube Data API v3 (`videos.insert`) is the documented official path, with its own OAuth setup and daily quota — noted here only so it isn't confused with anything in this audit's scope, not recommended for the current build.

### Stage 8 — Project management
Create → choose assets → set parameters → run build → review → export maps directly onto: scaffold config → edit config by hand → run one script → open the output file → run export script. No external dependency; this is ordinary local tooling design.

### Stage 9 — Script management
A thin wrapper script (tool-existence checks via `which`/`where`, config-schema validation, a `--help`/status command, consistent path resolution) is standard and low-risk to build once there are enough scripts to justify it. Not needed on day one.

### Stage 10 — Claude Code's role

```
Claude Code:  write/modify/debug build_video.ps1 (or equivalent)
Me:           edit project.json
Me:           run build_video.ps1
Computer:     produces the video — no Claude involved
```

Claude Code belongs in: writing new scripts, modifying them, debugging failures, adding new capabilities (e.g., a new source integration, once verified), and periodic maintenance. Claude Code does not belong in: running a build, making a creative choice, or being invoked per video. Nothing found in this audit requires Claude Code at production time.
