# HowItDeveloped video engine

Makes 1080x1920, 30 fps cartoon Shorts in one look: Sam, thick dark outlines, white question card, yellow labels, word captions.

## Make a video
1. Install once: `pip install kokoro-onnx soundfile numpy`. Put `kokoro-v1.0.onnx` and `voices-v1.0.bin` in one folder, from https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0. Also needs ffmpeg and Node with Playwright.
2. Copy `videos/wing-bend` to `videos/<new-name>`. Edit `video.json` (words, pauses, sounds) and `scenes.js` (one drawing per line or group of lines).
3. Look at stills before the full render:
   `python voice.py videos/<name> /tmp/w && node render.js videos/<name> /tmp/w/tl.json stills /tmp/w/st 1 5 9`
4. `KOKORO_DIR=<model folder> PY=python3 ./build.sh videos/<name> /tmp/w` writes `/tmp/w/final.mp4`.

## Script rules, checked by `check.py` in every build
- 28 to 32 seconds, 65 to 80 words. The first three videos had 88 to 105 words at speed 1.12, so aim for 78 to 80 words at speed about 0.87, with 0.7 to 0.8 s pauses where the picture explains something.
- The first sentence ends within about 2 seconds, over the surprising picture. No intro.
- Every line moves the explanation on, and the payoff comes near the end. The last line is a question.

## Files
- `lib.js`: the look. Colours, Sam, planes, cabin window, hangar, hook card, pill, meter, arrows, captions.
- `voice.py`: Kokoro voices and word timing (`say` = spoken form when it differs from the caption).
- `audio.py`: music, sound effects, mix. Sounds: pop, whoosh, thud, ding, creak, timed as `[sound, line number, seconds after line start]`.
- `render.js`: stills and frames. `build.sh`: the full build, with loudness at -15 LUFS.

Captions sit at y 1440. Keep drawings between y 420 and 1300 when captions show. Font: Poppins (OFL, in `fonts/`).
