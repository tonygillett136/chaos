// The text behind "What’s going on here?". Made from EXPLAIN.md, which also has the sources and what each `show` must do. Change that first.
export default {
  "spirals": {
    "title": "Waves that turn into spirals",
    "first": "cut",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "The rule behind this sand says nothing about spirals, but they usually appear when a long wave is broken. Each broken end curls round into the sand behind it. The sand passes each wave on from one small patch to the next. A patch lies flat until enough of the sand beside it is raised, and then it rises too. Afterwards it sinks back and has to rest for a moment before anything can raise it again. That rest is why a wave only moves forwards: the sand in front is ready, and the sand behind is still resting.",
          "At a broken end there is flat sand to the side. The wave spreads into it, and then round into the sand behind, once that has rested. The end goes on turning about the same spot and sends out one new wave after another. After a cut right through a long wave, the wave itself soon closes again, but usually a piece of it stays behind, and the two ends of that piece wind up into two spirals. If only the front of the wave is cut, nothing is left behind. A small wave that is cut in two can grow back into two whole waves instead."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "In the early 1950s a Russian chemist, Boris Belousov, mixed a solution that should have changed from yellow to colourless and stayed that way. The yellow came back after about a minute, faded, and came back again. One journal refused his report, and another wanted it cut down to a letter. Belousov gave up, and published only a short note in the proceedings of a conference. Years later a student, Anatol Zhabotinsky, took up the recipe and showed that Belousov had been right.",
          "In a thin layer in a dish, a version of this mixture lies quiet and red until something starts a blue wave. The American biologist Arthur Winfree had convinced himself that such a wave could only keep turning if the layer had a hole in it for the wave to turn around. When he tried it on 10 October 1970, there were spirals turning steadily in a dish without any hole, which he called “a bewildering surprise”.",
          "Waves like these have since been seen in colonies of slime mould and in heart muscle, where a turning spiral can upset the beat of the heart. The sand here follows a simple model of the same kind of wave."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Cut a wave.",
            "text": "One long wave is cut in the middle, and both of the cut ends curl up into spirals.",
            "show": "cut"
          },
          {
            "title": "Make the cut slightly to one side.",
            "text": "The page runs two copies of the same sand at once, and in the second the cut is slightly to one side. Gold marks where the two differ, and after a while the page tells you how large the difference is.",
            "show": "shift"
          },
          {
            "title": "Watch the small waves travel.",
            "text": "In this version of the rule, raised sand holds back the sand around it, and only small waves survive. Each keeps about the same size and travels on its own.",
            "show": "swim"
          },
          {
            "title": "Cut a small wave in two.",
            "text": "One of the small waves is cut along its path, the direction in which it travels. If both halves survive, each grows to full size again.",
            "show": "halve"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "There are 304 × 171 patches, and each has two numbers. The first, *u*, is how strongly the patch is raised, and the second, *v*, is how tired it is.",
          {
            "formula": "d*u*/d*t* = *u*(1 − *u*)(*u* − (*v* + *b* + *gS*)/*a*)/*e* + the flow of *u* from the neighbouring patches"
          },
          {
            "formula": "d*v*/d*t* = *u* − *v*"
          },
          "With *g* = 0 this is a model that Dwight Barkley published in 1991. Here *b* is a threshold, *a* sets the width of the waves, *e* is a delay, and *g* says how strongly the raised sand around a patch holds it back. *S* is an average of *u* around the patch. The spirals use *a* = 0.75, *b* = 0.06, *e* = 0.02 and *g* = 0. For the small waves, *b* is 0.07 and *g* is 2.5. We found these numbers by trying many, and small waves held together in this way were known before.",
          "A real reaction has many more substances in it, and heart muscle is more complicated still. The left edge of the sand is joined to the right edge and the top to the bottom. The heights of the dunes, the colours and the sliding of the grains are ours, and the rule never looks at them."
        ],
        "read": [
          {
            "text": "*When Time Breaks Down*, by Arthur Winfree, about waves in chemistry and in the heart"
          }
        ]
      }
    ]
  },
  "hodge": {
    "title": "Hodge, a rule from 1991",
    "first": "hodge",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "Curling waves form here, made by numbers that climb and fall. Each square cell of the sand holds a whole number, drawn as a height and a colour. The number climbs to the highest value allowed, drops to 0 and later starts again. While a cell climbs, it takes the average of its eight neighbours at every step and adds a little. After the drop it stays at 0 until the average of its neighbours is at least 1. When Hodge begins from random numbers, blots form first, and the waves come after about twelve seconds."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "Hodge was invented by Martin Gerhardt and Heike Schuster at the University of Bielefeld in Germany, and their name for it was the hodgepodge machine. The two told it as the story of a disease. The number in a cell says how ill it is. A healthy cell stays well until its neighbours are ill enough to infect it. After that it usually gets worse from step to step, and once it has been as ill as it can be, it is suddenly well again. On the screen this imaginary epidemic produced spirals like those seen in certain chemical mixtures, although the rule has nothing to do with chemistry.",
          "A. K. Dewdney described the machine in his *Scientific American* column in August 1988. The version here comes from CHAOS: The Software, the 1991 program by Autodesk on which this site is based. The writer and mathematician Rudy Rucker wrote this part of the program."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Watch Hodge begin.",
            "text": "The grid starts from random numbers, and you can watch the first blots turn into waves.",
            "show": "hodge"
          },
          {
            "title": "Make the cells climb more slowly.",
            "text": "Normally a climbing cell adds 5 to the average of its neighbours. Here it adds only 2, so it takes more than twice as long to go from 0 to the top and back, and the neat spirals break up into irregular patches.",
            "show": "slow"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "The numbers run from 0 to *n*, which is 31 at first. A cell between the two ends takes the average of its eight neighbours plus the increment *i*, which is 5 at first, but never more than *n*. A cell at *n* goes to 0, and a cell at 0 starts to climb once the average of its neighbours, rounded down, is at least 1. Hodge in the 1991 program differs from Gerhardt and Schuster’s own version in some details.",
          "All the cells change at the same moment, and everything is done in whole numbers. The rules are the ones from 1991, and we compared ours with pictures of the old program cell by cell. The heights and the sand are ours, and so are the colours."
        ],
        "read": [
          {
            "text": "A. K. Dewdney, “The Hodgepodge Machine Makes Waves”, *Scientific American*, August 1988"
          }
        ]
      }
    ]
  },
  "eat": {
    "title": "Eat, a rule from 1991",
    "first": "eat",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "Large spirals form here, made by cells that eat one another. Each square cell of the sand belongs to one of nine kinds, drawn as heights and colours. The kinds are arranged in a ring, and each kind is eaten by the next. At every step a cell looks at one of its eight neighbours, picked at random. If that neighbour is of the kind that eats it, the cell turns into that kind too. Small patches form first, and the spirals follow within about half a minute."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "The mathematicians David Griffeath and Bob Fisch studied rules of this kind in the 1980s. What such a rule would do on a flat grid was a mystery until the two ran it on a machine built for such experiments and saw spirals form. It came as a surprise that this seemed to happen with any number of kinds from three upwards. The version here comes from CHAOS: The Software, the 1991 program by Autodesk on which this site is based, in a part written by Rudy Rucker."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Watch the spirals form.",
            "text": "The cells start as a random mixture. Patches of one kind appear, and then bands of all nine kinds that curl up into spirals.",
            "show": "eat"
          },
          {
            "title": "Let every neighbour eat.",
            "text": "Normally only one neighbour, picked at random, can eat a cell at each step. Here any of the eight can, and the pattern settles within a few seconds and stays very fine.",
            "show": "every"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "The kinds are numbered from 0 to *m* − 1, where *m* is 9 at first. A cell takes the next number if the neighbour it asks already has it, and after *m* − 1 the count goes back to 0. We also ran the version in which all eight neighbours are asked, from two random starts. Within thirty steps every cell was being eaten at every step, so the whole pattern came back after nine steps.",
          "All the cells change at the same moment, and everything is done in whole numbers. The rules are the ones from 1991, and we compared ours with pictures of the old program cell by cell. The heights and the sand are ours, and so are the colours."
        ],
        "read": [
          {
            "text": "A. K. Dewdney, “The Hodgepodge Machine Makes Waves”, *Scientific American*, August 1988. It is about Hodge, a rule of the same family."
          }
        ]
      }
    ]
  },
  "nluky": {
    "title": "NLUKY, a rule from 1991",
    "first": "maze",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "With its usual numbers, NLUKY makes waves that have square corners and look like a maze. Each square cell of the sand can be switched on by its neighbours, and after it has been on it has to rest. A cell that is off switches on when two or three of its eight neighbours are on. It stays on only while exactly two of them are on, and afterwards it rests for seven steps. The five letters of the name stand for five numbers you can change, which are explained under The maths."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "The writer and mathematician Rudy Rucker devised NLUKY as a single description for two rules that were already known. One was John Conway’s Game of Life, which became famous in 1970. The other was Brian Silverman’s Brain, in which a cell has to rest after it has been on. It turned out that many other settings make spirals. The rule was part of CHAOS: The Software, the 1991 program by Autodesk on which this site is based."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Cut a maze.",
            "text": "NLUKY makes waves with square corners. The page cuts through them, and the pattern grows back over the gap.",
            "show": "maze"
          },
          {
            "title": "Try the Game of Life.",
            "text": "John Conway’s Game of Life, a famous rule from 1970, is one of the settings of NLUKY. A cell switches on when exactly three of its neighbours are on, and stays on with two or three. The sand is busy at first and then thins out.",
            "show": "life"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "*L* and *U* are the fewest and the most active neighbours that switch a cell on, *K* and *Y* are the same for keeping it on, and *N* is how many steps it rests afterwards. In the order of the name, the maze is 7, 2, 3, 2, 2 and the Game of Life is 0, 3, 3, 2, 3.",
          "All the cells change at the same moment, and everything is done in whole numbers. The rules are the ones from 1991, and we compared ours with pictures of the old program cell by cell. The heights and the sand are ours, and so are the colours."
        ],
        "read": [
          {
            "text": "A. K. Dewdney, “The Hodgepodge Machine Makes Waves”, *Scientific American*, August 1988. It is about Hodge, a rule of the same family."
          }
        ]
      }
    ]
  },
  "tube": {
    "title": "Tube, a rule from 1991",
    "first": "tube",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "Here whole patches of sand come to rise and sink together. Each square cell of the sand is a worm that lives in a tube, and the sand is raised where worms are out. A worm stays out until three or more of its eight neighbours are out as well, which alarms it. The worm takes a few steps to react, then hides for a while and comes out again. When Tube begins from a random start, neighbouring worms soon fall into step, and that is how the patches form."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "Norman Margolus and Tommaso Toffoli published this rule in 1987 in their book *Cellular Automata Machines*. The two were interested in the chemical mixture whose waves turn into spirals, and compared it to a reef of tubeworms, which stretch out to feed and draw back when they are disturbed. The version here comes from CHAOS: The Software, the 1991 program by Autodesk on which this site is based, in a part written by Rudy Rucker."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Watch the patches grow.",
            "text": "The worms start at random. Within a minute there are large patches that come out and hide together, with curled shapes along their edges.",
            "show": "tube"
          },
          {
            "title": "Make the worms more nervous.",
            "text": "Normally a worm takes fright when three of its neighbours are out. Here two are enough, and then the large patches do not form and the pattern stays very fine.",
            "show": "nervous"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "A worm that is out counts the neighbours that are out. If the count is 3 or more, the worm takes a few steps to hide. It stays hidden for four steps and then comes out. An alarmed worm still counts as being out until it has hidden.",
          "All the cells change at the same moment, and everything is done in whole numbers. The rules are the ones from 1991, and we compared ours with pictures of the old program cell by cell. The heights and the sand are ours, and so are the colours."
        ],
        "read": [
          {
            "text": "A. K. Dewdney, “The Hodgepodge Machine Makes Waves”, *Scientific American*, August 1988. It is about Hodge, a rule of the same family."
          }
        ]
      }
    ]
  }
};
