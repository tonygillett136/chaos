#!/bin/zsh
# One turn alone: The Chaos Game's opening (10.19 ms at worst last night), this show, the builder's own chip clock, The Chaos Game again.
cd "${0:A:h}"; C=../../chaosgame_r1/eng/cost.mjs; uptime; node $C big opening; node cost.mjs big 50; PAGE=app_for1 node ../../../app_for1/tests/forgeries/timing.mjs "" 7,12,16,20,24,28,34,40,46,50; node $C big opening; uptime
