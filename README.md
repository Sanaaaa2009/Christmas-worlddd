# A Christmas Cottage

A walkable 3D Minecraft-style Christmas cottage in the browser (Three.js). A chibi capybara delivers your letter, and inside you find a tree, fireplace, kitchen, reading corner, a radio with your song and two presents. Santa rarely flies across the moon.

## Run it
1. Open this folder in VS Code.
2. Install the **Live Server** extension, right-click `index.html`, choose **Open with Live Server**.
   (Double-clicking `index.html` also works, but models in `assets/` and some browsers need a server.)

Controls: **W A S D** / arrow keys to walk, mouse to look, click to interact, Shift to run, Esc frees the mouse.
On a phone: arrow buttons to walk, drag to look, tap to interact.

## Make it yours (src/config.js)
- `LETTER_TITLE`, `LETTER`: the letter in the envelope.
- `GIFT_A`, `GIFT_B`: the two presents.
- `SONG`: path to your song, e.g. `assets/audio/song.mp3` (put the file in `assets/audio/`).
- `CUSTOM_MODELS`: your own 3D models.

## Add your own 3D models (.glb)
**Live:** in the game press **M** (or click "+ Add 3D model"), pick a `.glb`, or just drag a `.glb` onto the page. Move, rotate and resize it with the panel, then press **Copy setting** and paste the line into `CUSTOM_MODELS` in `src/config.js`. Save the file into `assets/models/` with the same name so it loads for everyone.
**By hand:** put the file in `assets/models/` and add a line to `CUSTOM_MODELS`.

Models uploaded live disappear when you refresh, until you save them into `assets/models/` and `config.js`.
Free models: Sketchfab, Poly Pizza, Kenney, or make your own in Blender (File > Export > glTF Binary .glb).

## Project layout
```
index.html          page + HTML for the UI
css/style.css       styling
src/config.js       <- edit this
src/core.js         renderer, lights, helpers, textures
src/world.js        ground, sky, moon
src/house.js        cottage exterior, path, lanterns, pines
src/interior.js     furniture, tree, presents, radio, kitchen
src/capybara.js     the capybara delivery
src/santa.js        Santa crossing the moon
src/weather.js      falling snow
src/controls.js     input, collisions, interaction
src/models.js       custom .glb models + uploader
src/main.js         the per-frame loop
vendor/             Three.js r128 + GLTFLoader (works offline)
assets/             your models and audio
```
The scripts are plain files loaded in order by `index.html` (no build step) and share one global scope.
