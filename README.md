# Potterbox

Furnish ten cosy isometric 3D rooms from the wizarding world, right in your browser.

**[Play it here](https://maryna-ux.github.io/potterbox/)** (free, nothing to install, works on phones too)

![Dumbledore's office, fully furnished](docs/office.jpg)

Pick a scene, drag things out of the moving box and arrange the room however you like. Most things do something when you click them: Fawkes bursts into flames, the Sorting Hat shouts out houses, portraits wake up.

| Stairways of Hogwarts | Gringotts bank | The Burrow at night |
| --- | --- | --- |
| ![Stairways of Hogwarts](docs/hogwarts.jpg) | ![Gringotts bank](docs/gringotts.jpg) | ![The Burrow at night](docs/burrow.jpg) |

## Scenes

500 things to place across ten scenes:

- Mandrake potting
- Stairways of Hogwarts
- The Burrow
- Hagrid's hut
- Moaning Myrtle's bathroom
- Gringotts bank
- Ministry of Magic
- 12 Grimmauld Place
- Quidditch pitch
- Dumbledore's office

## How to play

- **Place:** drag a thing from the box into the room. Small things can stand on tables and shelves.
- **Use, rotate or put back:** click a thing in the room to open its menu.
- **Room sign:** the last tab of every room has a sign with its name, and a name board made from the room's own materials that clicks onto the top of the wall. Both start in the box and are a bonus, and "Decorate for me" puts up both: use the board on its own, the sign on its own, or put the sign on the board.
- **Zoom:** scroll, or pinch on a touch screen.
- **Keyboard:** with a thing selected, `R` rotates it, `E` uses it and `Delete` puts it back. `Ctrl`/`Cmd` + `Z` undoes.
- **Music** plays a music-box waltz written for this game. It is off until you turn it on. **Sound** is for the click effects.
- **Night** (then **Day**) changes the lighting and swaps the falling snow for twinkling stars, **Decorate for me** furnishes the room, **I'm done!** in the bottom panel celebrates the room as it is, and **Save photo** downloads a picture.

Each room is saved automatically in your own browser. There are no accounts.

The website counts visits anonymously with [GoatCounter](https://www.goatcounter.com): totals such as country, browser and which scenes are opened, with no cookies. Copies you run yourself are not counted.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer.

```sh
git clone https://github.com/Maryna-ux/potterbox.git
cd potterbox
npm install
npm run dev      # opens http://localhost:5173
npm test         # placement rules, model sizes, example layouts
```

`npm run deploy` runs the tests, builds the site and publishes it to the `gh-pages` branch, which GitHub Pages serves. It needs write access to this repository.

## How it's built

[Three.js](https://threejs.org) for 3D and [Vite](https://vite.dev) for building. Every model is made in code, with no downloaded 3D files.

- `src/scenes/`: one file per scene. Add an entry with a size, kind and `build` and it appears in the box.
- `src/scenes/index.js`: the list of scenes. A new one also needs a shell in `src/room.js`.
- `src/people.js`: characters, owls and house crests.
- `src/kit.js`: modelling primitives and palette.
- `src/logic.js`: placement, collision and stacking rules, with no rendering.
- `src/main.js`: scene, dragging, interface and saving.
- `src/sign.js`: the name signs. Their texts are in `src/scenes/index.js`.
- `src/crown.js`: the name board on top of the wall in each scene.
- `src/webgl.js`: starts the 3D graphics, and helps when the browser cannot.
- `src/sky.js`: the snow and stars behind the room.
- `src/music.js`: the background tune and the player for it.
- `src/stats.js`: anonymous visit counts, on the published site only. If you publish your own copy, put your own address and GoatCounter code there.
- `archive/bears-kitchen.js`: a retired scene, not loaded by the app. Its header says how to restore it.

## About

An unofficial, non-commercial fan project. It is not affiliated with or endorsed by J.K. Rowling or Warner Bros. Harry Potter names and characters belong to their respective owners.
