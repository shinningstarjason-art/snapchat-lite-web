# SnapLite — Snapchat Lite Web
A tiny Snapchat-style web app with a phone interface. About 5 MB target — actually well under 1 MB, no build step, no dependencies.
## Run
Open `index.html`, or serve it:
```
python3 -m http.server 8000
```
Then open http://localhost:8000 on your phone / browser.
## Features
- Phone-width interface (430px max, full-height on mobile, phone frame on desktop)
- Camera preview via getUserMedia with gradient fallback, flip/flash, filters, caption overlay
- Big capture button, snap counter / Snap Score (local demo state)
- Stories row + Stories/Discover screen with timed snap viewer (10s)
- Chat list with search, reply box in viewer
- Map screen, Profile screen
- Installable PWA (manifest + service worker cache)
Demo data only — chats/stories are local sample data, nothing is sent to a server.
## Deploy on GitHub Pages
Push to GitHub, enable Settings → Pages → Deploy from branch `main` → `/ (root)`.
