#!/bin/zsh
# buttons pressed again and again: ./press.sh julia | push | pushold
cd "${0:A:h}"; case $1 in
julia) export PRESS='{"prep":[],"press":["Two Julia sets","Stop comparing"],"each":[200,500]}'; node hand.mjs mandelbrot;;
push) export PRESS='{"prep":["More"],"press":["Push"],"each":[200,500]}'; node hand.mjs toy;;
pushold) export PRESS='{"prep":["More"],"press":["Push"],"each":[200,500]}' OLD=/private/tmp/claude-501/s/596039168403/scratchpad/toy/p2/before_mendb; node hand.mjs toy;;
esac
