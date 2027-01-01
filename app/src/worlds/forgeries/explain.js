// The text behind "What’s going on here?". Made from EXPLAIN.md, which also has the sources and what each `show` must do. Change that first.
export default {
  "rivers": {
    "title": "Hills and rivers",
    "first": "ridge",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "The sand begins as smooth, dry dunes made by the computer, and after a moment it starts to rain. Each drop runs downhill and takes a little sand with it, and where water happens to gather it runs deeper and moves more sand. A channel that is slightly deeper than its neighbours draws in their water as well, and so it grows faster than they do. After a while a few of these channels have become rivers with side valleys.",
          "Two drops that start side by side on a ridge can end up in different rivers, far apart. The rivers themselves are much harder to disturb. If you run the same rain again with one drop missing, they nearly always end up in the same places, because each river is the work of many thousands of drops."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "In 1978 Loren Carpenter was making computer pictures of new aircraft for Boeing in Seattle. The company’s publicity photographs always seemed to have a mountain in the background, so he wanted mountains too. A computer of that time had trouble with a hundred triangles, and a believable mountain needs millions. Then he found a book by Benoit Mandelbrot in a shop, read it twice, and within three days had mountains on his screen. He began with a few large triangles, divided each into four smaller ones, moving the new corners a little at random, and did the same again to the small ones.",
          "Two years later he showed a short film at a conference, a flight through mountains made by a computer. The audience stood up and shouted for it to be shown again, and Lucasfilm gave him a job. There he helped to make a whole planet for the second Star Trek film.",
          "Richard Voss, who worked with Mandelbrot at IBM, called computer landscapes of this kind fractal forgeries. The dunes on this page are also calculated, and simulated rain then cuts the valleys."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Drop two on a ridge.",
            "text": "Two drops start side by side, and the gold and silver lines show how far apart they end.",
            "show": "ridge"
          },
          {
            "title": "Leave out one drop.",
            "text": "The rain that made the rivers falls again without one of its drops, and the page compares the new rivers with the old.",
            "show": "less"
          },
          {
            "title": "Change all the rain.",
            "text": "Just as many drops fall, but in different places. When only a single drop is left out, the rivers nearly always stay in place. This change moves many of the smaller streams and some of the large rivers, and the page tells you what share of the streams has moved.",
            "show": "rain"
          },
          {
            "title": "Start with rougher sand.",
            "text": "The large hills stay as they are, and many smaller ones are added before it rains.",
            "show": "rough"
          },
          {
            "title": "Bend the sand into a planet.",
            "text": "The hills are wrapped round a ball, and a sea is added.",
            "show": "planet"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "The roughness is a sum of many waves of different lengths, added to the dunes. Random numbers decide the exact height of each wave, but on average the short waves are lower than the long ones. How much lower decides the roughness, which is given as a fractal dimension between 2 for a smooth surface and 3. The slider here goes up to 2.5. At the beginning there are only the broad dunes and some faint wind ripples.",
          "For the rain, the sand is divided into 768 × 768 cells. The page keeps count of the water and the sand in every cell. Water flows towards lower cells, fast water picks up sand, slow water lets it fall, and slopes that are too steep slide.",
          "A real landscape takes far longer, and has rock of different hardness, plants, and hills that rise while they are worn down. What you have here is closer to a sand table in a classroom, where you can see how the process works.",
          "In CHAOS: The Software, the 1991 program by Autodesk on which this site is based, the hills came from waves in the same way, and it could show them as a mountain, clouds, a planet or a map. This page shows the mountain, the planet and the map, but not the clouds. The rain, the rivers and the drops are our addition. On our planet the back is a mirror image of the front."
        ],
        "read": [
          {
            "text": "*The Science of Fractal Images*, edited by Heinz-Otto Peitgen and Dietmar Saupe, in which Richard Voss and others explain how it is done"
          }
        ]
      }
    ]
  },
  "shore": {
    "title": "The length of a shore",
    "first": "measure",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "The page works out where the shore would be if water covered about a third of the sand, and if there are several shores, it takes the longest. Planet, Mountain and Map show that water, but the picture of the sand does not. To measure it, the page walks a ruler along the shore from end to end and counts the steps. The line on the sand shows those steps. A long ruler cuts straight across the small bays. A shorter one has to go into them, so the same shore comes out longer. Each time you choose a shorter ruler, there are more bends for it to follow, and the length goes up again."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "Lewis Fry Richardson was an English scientist and a Quaker. In the First World War he had served with an ambulance unit, and later he tried to study the causes of war with numbers. He wondered whether countries with a long common border fight more often, and so he looked up how long the borders were. The figures disagreed. For the border they share, Spain and Portugal gave two different lengths, 987 kilometres and 1,214.",
          "Richardson took maps and measured for himself with a pair of dividers. The smaller the step he set them to, the longer every winding border and coast became, and he never reached a final figure.",
          "His results were printed in 1961, eight years after his death, and might have been overlooked. Benoit Mandelbrot came across them and wrote a short article for the journal *Science* in 1967 with the title “How Long Is the Coast of Britain?” Mandelbrot suggested measuring how quickly the length grows as the ruler gets shorter. The answer is a number that says how winding a coast is, and this idea was one of the starting points of fractal geometry."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Measure the shore.",
            "text": "The page finds the longest shore and walks a ruler along it. Each straight piece of the line is one step of the ruler.",
            "show": "measure"
          },
          {
            "title": "Use the shortest ruler.",
            "text": "A much shorter ruler follows bends that a long one misses, and so the shore comes out longer.",
            "show": "short"
          },
          {
            "title": "Measure a rougher shore.",
            "text": "On rougher sand, changing to a shorter ruler makes a greater difference to the length.",
            "show": "roughshore"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "There are five rulers, from 1/8 to 1/128 of the width of the sand, each half as long as the one before. If a shore with fractal dimension *D* is measured with a ruler of length *r*, the result grows roughly like *r* to the power 1 − *D*. For a smooth line *D* is 1, and the length does not change. For the west coast of Britain, Mandelbrot gave *D* as about 1.25. With that value, a ruler half as long gives a shore about 19% longer.",
          "The increase cannot go on for ever, here or on a real coast. Our shore is traced through the cells of a grid, and nothing on it is finer than a cell.",
          "The last step of the ruler rarely ends exactly at the end of the shore, so the lengths for the two longest rulers are only rough. If you start from the other end you may get a slightly different figure."
        ],
        "read": [
          {
            "text": "Benoit Mandelbrot, “How Long Is the Coast of Britain?”, *Science* 156 (1967), page 636. It is only three pages long."
          }
        ]
      }
    ]
  }
};
