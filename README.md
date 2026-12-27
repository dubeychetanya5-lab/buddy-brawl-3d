# Buddy Brawl 3D

A small browser-based, playful 3D arcade game inspired by the supplied reference photos.

## Run it
1. Extract the ZIP.
2. Open `index.html` in a modern browser while connected to the internet.
3. Press **START GAME**.

The game loads Three.js from jsDelivr, so the first run requires an internet connection. For local testing, a simple static server is recommended:
- `python -m http.server 8000`
- Open `http://localhost:8000`

## Controls
- **SPACE** or **J** / ATTACK button: playful arcade hit and score
- **SHIFT** / DODGE button: dodge animation
- **A / D** or **← / →**: move
- Drag across the scene on touch screens to shift position
- RESET: reset score and stamina

## Character notes
The supplied photos show a young person with short, dark, side-swept hair, a light football-style jersey with dark shoulder stripes and a dark/teal graphic near the lower half, loose light-grey track pants, and dark sandals. The game recreates these as a stylized, non-photorealistic low-poly 3D character from primitive meshes. It is an approximation, not a scan or exact likeness.

## Project files
- `index.html` — game interface
- `style.css` — HUD and responsive layout
- `game.js` — Three.js scene, procedural characters, animation and controls

This is a friendly slapstick game: no blood, wounds, or realistic injury.
