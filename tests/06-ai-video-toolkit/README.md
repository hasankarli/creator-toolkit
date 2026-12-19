# 5 GitHub Repos That Turn Your Coding Agent Into a Video Studio

**Tool:** HyperFrames, Remotion, Video Shotcraft, Video Use, Earshot HyperFrames 0.10.41; Remotion 4.0.539; others not versioned  
**Licence:** HyperFrames Apache-2.0; Remotion source-available (Free License for eligible users); Video Shotcraft Apache-2.0; Video Use MIT; Earshot MIT  
**Kind:** toolkit  
**Tested on:** not recorded  
**Published on:** 2026-12-13

## What the tool claims

The five repositories' own documentation describes turning HTML, React, screenshots, raw footage and plain-English requests into video and sound with a coding agent. Video Use's documented transcription path uses ElevenLabs Scribe.

## What we tested

We ran one small demonstration per tool and showed the outputs on screen. HyperFrames and Remotion each rendered a new local composition at 1080 x 1920 and 60 fps. The Video Shotcraft device shot is a studio adaptation of its shot recipes, not an unmodified run of the repository. The Video Use shot used a local FFmpeg adapter, not the upstream transcription path, which found a silent gap in a local sample take and cut it with 30 ms fades. Earshot generated three sounds, a mechanical click, an air whoosh and a cinematic impact, which were measured and placed on picture cues. This is a tool tour: no task was scored and no tool was compared with another.

- Environment: Local studio machine; Node.js 22.19 or newer, FFmpeg, Python 3.10 or newer with uv

## Results

| Measure | Value | Note |
|---|---|---|
| Procedural sound designs listed by the installed Earshot build | 922 | Installed catalog count at production time; describes designs the tool can render, not tested sounds. |
| Earshot sounds generated and placed in the film | 3 | Mechanical click, air whoosh, cinematic impact. |
| Output resolution and frame rate of the HyperFrames and Remotion demos | 1080 x 1920 at 60 fps |  |
| Fade length at each side of the Video Use-style silence cut | 30 ms | Local FFmpeg adapter; no transcription API request was made. |

## Verdict

No verdict (tool tour).

## Limits

- Tool tour, not a benchmark: no tool was scored or compared.
- The Video Shotcraft device film and the Video Use silence cut are local studio adaptations, labelled as such on screen.
- Video Use's documented upstream transcription uses ElevenLabs Scribe and an API key; that path was not run.
- The 922 count is the catalog size of the installed Earshot build and may differ in other builds.
- Each demo was run once, on one machine.
- The silence-cut command file (workflow 3) writes clean.mp4 in step 2 but measures final.mp4 in step 3; the source guide has the same two file names, so we left it as written. Measure the file you actually produced.

## Prompts and commands

### Install and quick-start commands for the five tools

command · [prompts/install-commands.txt](prompts/install-commands.txt)

```text
# WARNING: these commands install third-party code that is not pinned to a version: you get whatever is the latest release today.
# Read each project's source and install instructions before you run anything, and try it in a throwaway folder first.

# HyperFrames (Apache-2.0)
npx hyperframes init my-video
cd my-video
npx hyperframes preview
npx hyperframes render
# optional agent skills
npx skills add heygen-com/hyperframes

# Remotion
npx create-video@latest
# then, in the project:
npm install
npx remotion studio

# Video Shotcraft (inside your Remotion project)
npx skills add Vincentwei1021/video-shotcraft

# Video Use
git clone https://github.com/browser-use/video-use
# in the checkout: read install.md, then
uv sync

# Earshot (in an active Python environment)
python -m pip install "earshot @ git+https://github.com/Leonxlnx/earshot"
earshot make "mechanical click" -o click.wav
```

### 15 prompts for Claude Code or Codex

prompt · [prompts/toolkit-15-prompts.txt](prompts/toolkit-15-prompts.txt)

```text
1. **Choose the engine.** Inspect this folder and tell me which single render engine fits the provided asset and shot. Specify one test render, its exact output path and how I can verify it.
2. **HTML launch shot.** Turn my headline and three supplied product facts into a 4-second vertical HyperFrames composition. Animate the headline before the chart and keep the finished frame readable for a full second.
3. **Seekable timeline.** Replace timers in my HyperFrames composition with one paused GSAP timeline. Check frames at 0, 1, 2 and 3 seconds in reverse order and render the MP4.
4. **React comparison.** Build a Remotion chart with two clearly labeled series from my CSV. Parameterize the labels and values. Drive the reveal with frame time, render at 60 fps and inspect the frame at the peak.
5. **Data sanity check.** Validate chart categories and units from my CSV. Drive layout through D3 scales and highlight only the comparison the narration names. Flag missing rows instead of inventing them.
6. **One reusable component.** Make a Remotion `FeatureReveal` component with a title, supplied image, accent color and reveal frame. Show two examples with different timing from the same component.
7. **Device-as-hero.** Use one Video Shotcraft recipe to storyboard a flat app screenshot becoming a tilted device. Keep the screen readable, light the bezel once, and align the callout with the feature being described.
8. **3D with purpose.** Use Three.js or React Three Fiber to stage one device with key and rim lighting. Compare a 10° side reveal with a 22° orbit using stills and choose the one that preserves product detail.
9. **Fix a weak cut.** Inspect the last frame before a scene change and the first frame after it. Match position and direction of the subject. Export a 2-second proof so I can judge the transition at speed.
10. **Silence inventory.** Run FFmpeg silence detection at −36 dBFS for gaps of at least 0.5 s. Return the exact keep and cut intervals for my review and preserve the original footage.
11. **Local edit.** Trim the approved keep ranges from my original file, use a 30 ms audio fade at each side of the join, then give me the measured before/after lengths and two frames around the cut.
12. **Three effects.** Use Earshot to generate a mechanical click, an air whoosh and a low cinematic impact. Return the WAV files and the best matching design names. Keep the sound requests literal and short.
13. **Sync the effect.** Find the visible contact frame in my cut and the SFX transient. Align the transient there and leave a short before-and-after export with voice playing.
14. **Voice-first audio.** Mix my voice, licensed bed and SFX in three stems. Duck music under speech and report integrated LUFS and peak on the encoded video. Leave quiet space for the example sounds.
15. **Export check.** Verify 1080 × 1920, constant 60 fps and 48 kHz stereo. Inspect first and last frames, captions, black frames and the CTA. List any visual or listening checks still pending.
```

### Workflow 1: check and render a HyperFrames animation

command · [prompts/workflow-1-hyperframes.txt](prompts/workflow-1-hyperframes.txt)

```text
npx hyperframes check --json
npx hyperframes render --fps 60 --output out/html-motion.mp4
```

### Workflow 3: detect silence, cut it locally and measure loudness

command · [prompts/workflow-3-silence-cut.txt](prompts/workflow-3-silence-cut.txt)

```text
# 1. Detect silences on a copy of your own recording
ffmpeg -hide_banner -i raw.mp4 -af silencedetect=n=-36dB:d=0.5 -f null -

# 2. Cut one approved silent window (3.58 s to 4.82 s here; substitute your own times)
ffmpeg -i raw.mp4 -filter_complex \
  '[0:v]trim=end=3.58,setpts=PTS-STARTPTS[v0];[0:a]atrim=end=3.58,asetpts=PTS-STARTPTS,afade=t=out:st=3.55:d=0.03[a0];[0:v]trim=start=4.82,setpts=PTS-STARTPTS[v1];[0:a]atrim=start=4.82,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.03[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]' \
  -map '[v]' -map '[a]' -c:v libx264 -pix_fmt yuv420p -c:a aac -ar 48000 -movflags +faststart clean.mp4

# 3. Measure the delivered file
ffmpeg -i final.mp4 -af ebur128=peak=true -f null -
```

## Watch

- [YouTube](https://www.youtube.com/shorts/AhWWoK9ngfk)
- [Instagram](https://www.instagram.com/hasankarlix/reel/Dg5XaxDxpVK/)

## Sources

- [HyperFrames](https://github.com/heygen-com/hyperframes)
- [Remotion documentation](https://www.remotion.dev/docs/)
- [Remotion pricing and Free License eligibility](https://www.remotion.dev/pricing)
- [Video Shotcraft](https://github.com/Vincentwei1021/video-shotcraft)
- [Video Use](https://github.com/browser-use/video-use)
- [Earshot](https://github.com/Leonxlnx/earshot)
- [AI Video Creator Toolkit (full guide)](https://github.com/hasankarli/creator-toolkit/tree/main/ai/ai-video-creator-toolkit)
