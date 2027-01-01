# Buttons and short replies that are the same in every world

Decided on 31 December 2026, from the rules in `design/WORDS.md`. A world that has no such button needs none.

| What it does | Words | Replaces |
|---|---|---|
| Stops the movement | Pause | Pause |
| Starts it again after Pause | Play | Go on |
| Sound on and off (the mark shows which) | Sound | Sound |
| Opens the panel | More | More |
| Takes back the last change | Undo | Undo |
| Puts back what Undo took away | Redo | Redo |
| Copies the address of what is on the screen | Copy link | Copy a link |
| Keeps this state in a list on the page | Save to list | Keep, Keep this, Keep it, Stamp |
| Downloads a picture | Save picture | Save a picture, Save this picture, Save the picture |
| Downloads a film | Save film | Save the film |
| Puts this world back as it was on arrival | Restart | Start again, From the start |
| Opens the page that explains the picture | What’s going on here? | (none) |
| Closes that page, or a panel | Close | Close |
| Plays the opening show from its beginning | Restart the show | Back to the show |
| Moves on by one step while paused | One step | Step |
| Changes the speed | Slower, Faster | Slower, Faster |
| Does the last thing again, with a very small difference | Try a tiny change | Almost the same |
| Opens the 1991 program | Play the 1991 version | as before |

| When | Words |
|---|---|
| After Undo / Redo | No words are needed, because the picture shows it. For screen readers: Undone. / Redone. |
| After Copy link | Link copied. |
| If the browser refuses to copy, and the link is put in the address bar | Copying did not work. You can copy the link from the address bar. |
| If the browser refuses to copy, and the link is shown in a box | Copying did not work. You can copy the link from the box. |
| After Save to list | Saved to the list until you close the page. |
| After Save picture | The picture is in your downloads. |
| If the picture could not be made | The picture could not be saved. |
| Something typed is not a number | Please type a number. |
| A number outside the range | Please type a number from {a} to {b}. |
| Name of the group with Undo, Save to list and Copy link | Save and share |
| Names of a saved entry | Saved 1, Saved 2, and so on, or the world’s own description |

## Shared text of the engine and the page

Old words are quoted exactly from `app/`.

| Where | Old words | New words |
|---|---|---|
| While the page loads | Getting the sand ready. | Preparing the sand. |
| The page did not load | The page could not load. Please try again. | The page could not be loaded. Please reload it. |
| No JavaScript | This page needs JavaScript. | This page needs JavaScript. Please switch it on in your browser. |
| No WebGPU | This needs a browser with WebGPU. / This picture needs WebGPU, which this browser does not have. | This browser cannot show these pictures, because it does not support WebGPU. Please try an up-to-date version of Chrome, Edge or Safari. |
| Not a secure address | This needs https: browsers only allow WebGPU on a secure page. | The pictures only work at a secure address. Please open this page again at an address that starts with https. |
| WebGPU without a graphics chip | This browser has WebGPU, but could not reach the graphics chip. | The browser could not use the graphics chip of this device. Restarting the browser may help. |
| Lost for good | The graphics chip stopped responding. Reloading the page usually brings it back. / The graphics chip stopped. Please reload the page. | The graphics chip has stopped responding. Please reload the page. |
| Start fails | Something went wrong while starting. | Something went wrong while the page was starting. Please reload it. |
| One world fails | Something went wrong in ${title}. The others still work. | ${title} has stopped because of an error. You can still use the other worlds. |
| One world does not open | ${title} could not be opened. The others still work. | ${title} could not be opened. You can still use the other worlds. |
| Button in such a message | Play the 1991 version instead | unchanged |
| Button while it loads for a long time | Play the 1991 version meanwhile | Play the 1991 version while you wait |
| Strip at the top | Worlds | Worlds |
| Its six names | Magnets, Toy Universes, Attractors, Mandelbrot, Chaos Game, Forgeries | unchanged |
| Titles | Magnets and a pendulum, Toy Universes, Strange Attractors, The Mandelbrot Sets, The Chaos Game, Fractal Forgeries | unchanged |
| Link damaged | This link is damaged, so it was not opened. / That link could not be read. | This link does not work, perhaps because part of it is missing. |
| Link empty | This link is empty. | This link does not contain anything to open. |
| Link of another world | This link belongs to another world, ${name}, so it was not opened here. | This link belongs to ${title}. Open that world to use it. |
| Link of another version | This link was made by a different version, so it was not opened. | This link was made with a different version of the page and cannot be opened. |

## Replies (`engine/ui/say.js`)

| When | Old words | New words |
|---|---|---|
| Undo | Undone: ${what}. | Undone: ${what}. |
| Redo | Back again: ${what}. | Redone: ${what}. |
| No name for it | the last change | the last change |
| Nothing left | Nothing left to undo. / Nothing to bring back. | There is nothing to undo. / There is nothing to redo. |
| Saved | Stamped. | Saved to the list until you close the page. |
| Back to a saved one | Back to that stamp. Where you were is a stamp too. | You are back at the saved one. The one you left is in the list too. |
| Letter keys | Letter keys are off. / Letter keys are on. | Keyboard shortcuts with letters are off. / Keyboard shortcuts with letters are on. |
| Sound | Sound on. / Sound off. | The sound is on. / The sound is off. |
| Anything else fails | That did not work here. | That did not work. |
| Number | That is not a number. / It can be ${a} to ${b}. | Please type a number. / Please type a number from ${a} to ${b}. |
| Link copied | Link copied. / The link is in the address bar. | Link copied. / Copying did not work. You can copy the link from the address bar. |
| Making a picture or film | Making the picture. / Making the film, ${p}%. | Making the picture. / Making the film: ${p}% done. |
| Ready | Ready. Save puts it on this computer; nothing is sent. | The file is ready. Press Save to download it. Nothing is sent anywhere. |
| No sound in the film | It is silent, because Sound is off. | The film has no sound, because the sound is off. |
| Cancelled | Stopped. Nothing was made. | Cancelled. Nothing was saved. |
| No film possible | This browser cannot make a film. A picture still works. | This browser cannot make a film, but you can still save a picture. |

## The row of controls (`engine/ui/row.js`)

| Where | Old words | New words |
|---|---|---|
| Buttons | One step, Ten steps | One step, Ten steps |
| Speed, spoken | Speed ${v} | ${v} times the normal speed |
| Buttons | Hold, Swap | Hold to compare, Swap |
| Buttons | Picture or film, Stamp, Copy link, Start again | Picture or film, Save to list, Copy link, Restart |
| Page title | Keep this | Picture or film |
| Shape | wide, square, tall | wide, square, tall |
| Buttons | Picture, Film, Copy link, Cancel | Make a picture, Make a film, Copy link, Cancel |
| Links | Save the picture / Save the film, ${s} s | Save picture / Save film (${s} seconds) |
| Notes | Say what is there / Note before / Next note / Keys | Describe the picture / Previous note / Next note / Keys |
| Tick box | letter keys | letter shortcuts |
| Spoken | Pages / Page / Making | Sections / Section / Progress |

## Errors in `clip.js`

These reach a visitor only as "That did not work.", as far as the code of `films.js` shows: it replaces every error of its own. They can stay as they are.

## Questions
1. Browsers named in "Please try an up-to-date version of Chrome, Edge or Safari": to be checked on the day of release. If it cannot be checked, leave that sentence out.

## For the set after the board

Not on the page yet. The same words in all six worlds.

| Where | New words |
|---|---|
| Explanation page, button beside the "Show me" just pressed | Undo (spoken: Undo Show me) |
| Beside it, the first time only, if the visitor had changed something | Undo brings back what you had before. |

## The 1991 screens: lists in which nothing is chosen

| Label and world | Present words | New words |
|---|---|---|
| Picture (Mandelbrot) | None | Choose a picture |
| File (Mandelbrot, Forgeries, Attractors, Chaos Game, Toy Universes) | None | Choose a 1991 file |
| Full screen (Forgeries) | None | All four pictures (with the label "Show" in place of "Full screen") |

Toy Universes, in the line under the picture that always shows, after for example "Hodge: Number 31, Increment 5.", wherever the page limits the speed because of flashing:

| Place | Present words | New words |
|---|---|---|
| Line under the picture | (none) | The speed is limited here to avoid rapid flashing. |

## The 1991 screens: colours and keys

| Place | New words |
|---|---|
| Note above "Colours": Toy Universes, Attractors | In the old program the colours could also keep moving by themselves. We left that out here, because together with this picture it would flash. |
| Note above "Colours": Mandelbrot, Chaos Game, Magnets | The old program moved its colours as fast as the computer could. This page moves them more slowly, so that they do not flash. |
| Buttons | Keep them moving. Move them the other way. Stop the colours. |
| Buttons | Next colours. Random colours. Grey. One step forward. One step back. Original colours. Slower. Faster. |
| Beside a key | Change to the next colours, to random colours, or back to the original colours. |
| Beside a key | Move the colours one step forward or one step back. |
| Beside a key | Keep the colours moving, change their direction, or stop them. |
| Beside a key | Make the colours move slower or faster. |
| Beside a key | Yorke: go to the next setting. With Shift, go back to the first one. |
| Beside a key | Add a point at the arrow. Click or tap the picture first to move the arrow. In the logistic displays: start again from a random number. |
| Beside a key | Lorenz: show or hide the trails of the aeroplanes. |
| Beside a key | Use fewer steps for each dot. With Shift, use more. Dots already drawn stay as they are. |
| Beside a key | Make the bands of colour wider. With Shift, make them narrower. |
| Beside a key | Everything back to the numbers at the start. |
| Beside a key | Cubic Mandelbrot: from the next picture on, centre the view on the point given by the two numbers that vary across the picture. Press again to switch this off. |
| What is different from the old program | Shift W stops here at the narrowest bands the old program had numbers for. The old program went on beyond that and took its colours from another part of the memory. |
| Beside a key | Use random colours each time the picture is cleared. Press again to switch this off. |
| What is different from the old program | We left out the help pages, menus, the colour editor and picture files. Their buttons open the lists on this page instead. |
