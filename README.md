# Desi Bhaukaal — Real Map Prototype

This GitHub Pages-ready starter uses real OpenStreetMap street tiles for Kanpur, Shuklaganj and Unnao.

## Included
- Interactive real street map
- Quick navigation to Kanpur, Shuklaganj and Unnao
- Search for real places, colleges, roads and markets through OpenStreetMap Nominatim
- Movable player marker using WASD / arrow keys
- Optional browser location
- Responsive desktop/mobile layout

## Important
This is the first real-map prototype, not yet a complete 3D open-world game. It displays real 2D map data and a movable player marker. Later phases will add a 3D player, vehicles, collisions, buildings and missions while retaining the real geographic layout.

The three preloaded city markers are approximate navigation centers, not official boundaries. Search for individual locations to find their mapped positions. Some small lanes and private roads may be missing from OpenStreetMap and require local verification.

## Run locally
Use VS Code Live Server or another static web server. Opening index.html directly may not load JavaScript modules correctly.

## Publish on GitHub Pages
1. Create a GitHub repository.
2. Upload all files and folders from this project to the repository root.
3. Open Settings → Pages.
4. Select Deploy from a branch.
5. Select main and /(root), then Save.
6. Open the Pages URL after GitHub finishes deployment.

## Data attribution and usage
Map data © OpenStreetMap contributors, licensed under the Open Database License (ODbL). See https://www.openstreetmap.org/copyright.
This prototype uses public OSM tile and Nominatim services. Follow their usage policies; do not bulk-geocode or send rapid automated requests. For a production game, use a suitable regional data extract or a properly licensed map provider, and comply with attribution and license requirements.

## Next phases
1. 3D player and animation.
2. Generate 3D roads/buildings from regional OSM data.
3. Verify Shuklaganj lanes, colonies and landmarks.
4. Add college campuses and original building models.
5. Add vehicles, traffic, NPCs and missions.
6. Mobile optimization and testing.
