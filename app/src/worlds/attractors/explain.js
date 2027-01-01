// The text behind "What’s going on here?". Made from EXPLAIN.md, which also has the sources and what each `show` must do. Change that first.
export default {
  "butterfly": {
    "title": "The butterfly in warm water",
    "first": "two",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "The flying sand draws a shape called Lorenz’s butterfly, and every grain follows the same rule. Each new cloud of sand starts small, half gold and half green, with all its grains in almost the same place. For a moment the grains travel together. Then the cloud is stretched and folded until it is spread over two wings. Each grain circles one wing for a while, crosses to the other, and never falls into a regular pattern.",
          "The rule comes from a model of heated water by Edward Lorenz, an American meteorologist who studied why the weather is so hard to predict. In a shallow layer of water that is heated from below, warm water rises on one side and cool water sinks on the other, and so the water turns. The place of a grain in the air shows what all of this water is doing. While the grain is on one wing, the water turns one way, and while it is on the other wing, the water turns the other way."
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "In 1961 Lorenz visited a colleague, Barry Saltzman, who was calculating how warmed water turns over. Saltzman’s calculation kept track of seven numbers, and one of his results never came to rest. Lorenz noticed that four of the seven soon became very small, so the next morning he gave his own computer just the other three and found the same restless motion, which Saltzman thought was a quirk.",
          "Lorenz published the three equations in 1963, and few people outside his own field noticed them for years. A shape like this one is now called a strange attractor, and Warwick Tucker proved in 2002 that the shape is really there in the equations, and is not an error made by the computer. The butterfly effect was named after a talk that Lorenz gave in 1972, whose title asked whether a butterfly in Brazil could set off a tornado in Texas. The likeness between this picture and a butterfly is a coincidence, though it helped the name to stick."
        ]
      },
      {
        "head": "Things to try",
        "tries": [
          {
            "title": "Compare two grains.",
            "text": "Two grains start in almost the same place and draw their paths, which usually separate after about six seconds. Even two grains that start a thousand times closer together have usually separated within about twenty seconds.",
            "show": "two"
          },
          {
            "title": "Turn down the heat.",
            "text": "When the heating in Lorenz’s model is halved, from 28 to 14, the grains spiral in towards one of two points and come to rest.",
            "show": "cool"
          },
          {
            "title": "Raise the heat slowly.",
            "text": "The heating rises from 28 to 330. The page follows a few grains, and when one of them reaches the top of a turn round a wing, sand falls from there and draws a tree below. Where this sand is spread out, the turns keep changing in height. Where it makes one, two or four thin lines, the path repeats itself.",
            "show": "sweep"
          }
        ]
      },
      {
        "head": "The maths",
        "closed": true,
        "text": [
          "Three numbers describe the water at any moment, one for how fast it turns and two for how its temperature differs from place to place. The same three numbers say where the grain hangs in the air. They are called *x*, *y* and *z*, and they change at these rates:",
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
          "CHAOS: The Software, the 1991 program by Autodesk on which this site is based, used the same equations with σ, ρ and β fixed. Here you can change them."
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
    "first": "copy",
    "parts": [
      {
        "head": "What you’re looking at",
        "text": [
          "This picture shows what becomes of a population of insects in the long run, with slower growth on the left and faster growth on the right. Where there is one line, the population stays the same every year, and where there are two, good and bad years take turns. The size of the population is written as a number between 0 (none) and 1 (as many as there could ever be), and a simple rule turns this year’s number into next year’s. The rule contains one number that you can choose, the growth rate, which is called *r*.",
          "In the picture *r* rises from left to right, from 2.8 to 4. For each *r* the rule is repeated many times, and the sand piles up at the values that keep coming back, deepest where they come up most often. The one line splits into two, and then into four and eight. After that the values are mostly chaotic, with a few clear gaps where a regular pattern returns. (If you have just come from the diagram of the butterfly, you will notice that it splits the other way, from right to left.)"
        ]
      },
      {
        "head": "The story behind it",
        "text": [
          "In 1976 the ecologist Robert May published an article about this rule and what it could mean for animal numbers. If a count of insects leaps up and down from year to year, it is natural to blame the weather or the counting, but May showed that a fixed rule with nothing random in it can do the same. At the end he asked for such rules to be taught in elementary mathematics courses.",
          "The year before, the physicist Mitchell Feigenbaum had been working out on a pocket calculator where the line splits. The calculator was slow, and the later splits took it minutes each, which gave him time to study the results. Each distance between two splits was between four and five times smaller than the one before, and that figure was nearly the same every time. Two months later he tried a different rule, based on a sine curve, and found the same figure. Laboratory experiments with heated liquids have since shown the same kind of splitting."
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
            "title": "Find a small copy of the picture.",
            "text": "Towards the right of the picture is the widest gap, with only three values. Each of the three then splits again, and zooming in on the middle one shows a small copy of almost the whole picture, about 40 times narrower.",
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
          "The factor by which the distances between splits shrink gets closer to 4.669 with every split, and it does so for a whole family of rules with one rounded hump. A hump with a flatter top gives another number. In Lorenz’s equations, rho has a narrow stretch just below 100 where the heights double in the same way, and we measured ratios of 4.31, 4.59 and 4.65 there.",
          "In the picture of all the growth rates, and for a single value, the colours take turns, gold for one step and green for the next. When you follow many values, half of them are gold and half are green. The picture leaves out the first steps, in which a value is still on its way. Real populations depend on much more than their own size, so this is an illustration and not a forecast.",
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
