# The host and a world

One page. What a world gives, what it gets. The host is `engine/host.js`; the page's `main.js` only names the worlds. Fixed on 30 December 2026, before the host was written: if something here has to change, it is noted at the foot.

## A world

`src/worlds/<name>/world.js` exports `world`:

```js
export const world = {
  name: 'toy',                              // also the name its links carry
  title: 'The Toy',                         // the page's title while it is open
  needs: { features: ['float32-filterable'], limits: { maxBufferSize: 5e8 } },   // optional. Wishes: granted if the chip has them. Look at gpu.device.features / .limits, and cope without
  old1991: ({ root, onClose }) => ({ open(layout), close(), dispose() }),        // optional: the 1991 screen. Must work with no graphics chip
  async open(host) { ... return opened; },  // throw an Error with a `reason` and a plain sentence if it cannot start; anything else thrown is "Something went wrong while starting."
};
```

## What `open` is given: `host`

| | |
|---|---|
| `canvas` | the page's canvas, its WebGPU context already set up. The world sets `width` and `height`, and draws only into `gpu.context.getCurrentTexture()` |
| `root` | an empty element for the controls. Take out what you put in |
| `link` | the link to open with (`toy.1.xxxx.yyyy`), or `''` |
| `gpu` | the graphics device, below |
| `calm` | true if the visitor asks for less motion (read it when you need it; it can change) |
| `arriving` | what the last world handed over, or `null`. See Doors |
| `old` | the 1991 screen, or `null`: `open(layout)`, `close()`. The host quietens the world while it is up |
| `go(name, link?)` | leave through a door to another world |
| `onFail(where, error)` | the picture cannot go on. The host stops the world and says so. For anything the world can live without, say so yourself |

## What `open` returns: `opened`

| | |
|---|---|
| `ready` | true once there is a picture worth seeing. The canvas fades in then |
| `frame(dt)` | one frame; `dt` in seconds, 0 to 0.05. Called every animation frame, also while the device is lost (then draw nothing). Six throws in a row stop the world |
| `quiet(on)` | true: hidden, or behind the 1991 screen. No sound until false. No frames come while the 1991 screen is up |
| `openLink(text)` | a link of this world, pasted into the page. Refuse it in your own words |
| `say(text)` | show one line of words |
| `furnish(gpu)` | `null`: the device is lost, let go of everything on it. Then, later, a new `gpu`: build again from what you know. May be async; if it throws, the host tries again, five times |
| `leave({ grains })` | optional, async. Hand over at most so many grains for a door, or `null` |
| `own()` | optional. The visitor's own table as a link of this world, or `null` if they have not touched it. Asked when they leave by the strip, a key or a door; `open` gets it as `link` when they come back that way. A link that opens must not be covered by an opening. `store.memory()`, kept in the module and given to the next `createStore`, keeps Undo's steps too: see World 1 |
| `dispose()` | leave nothing: listeners, timers, workers, sound, elements, and `scope.free()`. Called once, perhaps while you are still opening or building |
| `parts` | whatever your tests want to reach |

The host never calls `furnish` for the first device: use `host.gpu` in `open`.

## `gpu`

`{ device, format, context, timed, errors, scope() }`. `timed`: timestamps are allowed. `errors`: a short list of what went wrong. **Never destroy the device; it is everybody's.** Make everything through a scope:

```js
const s = gpu.scope();
s.buffer(bytes, usage)   s.texture(w, h, format, usage, { layers, mips })   s.sampler(what)   s.queries(type, count)
s.layout(['uniform', 'read', 'write', 'flat', 'sampler', 'store:rgba16float', ...], 'compute' | 'draw' | 'all')   s.group(layout, [things])
await s.shader(label, code)   await s.compute(label, code, layouts, constants)   await s.render(label, code, layouts, targets, extra)   // shader errors are thrown, with the line
s.open          // false after free(). Check it after every await
s.give(buffer)  // no longer the scope's: whoever takes it must destroy it
s.free()        // destroys every buffer, texture and query set still held
```

Destroying one thing yourself with `thing.destroy()` is fine at any time. Pipelines and groups need no freeing. Making a buffer, texture or query set in a scope that is closed throws.

## Doors

`leave` returns `{ side, count, buffer, camera: { eye, tx, tz, lens }, lamp: { height, turn } }`: `count` grains of 32 bytes each in `buffer` (usage STORAGE and COPY_SRC, on the shared device, given out of its scope): `vec4f(x, height, y, width)`, width 0 meaning no grain here, then `vec4f(r, g, b, 1)`, linear light before the lamp.
The host then disposes the old world, opens the new one with `arriving = { from, bitmap, grains }`, and holds the old picture on the page until the new world is `ready`. The new world may move those grains to places of its own; the host destroys the buffer when that world closes, or sooner if it calls `arriving.done()`. `grains` can be `null` (the device was lost, or that world gives none): open plainly.

## "What's going on here?"

The host shows the button for a world that exports `explain: () => import('./explain.js')` beside `open`, and whose `opened.explain` is

| | |
|---|---|
| `story()` | the name of the story that fits the picture now. Asked again while the page is open; if it changes, the reader is offered the other one. `null` when there is no story for it: the button is then hidden |
| `show: { name: () => {} }` | what each "Show me" does. Use the acts a visitor has, as one step that Undo takes back. A thing to try whose name is missing here is not shown |
| `inset({ right, bottom })` | so many pixels of the window are covered by the page, 0 when it is shut. Step back and aside so that nothing is cut off, and lift your sentence above `bottom`: it says how a "Show me" ended, so it must never lie under the page |
| `undo: { can(), do(), kept() }` | optional: puts Undo beside the "Show me" just pressed. `can()`: a "Show me" is among what undo can take back (`store.trail.includes(label)`). `do()`: what the world's own Undo does. `kept()`: optional, asked just before the first "Show me": true if the visitor has changed anything, and the page then says that Undo brings it back. Only for a world whose Undo brings back all of it |
| `pause: { on(), set(on) }` | optional: puts Pause in the head of the page on a phone, where the page covers the world's own button |

`explain.js` is plain data, written in `worlds/<world>/explain.js` and copied from there: `export default { name: { title, first, parts: [{ head, text, tries, read, video, closed }] } }`. `text`: a list of paragraphs, or `{ formula }` for a line of its own. `first`: optional, the `show` of the one thing to try that also stands at the head of the page, before any reading; left out, there is none. `tries`: `[{ title, text, show }]`, all three needed: the title stands in bold above the text, and an entry without one is refused with an error. `read`: `[{ text, url }]`. `video`: `{ src, poster, words }`, or left out. `closed`: folded up at first. Marks: `*italic*`, `**bold**`, `_{below}`, `^{above}`; never HTML.

`open` is given `alone(shut)`. Call it when your own row of controls opens; it shuts whatever else is open and gives back a function to call when yours is shut.

## Words

`engine/text.js` holds everything that is the same in every world, as decided in `worlds/shared/WORDS.md`: `BUTTON` (button names), `SAY` (short replies), `PAGE` (what the page itself says), `LINK` (links that cannot be opened), `TITLE` (names of the worlds), `click()` ("click" or "tap"). Take a word from there and do not write it a second time; change it there and it changes everywhere. A world's own sentences stay in the world.

## Links, store, undo

`engine/store.js`. The host reads only the name before the first dot. No link, or a name it does not know: the first world, which refuses the link in words.

## Changed since it was first written

- **Styles.** Bring your own, in a `<style>` inside `root` or the page's head; several worlds use the same class names. When a world closes the host empties `root` and removes every style it finds in the head that was not there at the start.
- **The canvas** is set up again before each world opens. Leave its style and classes alone, or tidy them: the host clears the style.
- **`needs`** is asked for once, when the page opens the device: put a feature your world wants in `src/main.js` too.
- **Failing.** A world that throws while opening, breaks six frames in a row, or calls `onFail`, is disposed and the page says so; the other worlds still open. If the device goes while `open` is at work and `open` then throws, it is called again with the next device.
- **`prepare(gpu)`**, optional, on `world` beside `open`: give a list of functions, each of which builds one of your pipelines with `gpu.device` and returns its promise. Same shader text and same layouts as `open` uses, or it is no help; make no buffers or textures, and touch nothing on the page. The host calls them one at a time while another world plays, and throws the results away: the browser remembers them, so that a first opening is as quick as a later one. Better still, first build your pipelines side by side (`Promise.all`) and not one after another.
- **Doors** are off for now (`createHost({ doors: true })` turns them on): `leave` is not called and `arriving` is `null`.
- **Keys 1 to 6** and the strip at the top right belong to the page. Do not use the digits 1 to 9.
- A link of a name and a dot (`#toy.`) opens that world plainly; `link` is then `''`.

The page: `createHost({ first, needs, worlds: { toy: { title, short, load: () => import('./worlds/toy/world.js') } } })`. Try yours in it with `node tests/whole/worlds.mjs toy rounds`, through the slot.
