// The text behind "What’s going on here?". Made from EXPLAIN.md, which also has the sources and what each `show` must do. Change that first.
export default {
  "butterfly": {
    "title": "The butterfly in warm water",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "Imagine a shallow layer of water, warmed from below, in which warm water rises on one side and cool water sinks on the other. Three numbers describe the water at any moment: one for how fast it turns, and two for how the warmth is spread. Each grain of sand stands for one possible state of the water, not for a bit of the water itself, and its three numbers say where it hangs in the air. The wing a grain is on tells you which way the water turns in that state.",
          "Each new cloud of sand starts small, half gold and half green, so its grains stand for states that are almost the same. All the grains follow the same rule, and for a moment they travel together. Then the cloud is stretched and folded until it fills a shape with two wings. The colour only shows which half of the cloud a grain came from, so the mixture of gold and green tells you how thoroughly the cloud has been stirred. Each grain circles one wing for a while, crosses to the other, and never falls into a regular pattern."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "In 1961 the meteorologist Edward Lorenz visited a colleague, Barry Saltzman, who was calculating how warmed water turns over. Saltzman’s calculation kept track of seven numbers, and one of his results never came to rest. Lorenz noticed that four of the seven soon became very small, so the next morning he gave his own computer just the other three and found the same restless motion. Saltzman thought it was a quirk.",
          "Lorenz later said that he had been lucky. One of the figures in the calculation depends on the fluid, and Saltzman had used the figure for water. With the figure for air, the motion would have been regular.",
          "Lorenz published the three equations in 1963, and few people outside his own field noticed them for years. A shape like this one is now called a strange attractor, and Warwick Tucker proved in 2002 that the shape is really there in the equations, and is not an error made by the computer. The butterfly effect was named after a talk that Lorenz gave in 1972, whose title asked whether a butterfly in Brazil could set off a tornado in Texas. The likeness between this picture and a butterfly is a coincidence, though it helped the name to stick."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Compare two grains.",
            "text": "Two grains start in almost the same place and draw their paths, which separate after about six seconds.",
            "show": "two"
          },
          {
            "title": "Start the two grains a thousand times closer.",
            "text": "At the page’s usual distance, two grains separate after about six seconds. When they start a thousand times closer, it takes only about three times as long.",
            "show": "closer"
          },
          {
            "title": "Turn down the heat.",
            "text": "The heating from below is a number called rho. When it is lowered from 28 to 14, the grains spiral in towards one of two points and come to rest.",
            "show": "cool"
          },
          {
            "title": "Raise the heat slowly.",
            "text": "While the heating, rho, rises from 28 to 330, the sand below records how high the path climbs on each turn. In some places there are only two or four heights, because the path has begun to repeat itself. At the far right there is only one, so this diagram splits from right to left. The logistic map, which you can reach from here, splits from left to right.",
            "show": "sweep"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "The three numbers *x*, *y* and *z* change at these rates:",
          {
            "formula": "d*x*/d*t* = σ(*y* − *x*)"
          },
          {
            "formula": "d*y*/d*t* = *x*(ρ − *z*) − *y*"
          },
          {
            "formula": "d*z*/d*t* = *xy* − β*z*"
          },
          "Here *x* is the strength of the turning motion, *y* the temperature difference between the rising and the sinking water, and *z* how far the temperature from bottom to top departs from an even change. Lorenz used σ (sigma) = 10, ρ (rho) = 28 and β (beta) = 8/3. Rho stands for the heating. Above about 24.74 the steady turning motions of the model become unstable.",
          "These equations are a drastic simplification. Saltzman’s full model of a layer of fluid had 52 numbers, and the real weather needs far more.",
          "Two grains that start close together move apart roughly exponentially, so starting a thousand times closer adds a fixed stretch of time instead of multiplying it by a thousand. The computer moves every grain in small steps by the fourth-order Runge-Kutta method, with about sixteen digits for the two compared grains and about seven for the grains of the cloud.",
          "CHAOS: The Software, the 1991 program by Autodesk on which this site is based, used the same equations with the three numbers fixed. Here you can change them under More."
        ],
        "read": [
          {
            "text": "*Chaos*, by James Gleick"
          },
          {
            "text": "*The Essence of Chaos*, by Edward Lorenz"
          }
        ]
      }
    ]
  },
  "tree": {
    "title": "The logistic map",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "Think of a population of insects, written as a number between 0 (none) and 1 (as many as there could ever be). A simple rule turns this year’s number into next year’s, and the same rule is used again every year. The rule contains one number that you can choose, the growth rate, which says how fast the insects multiply. It is called *r*.",
          "In the picture *r* rises from left to right. For each *r* the rule is repeated many times, and the sand piles up at the values that keep coming back, deepest where they come up most often. On the left there is one value, so the population stays the same every year. Further along the line splits into two, so good and bad years take turns, and then into four and eight. After that the values are mostly chaotic, with a few clear gaps where a regular pattern returns. (If you have just come from the diagram of the butterfly, you will notice that it splits the other way, from right to left.)"
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "In 1976 the ecologist Robert May published an article about this rule and what it could mean for animal numbers. If a count of insects leaps up and down from year to year, it is natural to blame the weather or the counting, but May showed that a fixed rule with nothing random in it can do the same. At the end he asked for such rules to be taught in elementary mathematics courses.",
          "The year before, the physicist Mitchell Feigenbaum had been working out on a pocket calculator where the line splits. Each split took longer to find than the last, and the later ones took minutes, which gave him time to study the results. Each distance between two splits was between four and five times smaller than the one before, and the factor was nearly the same every time. Two months later he tried a different rule, based on a sine curve, and found the same factor. Laboratory experiments with heated liquids have since shown the same kind of splitting."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Follow one population.",
            "text": "With the growth rate *r* at 3.5, the population soon repeats the same four sizes, always in the same order.",
            "show": "four"
          },
          {
            "title": "Follow 24 populations.",
            "text": "All 24 start at almost the same size, with the growth rate *r* at 3.9. At first the populations move as one line, but after about fifteen steps they are spread over most of the range.",
            "show": "many"
          },
          {
            "title": "Find a small copy of the tree.",
            "text": "Towards the right of the picture is the widest gap, with only three values. Each of the three then splits again, and zooming in on the middle one shows almost the whole tree, about 40 times narrower.",
            "show": "copy"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "The rule replaces *x* with *r x* (1 − *x*). With *r* above 1, the population grows as long as *x* is small, and when it comes close to 1 the last factor makes it crash. For *r* between 0 and 4 the result always stays between 0 and 1.",
          "The line splits first at *r* = 3, then at about 3.449 and 3.544, and the splits crowd together at about 3.570. The gap with three values begins at 1 + √8, which is about 3.828. In 1975 Tien-Yien Li and James Yorke proved that a rule of this kind which has a cycle of three also has cycles of every other length. Oleksandr Sharkovsky had already proved a wider result in 1964, but it was the title of Li and Yorke’s paper, “Period Three Implies Chaos”, that gave the subject its name.",
          "The factor by which the distances shrink gets closer to 4.669 with every split, and it does so for a whole family of rules with one rounded hump. A hump with a flatter top gives another number. In Lorenz’s equations, rho has a narrow stretch just below 100 where the heights double in the same way, and we measured ratios of 4.31, 4.59 and 4.65 there.",
          "In the tree and for a single value, the colours take turns, gold for one step and green for the next. When you follow many values, half of them are gold and half are green. The tree shows *r* from 2.8 to 4, and leaves out the first steps, in which a value is still on its way. Real populations depend on much more than their own size, so this is an illustration and not a forecast.",
          "CHAOS: The Software, the 1991 program by Autodesk on which this site is based, had this map too, with a diagram, a graph over time and a plot of the hump."
        ],
        "read": [
          {
            "text": "Robert May, “Simple mathematical models with very complicated dynamics”, *Nature*, 1976"
          }
        ]
      }
    ]
  }
};
