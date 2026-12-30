# Turtle — Full-Screen Study Flip Clock

A zero-dependency, offline-ready, full-screen **flip clock & focus timer** built for **phone and PC** with 19 themes, 7 silky digit transition animations, interactive 3D backgrounds, Focus-exclusive worlds, ambient Web Audio soundscapes, and PWA support.

## Highlights

- **19 Curated Themes** (with subtle 3D architectural perspective room depth on all themes except pure battery-saving **OLED Black**)
  - *Classic*: Obsidian, Ivory Paper, OLED Black, Nordic Slate
  - *Cozy*: Espresso Wood, Matcha Studio, Sakura Dusk, Rainy Window
  - *Retro*: Braun Dieter, Amber CRT, Departure Board, Vintage Brass
  - *Atmosphere*: Midnight Aurora, Lo-Fi Sunset, Winter Snowfall, Cyber Grid
  - *Companion*: **Study Buddy** (5 interactive 3D vinyl-style animal figurines that walk in, wave, play, dance, spin, peek, chase a ball, and occasionally bring a wooden ladder to climb up and sit on top of the clock!)
  - *Focus-Exclusive Worlds*:
    - **Sahara Sand** — `2–3px` fine powdery quartz **Falling Sand Cellular Automata** with a random wavy pouring strand, angle-of-repose cone piling, slipface lighting, sparkling crystal glints, and a **Golden Sunset Dunes** completion finale.
    - **Living Grove** — procedural **seed → sprout → branching tree → full ecosystem** tied to your live Focus progress with wildflowers, birds, butterflies, fireflies, and a **Forest Flowers & Sunset** completion finale.
- **7 Smooth Digit Transition Animations**
  - **iOS Morph** *(exclusive blur + vertical realign + spring scale)*, Classic Flap, Smooth Roll, Heavy Mechanical, Fade Cross *(seamless full-card dissolve)*, Slide Curtain *(synchronized odometer roller)*, and Instant Snap.
- **Study & Focus Modes**
  - Live Clock (12h/24h, one-tap **Sec** toggle), **Pomodoro / Focus** (presets + custom **Hours & Minutes** setter + live world growth bar), **Countdown Timer**, and **Stopwatch / Flowtime**.
  - Local focus stats (`localStorage`): minutes today, completed sessions, and study streak.
- **Phone & PC First**
  - Oversized desktop/fullscreen clock (`60–74%` viewport), stacked vertical **Hours / Minutes** layout on portrait phones, and **Rotate** (`Auto / Horizontal / Vertical`) with CSS 90° fallback for orientation-locked phones.
  - **Auto Screen Wake Lock** so displays stay awake while studying (toggleable via the top-right moon icon).
  - Fullscreen mode hides top/bottom bars immediately — **double-tap outside the clock** to show controls, **double-tap anywhere** to hide them again; moving the mouse in fullscreen temporarily reveals the cursor.
  - **"Are you really ready to break focus?"** confirmation modal when exiting fullscreen, pressing Back, or clicking Exit.
- **Battery-Conscious & Offline-Ready**
  - Caps canvas DPR at `1.5`, throttles calm themes to `30fps`, and stops `requestAnimationFrame` completely when the tab is hidden.
  - Synthesizes mechanical flip clacks, completion chimes, and ambient soundscapes (*Rain, Brown Noise, Pink Noise, Library Hum*) locally via the Web Audio API — no external audio files required.
  - Includes `manifest.json`, `icon.svg`, and a network-first `sw.js` service worker for mobile **Add to Home Screen**.

## Keyboard Shortcuts (PC)

| Key | Action |
| --- | --- |
| `Space` | Start / Pause timer |
| `R` | Reset timer |
| `F` | Toggle Fullscreen |
| `O` | Rotate orientation (`Auto` / `Horizontal` / `Vertical`) |
| `C` | Show / Hide Seconds |
| `←` / `→` / `T` | Cycle Themes |
| `A` | Cycle Animation |
| `M` | Mute / Unmute Audio |
| `L` | Lock / Unlock Touch Controls |
| `S` | Open / Close Studio Settings |
| `Q` | Exit Focus Prompt |
| `1` – `4` | Switch Clock / Focus / Timer / Stopwatch |
| `Esc` | Close modal, drawer, or exit lock |

## Quick Start

### Use Directly (Zero Build Step)
Open `web/index.html` in any modern browser on PC, or use a shortcut in `launchers/`. It works without internet; keep the whole folder together.

### Run Locally / Install as Mobile PWA
Serve the folder over HTTP/HTTPS (needed for the Service Worker & mobile **Add to Home Screen**):

```bash
# Using Node.js (npx)
npx serve web

# Or using Python 3
python -m http.server 8080 --directory web
```

Then open the local URL on your PC or phone (on the same Wi-Fi network) and tap **Add to Home Screen** / **Install App**.

### Deploy Free on GitHub Pages
1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Set **Source** to **Deploy from a branch**, pick `main` / `/ (root)`, and save.
4. Your live fullscreen flip clock will be available at `https://<your-username>.github.io/<repo-name>/`.

## Project Structure

```text
turtle/
├── web/          # The app: clock and themes
├── src-tauri/    # Windows desktop build
├── android/      # Android APK build
├── launchers/    # One-click shortcuts for Windows, macOS, Linux
├── scripts/      # Build helpers
├── updates/      # Day-wise update logs
└── index.html    # Redirects GitHub Pages to web/
```

## Browser Notes
- **Screen Wake Lock** requires HTTPS or `localhost` on supported browsers (Chrome, Edge, Safari 16.4+).
- **iOS Safari** does not allow JS `requestFullscreen()` on regular tabs; Turtle automatically falls back to a full-viewport zen mode, and adding it to your Home Screen enables true fullscreen app mode.
- **No tracking, no accounts, no external CDN dependencies** — all settings and study stats stay privately in your browser's `localStorage`.

## License

MIT — see [LICENSE](./LICENSE).
