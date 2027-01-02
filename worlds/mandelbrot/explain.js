// The text behind "What’s going on here?". Made from EXPLAIN.md, which also has the sources and what each `show` must do. Change that first.
export default {
  "set": {
    "title": "The Mandelbrot set",
    "first": "seahorse",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "The black shape is the Mandelbrot set. Every place in the picture stands for a number, called c, and the page does a small sum with that number again and again. If the answers stay small however long you go on, the place is black. Everywhere else they sooner or later run away, and the colour of the sand depends on how soon. The sum begins with 0, and each time the page squares the last answer and adds c. The number c has two parts, which give its place on the map of the whole set, one from left to right and the other up and down. (Numbers with two parts have a squaring rule of their own, which you will find under The maths.) The wall around the black hole marks the edge of the set, and its height is our choice.",
          "Close to the edge, a very small step can decide between staying and running away, so the edge is full of detail at every size. As the view zooms in, you will meet small copies of the whole black shape."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "Benoit Mandelbrot worked at IBM, where he could use computers at a time when few mathematicians were interested in them. In late 1979 he began to get recognisable pictures of this shape. They were crude printouts, and the black figure in the middle was surrounded by specks that could easily have been dirt or spilt ink. Mandelbrot had some of them calculated again on a larger scale, and found that they were real. Each speck was a small copy of the black figure, with smaller copies around it.",
          "In the early 1980s Adrien Douady and John Hubbard proved that all of these copies are joined to the large figure by threads too fine for any printer, so that the whole set is a single piece. Robert Brooks and Peter Matelski had printed a rough picture of the same shape slightly earlier, in a paper that hardly anyone noticed until years later."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Zoom in from the beginning.",
            "text": "The view starts with the whole set and goes down to a copy 640 million times smaller, then on to two more, each much smaller than the last.",
            "show": "dive"
          },
          {
            "title": "Find pi.",
            "text": "Between the two largest black parts is a narrow neck. The page takes a point just above the neck and counts how many times the sum must be done before the answer runs away. The count multiplied by the distance from the neck comes close to pi, as Dave Boll, a student in Colorado, found in 1991.",
            "show": "pi"
          },
          {
            "title": "Visit Seahorse Valley.",
            "text": "This is the valley above the neck between the two largest black parts. It is one of the pictures that came with CHAOS: The Software, the 1991 program by Autodesk on which this site is based.",
            "show": "seahorse"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "The rule is *z* → *z*² + *c*, starting from *z* = 0. Both *z* and *c* are complex numbers, which have two parts, and the two parts of *c* are the position across and up on the map of the whole set. (The picture turns on the way down.) A number with the parts *a* and *b* has a square with the parts *a*² − *b*² and 2*ab*. If a value of *z* ever lies more than 2 away from 0, the values are certain to run away. Each round of the sum is called an iteration. The page counts the iterations until that happens and gives up after a limit, which you can change. Black therefore means “has not run away so far”, and close to the edge a higher limit can turn a black grain into a coloured one.",
          "The square of a number is easy to calculate, but after many zooms an ordinary computer number has too few digits to tell two neighbouring grains apart. The page works out one point with as many digits as it needs and then calculates how every other grain differs from that point.",
          "In Boll’s experiment, a point 0.001 above the neck runs away after 3,143 iterations, which gives 3.143. Ten times closer, there are 31,417.",
          "Mitsuhiro Shishikura proved in 1991 that the edge has fractal dimension 2, as high as a set in a flat picture can have.",
          "The values of *c* along the middle line, from −2 to 1/4, are the logistic map of the Strange Attractors world in another form: *c* = *r*(2 − *r*)/4.",
          "The heights of the sand, the choice of colours and the way down are ours. The 1991 program drew the set in flat colours, and it also had cubic sets, which use *z*³ in place of *z*². The page has its pictures as well."
        ],
        "read": [
          {
            "text": "Aaron Klebanoff, “π in the Mandelbrot Set”, *Fractals*, 2001"
          },
          {
            "text": "*Dynamics in One Complex Variable*, by John Milnor"
          }
        ]
      }
    ]
  },
  "julia": {
    "title": "Julia sets",
    "first": "two",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "Each place in this picture is a number to start from. The page squares it, adds a fixed number called c, and does the same to the answer again and again, and there is a black hole in the sand where the answers never run away. The outline of the black is the Julia set. The ball jumps from each answer to the next. When only one Julia set is showing, you can click to drop the ball somewhere else.",
          "There is a different Julia set for every c, and for this sum only two kinds are possible. Either the set is in one piece, or it has broken up into dust, with no two points of it joined. The points of a dust set are too fine to draw, so you see no black there. The crumbs lie close to the set, where the numbers take a long time to run away, and the closer they are, the larger they are. The numbers under the crumbs and on the dark grey ground between them all run away in the end. The Mandelbrot set shows which kind you will get. If c lies in the black part of the Mandelbrot set, its Julia set is in one piece, and if not, it is dust."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "Gaston Julia was a young French soldier when a bullet hit him in the face in January 1915. Many operations could not repair the damage. He lost his nose, and wore a leather strap across his face for the rest of his life. Between the operations, often in his hospital bed, he went on with mathematics.",
          "In 1918, aged 25, he published 199 pages about what happens when a calculation is repeated on its own answers. The work won a grand prize of the French Academy of Sciences. Another Frenchman, Pierre Fatou, had been working on the same questions and had found many of the same results. Neither of them could see more than a rough idea of the shapes they were describing, because a picture like this one takes millions of sums.",
          "Julia’s work was largely forgotten for about fifty years. One of his students in the 1940s had been Benoit Mandelbrot, who returned to it in the 1970s and had the sets drawn by computer. Those drawings led him to the Mandelbrot set."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Compare two Julia sets.",
            "text": "The two values of c are close together, but one lies just inside the Mandelbrot set and the other just outside. The first Julia set stays in one piece and the second breaks up into dust.",
            "show": "two"
          },
          {
            "title": "Follow a ball around three places.",
            "text": "The ball jumps from each answer to the next. For the value of c used here, a ball dropped near the middle soon goes round and round between three places.",
            "show": "ball"
          },
          {
            "title": "Set c to 0.",
            "text": "When c is 0, the sum only squares the number, and the Julia set is a perfect circle, which you see here from an angle.",
            "show": "circle"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "The rule is again *z* → *z*² + *c*, now with *c* fixed and a different first *z* for every grain. Strictly speaking, the black part is called the filled Julia set, and the Julia set is only its edge. When the set is dust the two are the same.",
          "Fatou and Julia proved that one number decides everything. If the values that start from 0 stay small, the Julia set is in one piece. If they run away, it is dust. The Mandelbrot set is the collection of all *c* for which the values from 0 stay small, so it is a map of the Julia sets that are in one piece.",
          "In the comparison, the first *c* is −0.737 + 0.109i and the second is −0.755 + 0.117i. The part with the i is its position up and down in the Mandelbrot set. With the second *c*, the values that start from 0 have run away after 26 rounds of the sum. Both balls start from 0. When the picture opens, their first 16 steps have already left their marks, and the balls have begun to move apart. The ball that goes round three places uses −0.12 + 0.74i.",
          "Real dust of this kind is too fine for any screen. The page draws crumbs instead, larger where the set is nearer, and their size and spacing are ours. CHAOS: The Software, the 1991 program by Autodesk on which this site is based, could also show the Julia set of any point."
        ],
        "read": [
          {
            "text": "*Dynamics in One Complex Variable*, by John Milnor"
          },
          {
            "text": "Gaston Julia’s own memoir of 1918, in French, which is free to read on the Numdam site"
          }
        ]
      }
    ]
  }
};
