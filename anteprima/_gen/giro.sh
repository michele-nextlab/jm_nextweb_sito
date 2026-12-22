#!/bin/bash
# giro.sh <cartella nuova> slug... : foto + prova in parallelo, poi due fogli di contatto
O=$1;shift;D=$(dirname $0);mkdir -p "$O"
node $D/prova.js "$O" test "$@" > "$O/t1.txt" 2>&1 &
node $D/prova.js "$O" foto "$@"
wait;cat "$O/t1.txt"
cd "$O";montage *-d.jpg -tile 3x -geometry 780x488+5+5 D.jpeg;montage *-m.jpg -tile 7x -geometry 270x584+5+5 M.jpeg
