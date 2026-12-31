// The text behind "What’s going on here?". Made from EXPLAIN.md, which also has the sources and what each `show` must do. Change that first.
export default {
  "set": {
    "title": "The Mandelbrot set",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "Every place in this picture stands for a number, called c. The number has two parts. When you see the whole set, one part is the position from left to right and the other is the position up and down. For each c the page does the same small sum again and again: square the last answer and add c. The sum begins with 0. For some values of c the answers stay small however long you go on, and those places are black. Together they make up the Mandelbrot set. Everywhere else the answers sooner or later run away, and the colour of the sand depends on how soon.",
          "Close to the edge, a very small step can decide between staying and running away, so the edge is full of detail at every size. As the view zooms in, you will meet small copies of the whole black shape. Each one is slightly bent, and the threads and spirals around it depend on where in the big shape it lies."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "Benoit Mandelbrot worked at IBM, where he could use computers at a time when few mathematicians were interested in them. In late 1979 he began to get recognisable pictures of this shape. They were crude printouts, and the black figure in the middle was surrounded by specks that could easily have been dirt or spilt ink. Mandelbrot had some of them calculated again on a larger scale, and found that they were real. Each of those specks was an island with nearly the same outline as the mainland, and it had smaller islands of its own.",
          "The small copies you meet on the way down are islands of this kind. In the early 1980s Adrien Douady and John Hubbard proved that all of them are joined to the mainland by threads too fine for any printer, so that the whole set is a single piece. The two mathematicians also gave the set Mandelbrot’s name. Robert Brooks and Peter Matelski had printed a rough picture of the same shape slightly earlier, in a paper that hardly anyone noticed until years later."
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
            "text": "In 1991 Dave Boll, a student in Colorado, was checking how thin the neck is between the two largest black parts. At a point just above it he counted how many times the sum must be done before the answer runs away, and multiplied that by the distance from the neck. The result was close to pi. The page does the same for one such point, and the nearer the point is to the neck, the closer you get.",
            "show": "pi"
          },
          {
            "title": "Visit Seahorse Valley.",
            "text": "This place lies between the two largest black parts. It is one of the pictures that came with CHAOS: The Software, the 1991 program by Autodesk on which this site is based, and here you see it in sand.",
            "show": "seahorse"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "The rule is *z* → *z*² + *c*, starting from *z* = 0. Both *z* and *c* are complex numbers, which have two parts, and the two parts of *c* are the position across and up on the map of the whole set. (The picture turns on the way down.) If a value of *z* ever lies more than 2 away from 0, the values are certain to run away. Each round of the sum is called an iteration. The page counts the iterations until that happens and gives up after a limit, which you can change under More. (For smoother colours it follows the values further, until they are 1,000 away from 0.) Black therefore means “has not run away so far”, and close to the edge a higher limit can turn a black grain into a coloured one.",
          "The square of a number is easy to calculate, but after many zooms an ordinary computer number has too few digits to tell two neighbouring grains apart. The page works out one point with as many digits as it needs and then calculates how every other grain differs from that point.",
          "In Boll’s experiment, a point 0.001 above the neck runs away after 3,143 iterations, which gives 3.143. Ten times closer, there are 31,417.",
          "Mitsuhiro Shishikura proved in 1991 that the edge has fractal dimension 2, as high as a set in a flat picture can have.",
          "The values of *c* along the middle line, from −2 to 1/4, are the logistic map of the Strange Attractors world in another form: *c* = *r*(2 − *r*)/4.",
          "The heights of the sand, the choice of colours and the way down are ours. The 1991 program drew the set in flat colours, and it also had cubic sets, which use *z*³ in place of *z*². You will find its pictures under More."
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
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "In the Mandelbrot set every place has its own c. Here one c is used for the whole picture, and each place is a different number to start from. The sum is still “square it and add c”. Black marks the starting numbers whose answers never run away. The outline of the black is the Julia set. The ball jumps from each answer to the next. With one Julia set open, you can click to drop it somewhere else.",
          "There is a different Julia set for every c, and for this sum only two kinds are possible. Either the set is in one piece, or it has broken up into dust, with no two points of it joined. Between the crumbs of dust you see dark grey ground, where the numbers run away. The Mandelbrot set shows which kind you will get: if c lies in the black part of the Mandelbrot set, its Julia set is in one piece."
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
            "text": "Two values of c are used that are close together, but one lies just inside the Mandelbrot set and the other just outside. The first Julia set stays in one piece and the second breaks up into dust.",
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
          "In the comparison, the first *c* is −0.737 + 0.109i and the second is −0.755 + 0.117i. The part with the i is its position up and down in the Mandelbrot set. With the second *c*, the values that start from 0 have run away after 26 rounds of the sum. The ball that goes round three places uses −0.12 + 0.74i.",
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
