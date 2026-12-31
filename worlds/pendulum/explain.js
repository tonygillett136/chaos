// The text behind "What’s going on here?". Made from EXPLAIN.md, which also has the sources and what each `show` must do. Change that first.
export default {
  "magnets": {
    "title": "A pendulum over three magnets",
    "first": "pair",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "A weight hangs on a string above three magnets, which lie under mounds of gold, red and blue sand. The colours of the sand tell you where the weight will stop, so if you let it go above a blue grain, the blue magnet will catch it. On the way the magnets pull it aside again and again, until friction slows it down and it stops at one of them.",
          "Close to a magnet the sand is one broad patch of colour. Further out the colours fold into thinner and thinner stripes, where a start one grain to the side can end at a different magnet. Most of the things to try below show a map of the whole pattern."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "One day around 1960 the meteorologist Edward Lorenz wanted a second look at some weather he had simulated on a computer. He typed in some numbers from an earlier printout and went for a coffee, and when he came back the new weather was nothing like the old. Lorenz suspected a fault in the computer, but the printed numbers had been rounded to three decimal places, and that tiny error had kept on growing.",
          "Small differences that grow in this way are the best-known sign of what we now call chaos. The same happens here among the thin stripes, where one grain to the side can be enough to send the weight to another magnet."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Let two weights go side by side.",
            "text": "The two weights start about one grain apart and swing together for around four seconds before they separate and stop at different magnets.",
            "show": "pair"
          },
          {
            "title": "Do the same in a broad patch of the map.",
            "text": "Here two weights stay close all the way and stop at the same magnet.",
            "show": "patch"
          },
          {
            "title": "Add friction.",
            "text": "The weight stops sooner, and most of the thin stripes give way to broad patches. The two weights from the first example now stay together.",
            "show": "friction"
          },
          {
            "title": "Zoom in where colours meet.",
            "text": "The friction is set low, which makes the pattern finer. The view then moves in on an edge between two colours, and stripes that looked solid turn out to have more stripes inside them.",
            "show": "edge"
          },
          {
            "title": "Colour the map by time.",
            "text": "White marks the places where the weight is caught quickly. The longer it swings, the darker the colour, from yellow through orange to red-brown.",
            "show": "time"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "We treat the weight as a point moving over a flat surface. If **p** is its position and **v** its velocity, its acceleration is",
          {
            "formula": "**a** = −*k* **p** − *g* **v** + Σ *q* **d** / (*d*² + *h*²)^{3/2}"
          },
          "The terms are the pull to the middle, friction, and the sum of the pulls of the magnets, where **d** points from the weight to the magnet and *d* is its length. On arrival the magnets lie on a circle of radius 1, with *k* = 0.5, *g* = 0.2, *q* = 1 for every magnet, and *h* = 0.25. Think of *h* as the height at which the weight passes over a magnet. A negative *q* gives a magnet that pushes.",
          "The computer moves the weight in small fixed steps, using the fourth-order Runge-Kutta method. The rules leave nothing to chance, so the same start always ends in the same way. Because friction only takes energy away, a weight with too little energy left to escape from a magnet must stop there. On the map in three colours, darker sand, which also lies a little lower, marks a longer journey.",
          "Physics teachers show the same effect with a real pendulum over three magnets. A real pendulum moves on part of a sphere, and real magnets have a more complicated force.",
          "The starting points that lead to one magnet are called its basin of attraction. The edges of these basins look like fractals, but the detail does not go on for ever. If you zoom in far enough the stripes thin out, because friction ends every swing.",
          "CHAOS: The Software, the 1991 program by Autodesk on which this site is based, had the same three kinds of force, but with a different rule very close to a magnet, and with friction that grew with the square of the speed. Its manual warned that a complete map would take hours. The page can also run the 1991 rules."
        ],
        "read": [
          {
            "text": "*Chaos and Fractals*, by Heinz-Otto Peitgen, Hartmut Jürgens and Dietmar Saupe"
          },
          {
            "text": "*Chaos*, by James Gleick"
          },
          {
            "text": "Motter and others, “Doubly Transient Chaos” (2013), about a pendulum like this one",
            "url": "https://arxiv.org/abs/1310.4209"
          }
        ]
      }
    ]
  }
};
