#!/bin/bash
# ./build.sh videos/<name> <workDir>  ->  <workDir>/final.mp4 (1080x1920, 30 fps, H.264 + AAC). Needs KOKORO_DIR and PY (python with kokoro-onnx, numpy, soundfile).
set -euo pipefail; cd "$(dirname "$0")"; V=$1; W=$2; PY=${PY:-python3}; mkdir -p "$W"
$PY voice.py "$V" "$W"; $PY check.py "$V" "$W"; $PY audio.py "$V" "$W" & A=$!
F=$($PY -c "import json,sys,math;print(math.ceil(json.load(open(sys.argv[1]))['dur']*30))" "$W/tl.json"); P=$(nproc); pids=()
for i in $(seq 0 $((P-1))); do node render.js "$V" "$W/tl.json" part "$W/p$i.mp4" $((F*i/P)) $((F*(i+1)/P)) & pids+=($!); done
for p in $A "${pids[@]}"; do wait $p; done
for i in $(seq 0 $((P-1))); do echo "file 'p$i.mp4'"; done > "$W/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$W/list.txt" -i "$W/mix.wav" -c:v copy -af loudnorm=I=-15:TP=-1.5:LRA=9,aresample=48000 -c:a aac -b:a 192k -movflags +faststart "$W/tmp.mp4"
mv "$W/tmp.mp4" "$W/final.mp4"
ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,pix_fmt:format=duration,size -of compact "$W/final.mp4"
ffmpeg -hide_banner -nostats -i "$W/final.mp4" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E '^ +(I|Peak|LRA):'
