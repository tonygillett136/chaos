#!/bin/zsh
# buttons pressed again and again: ./press.sh julia | push | pushold | compare | showme | showlong
cd "${0:A:h}"; case $1 in
julia) [[ -e MANDELBROT_HELD ]] && { echo held back; exit 0; }; export PRESS='{"prep":[],"press":["Two Julia sets","Stop comparing"],"each":[200,500]}'; node hand.mjs mandelbrot;;
push) export PRESS='{"prep":["More"],"press":["Push"],"each":[200,500]}'; node hand.mjs toy;;
pushold) export PRESS='{"prep":["More"],"press":["Push"],"each":[200,500]}' OLD=/private/tmp/claude-501/s/596039168403/scratchpad/toy/p2/before_mendb; node hand.mjs toy;;
compare) export PRESS='{"prep":["More"],"press":["Compare two Julia sets","Stop comparing"],"each":[500,1500]}'; node hand.mjs mandelbrot;;
showme) export PRESS='{"prep":["What’s going on here?","What'"'"'s going on here?"],"press":["Show me"],"each":[500,3000]}'; node hand.mjs ${2:-mandelbrot};;
showlong) export PRESS='{"prep":["What’s going on here?","What'"'"'s going on here?"],"press":["Show me"],"each":[7000]}'; SECS=60 node hand.mjs ${2:-mandelbrot};;
esac
