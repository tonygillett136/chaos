#!/bin/zsh
# setup.sh WORKDIR   Makes a scratch copy of the program, installs js-dos there, prints the two env vars to set.
# reference/ is only read. The npm install is the only step that uses the network.
set -e; W=${1:?usage: setup.sh WORKDIR}; HERE=${0:A:h}; mkdir -p $W/npm
[ -d $W/CHAOS ] || cp -R $HERE/../../reference/exe/CHAOS $W/CHAOS
(cd $W/npm; [ -f package.json ] || npm init -y >/dev/null; npm i emulators@8.5.3 --ignore-scripts >/dev/null)
echo "export CHAOS_WORK=${W:A}"
echo "export CHAOS_CHROME=$(ls -d ~/Library/Caches/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell | tail -1)"
