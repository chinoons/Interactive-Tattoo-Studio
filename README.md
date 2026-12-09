# Chino's Tattoo Studio

A walk-through 3D tattoo studio that doubles as a portfolio of Chino's tattoo flash.

Step off the street into the studio, browse the flash wall, and pick a design. Phil, the walk-in customer, follows you around, sits in Chino's chair and gets it inked. Afterwards he can show it off, and you can snap a polaroid of him and pin it to the Wall of Ink by the door.

## Play

Open `index.html` through any static web server, or visit the GitHub Pages link for this repo.

| Keys | Action |
| --- | --- |
| W A S D | Walk |
| ← → | Turn |
| R / F | Move up / down |
| + / − | Zoom |
| Shift | Hurry |
| Drag | Look around |

## The flash

Spider Lily · 3D Butterfly · Face of Fear · Cybersigil Heart · Above All · Sysyphus Who · Scared to Admit · Bond Girl · Random Explorations · Born out of Smoke · Dragon Warrior

All tattoo designs © Chino. Please don't reuse them without permission.

## How it's built

Plain HTML, CSS 3D transforms and a little JavaScript, with no build step to run. The scene is made entirely of CSS planes; [Preact](https://preactjs.com) (MIT) renders the UI.

- `index.html`: page shell and styles
- `app.js`: the studio scene, characters and interactions
- `img/`: the tattoo designs
- `vendor/preact.umd.js`: Preact 10
