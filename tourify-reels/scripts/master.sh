#!/usr/bin/env bash
# Loudness-normalize a rendered reel to -14 LUFS / -1 dBTP (Instagram, Facebook, TikTok) without re-encoding video.
set -euo pipefail
in="$1"; out="$2"
m=$(ffmpeg -nostdin -hide_banner -i "$in" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$m" | python3 -c "import sys,json;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -nostdin -v error -y -i "$in" -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true" -ar 48000 -c:a aac -b:a 320k -movflags +faststart "$out"
echo "Mastered -> $out"
