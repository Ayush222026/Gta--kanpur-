# DESI BHAUKAAL — Mobile 3D Prototype

This is a playable **early 3D prototype**, not a finished GTA-scale game.

## Included
- Landscape-first mobile interface with portrait rotate prompt
- Three.js 3D city block environment with roads, buildings and trees
- Third-person player movement
- Rideable prototype motorcycle
- Touch joystick, camera drag, horn, jump, ride/exit, accelerator and brake
- Top-left minimap and speed display
- Keyboard controls: WASD / arrows, E to ride/exit, Space to jump, Shift to run

## Run locally
The project uses ES modules, so open it through a local web server (not by double-clicking the HTML file). For example, use VS Code Live Server.

## GitHub Pages
1. Upload `index.html`, `style.css`, `README.md`, and the `src` folder.
2. Confirm the path is exactly `src/app.js`.
3. In Settings → Pages, select Deploy from a branch → `main` → `/ (root)`.
4. Open the published Pages URL. Internet access is required for the Three.js CDN.

## Important limitations
This prototype uses a generated fictional block layout. It is not yet the real Kanpur/Shuklaganj/Unnao street map. The motorcycle and character are simple prototype models. There are no missions, traffic AI, interiors, multiplayer, or production-grade physics yet. These need further development and verified geographic assets.


## V2 additions
- Switch between the motorcycle and a prototype car
- Simple ambient traffic vehicles moving along the demo roads
- Day/night lighting toggle
- HUD updates for the selected vehicle


## V3 additions
- Walking pedestrian NPCs in the prototype city
- Three exploration checkpoints with a completion objective
- Dashed GPS-style minimap guidance to the next checkpoint
- Area label in the HUD
