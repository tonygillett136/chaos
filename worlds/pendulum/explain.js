// The text behind "What’s going on here?". Made from EXPLAIN.md, which also has the sources and what each `show` must do. Change that first.
export default {
  "magnets": {
    "title": "A pendulum over three magnets",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "A weight (a pendulum bob) hangs on a string above three magnets, which lie under small mounds of gold, red and blue sand. When you let the weight go, gravity brings it back towards the middle and the magnets pull it aside, so the weight swings about until friction has slowed it down and one of the magnets catches it.",
          "The grain of sand where the weight started then takes the colour of that magnet. If you press Show whole map, the page works out the same thing for every grain, so that a weight started above a blue grain will stop at the blue magnet. Close to a magnet the map is one broad patch of colour, but further out the colours fold into thinner and thinner stripes, where a start one grain to the side can end at a different magnet."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "One day in 1961 the meteorologist Edward Lorenz wanted a second look at some weather he had simulated on a computer. He typed in some numbers from an earlier printout and went for a coffee, and when he came back the new weather was nothing like the old. Lorenz suspected a faulty valve, until he saw that the two versions began almost alike and then slowly drifted apart. The printed numbers had been rounded to three decimal places, and that tiny error had kept on growing.",
          "Henri Poincaré had described the same effect in a book of 1908, and he too gave the weather as an example. Small differences that grow in this way are the best-known sign of what we now call chaos. Two weights that start one grain apart are like Lorenz’s exact and rounded numbers. The rules leave nothing to chance, but among the thin stripes a tiny error in placing the weight is enough to change where it stops, so the ending is very hard to predict.",
          "Physics teachers show this effect with a real pendulum over three magnets. Suppose those magnets stood around the rim of a dinner plate. One grain in our picture would then stand for less than a millimetre, and few of us could place a weight that exactly by hand."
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
            "text": "Two weights that start one grain apart in a broad patch of colour stay close all the way and stop at the same magnet.",
            "show": "patch"
          },
          {
            "title": "Add friction.",
            "text": "With more friction the weight stops sooner, and most of the thin stripes give way to broad patches. Two weights that would otherwise end at different magnets now stay together and stop at the same one.",
            "show": "friction"
          },
          {
            "title": "Zoom in to the edge.",
            "text": "With less friction the weight swings for longer and the pattern gets finer. As you zoom in, stripes that looked solid turn out to have more stripes inside them.",
            "show": "edge"
          },
          {
            "title": "Colour the map by time.",
            "text": "Pale sand marks the starts where the weight is caught quickly, and dark sand the starts where it swings for longest. Starts beside an edge, where two colours meet, tend to take longer than the rest.",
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
          "The computer moves the weight in small fixed steps, using the fourth-order Runge-Kutta method. Because friction only takes energy away, a weight with too little energy left to escape from a magnet must stop there. Darker sand, which also lies a little lower, marks a longer journey.",
          "A real pendulum moves on part of a sphere, and real magnets have a more complicated force.",
          "The starting points that lead to one magnet are called its basin of attraction. The edges of these basins look like fractals, but the detail does not go on for ever. If you zoom in far enough the stripes thin out, because friction ends every swing.",
          "CHAOS: The Software, the 1991 program by Autodesk on which this site is based, had the same three kinds of force, but with a different rule very close to a magnet, and with friction that grew with the square of the speed. Its manual warned that a complete map would take hours. You can try it here with the button Play the 1991 version, under More, in Layouts."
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
