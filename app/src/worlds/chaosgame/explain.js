// The text behind "What’s going on here?". Made from EXPLAIN.md, which also has the sources and what each `show` must do. Change that first.
export default {
  "fern": {
    "title": "A fern from four rules",
    "first": "game",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "This fern is made with only four rules. Each rule says how to shrink, turn and move the whole plant so that it covers one part of itself. One rule makes the stem, two make the lowest leaves on the left and right, and the fourth copies the whole plant, slightly smaller, a little higher up. Repeated again and again, the fourth rule makes all the other leaves. That is why every leaf looks like the fern it grows on. You can pull a leaf, and the whole plant changes with it.",
          "The chaos game is a way to draw the fern with one grain of sand. Dice choose one of the four rules, some more often than others. The grain jumps to where that rule sends it and leaves a mark there, and the dice are thrown again. For a while the marks look like a mess. After some five hundred jumps you can guess that a fern is coming, and after twenty thousand it is plain to see. It makes no difference where the grain starts. Every rule brings things closer together, so two grains given the same throws of the dice will, after about thirty jumps, be in practically the same place."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "Michael Barnsley, a British mathematician, worked on this at the Georgia Institute of Technology in the 1980s. He wanted to begin with a picture from nature and find the rules that draw it. His answer was to cover the picture with smaller copies of itself, as if making a collage. If the copies cover it well, then the rules that made those copies will draw something very close to the picture.",
          "For a fern called black spleenwort, four copies were enough. Each takes six numbers to describe, so a whole plant fitted into twenty-four numbers, and Barnsley saw a way to store photographs in very little space. With Alan Sloan he founded a company in 1987, and its method was later used for pictures in Microsoft’s Encarta, an encyclopedia sold on compact disc."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Let one grain draw the fern.",
            "text": "The sand is cleared away and a single grain starts to jump. At first you can watch the dice choose the rule for each jump.",
            "show": "game"
          },
          {
            "title": "Throw the sand somewhere else.",
            "text": "A new handful of sand falls well away from the plant and still forms the same fern.",
            "show": "throw"
          },
          {
            "title": "Zoom into a leaf.",
            "text": "The leaf fills the view, and it has leaves of its own that you can zoom into next.",
            "show": "leaf"
          },
          {
            "title": "Take away one of the leaf rules.",
            "text": "Without the rule for the lowest right-hand leaf there is nothing on that side to copy, so the fern has leaves on the left only.",
            "show": "side"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "Each rule takes a point (*x*, *y*) to a new one:",
          {
            "formula": "*x*′ = *ax* + *by* + *e*"
          },
          {
            "formula": "*y*′ = *cx* + *dy* + *f*"
          },
          "Six numbers describe a rule, and a seventh, its share, says how often the dice choose it. The shares decide how the sand is spread, but the finished shape stays the same as long as no share is 0. John Hutchinson proved in 1981 that rules which shrink all distances have exactly one shape that is made up of its own copies in this way.",
          "Our fern has numbers of its own, which we fitted to a leaf we drew ourselves. In the four shares, the rule for the rest of the plant gets about 78 throws in 100, the two leaves about 10 and 11, and the stem about 1. Barnsley’s own twenty-four numbers belong to the shape called Fern under More, which came with CHAOS: The Software, the 1991 program by Autodesk on which this site is based.",
          "When the show or a pull moves the plant, all the sand moves at once, because the page works out each grain’s place directly from its list of rules. Only in the game does a single grain jump from place to place as the dice fall. The height of the leaves above the ground, the swaying and the colours are ours, because the mathematics itself makes a flat fern. The page also spreads the sand on the stem evenly."
        ],
        "read": [
          {
            "text": "*Fractals Everywhere*, by Michael Barnsley"
          }
        ]
      }
    ]
  },
  "shapes": {
    "title": "Shapes from other rules",
    "first": "triangle",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "The sand now follows a different set of rules, and so it forms a different shape. The game is otherwise the same. Each rule still copies the whole shape on to one of its parts, and a grain that jumps by those rules will end up drawing it.",
          "The simplest one to understand is Sierpiński’s triangle, which has three rules. Each of them moves the grain half of the way towards one corner. Going half-way to a corner always takes a grain inside the triangle to the small triangle at that corner, so it can never come down in the large hole in the middle. After the next jump it cannot be in the middle of any of the three small triangles either, and so on for smaller and smaller holes."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "The Polish mathematician Wacław Sierpiński described this triangle in 1915. He was interested in it as a very strange kind of curve. Stonemasons in Rome had been laying patterns like it since the Middle Ages. In 2011 Laura Tedeschini Lalli and Elisa Conversano described medieval church floors there, and in every example they found there were triangles inside triangles inside triangles.",
          "The triangle also turns up in arithmetic. In Pascal’s triangle every number is the sum of the two above it. If only the odd numbers are coloured, and there are enough rows, the coloured numbers form the same pattern."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Start with the triangle.",
            "text": "The sand forms Sierpiński’s triangle from its three rules.",
            "show": "triangle"
          },
          {
            "title": "Play the game on the triangle.",
            "text": "One grain jumps again and again, each time half-way to one of the three corners. After the first few jumps, the holes in the triangle stay empty.",
            "show": "trianglegame"
          },
          {
            "title": "Look at a dragon.",
            "text": "This curled shape has only two rules. It came with CHAOS: The Software, the 1991 program by Autodesk on which this site is based.",
            "show": "dragon"
          },
          {
            "title": "Make a new shape.",
            "text": "The page picks new rules at random. Every press gives a different shape.",
            "show": "surprise"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "For the triangle, the three rules halve both coordinates and then add a different amount for each corner. The triangle is made of three copies of itself, each half as large. Its fractal dimension is therefore log 3 / log 2, about 1.585, which is more than a line and less than a filled area.",
          "The page cannot make a shape from every set of rules. If the rules stretch more than they shrink, the grain wanders off, and the page tells you that no shape would form. When you ask for a new shape, the page throws away sets that would give a poor picture, such as a line or scattered dust.",
          "The 1991 program came with 21 shapes and more in files, and you will find them under More with their old names and views. Its records do not say who found the numbers for most of them. The 1991 screen shows the same shapes in the old colours. Shapes without a stem are coloured by rule, so each colour marks the part of the shape that one rule makes."
        ],
        "read": [
          {
            "text": "*Chaos and Fractals*, by Heinz-Otto Peitgen, Hartmut Jürgens and Dietmar Saupe, chapter 6"
          }
        ]
      }
    ]
  }
};
