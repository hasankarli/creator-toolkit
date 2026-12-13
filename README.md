# AI Video Creator Toolkit

**Hasan Karlı · @hasankarlix · Software Engineer**

Build one useful 9:16 clip before combining tools. Choose HyperFrames for an HTML animation, Remotion and Shotcraft for a reusable product film, or Video Use and Earshot for editing and sound. The workflows describe the expected output at each step.

## Start here

Install Git, Node.js 22.19 or newer and FFmpeg. Install Python 3.10 or newer and [uv](https://docs.astral.sh/uv/getting-started/installation/) if you want Earshot or Video Use. Use Chrome or the renderer’s supported browser. Check `git --version`, `node -v`, `ffmpeg -version`, `python3 --version` and `uv --version` in the terminal your coding agent uses. Give your agent one working folder with footage and assets you can use. An agent subscription is optional for running local CLI examples manually.

### Five tools from the film

| Tool | Quick start | License and scope |
| --- | --- | --- |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | `npx hyperframes init my-video`, then `cd my-video`, `npx hyperframes preview` and `npx hyperframes render`. Optional agent skills via `npx skills add heygen-com/hyperframes`. | Apache-2.0. Local HTML/CSS/GSAP rendering. Cloud rendering and hosted services are separate. |
| [Remotion](https://github.com/remotion-dev/remotion) | `npx create-video@latest`. Choose a template and follow its setup. Run `npm install` and `npx remotion studio` in the project. | Source-available. Free License covers eligible individuals and companies of up to three people. Check [official eligibility](https://www.remotion.dev/pricing) before company use. |
| [Video Shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | In your Remotion project use `npx skills add Vincentwei1021/video-shotcraft`. Select the agent you use, open a new session and ask for one shot recipe. | Apache-2.0 for this repository. Remotion and any third-party assets in the chosen workflow have separate terms. The device film is a studio adaptation. |
| [Video Use](https://github.com/browser-use/video-use) | `git clone https://github.com/browser-use/video-use`. In the checkout, read [install.md](https://github.com/browser-use/video-use/blob/main/install.md), run `uv sync` and register the skill for your agent. | MIT code. The documented upstream transcription uses ElevenLabs Scribe and an API key. The film demonstrates a local FFmpeg adapter with zero API calls. Workflow 3 offers a local manual path. |
| [Earshot](https://github.com/Leonxlnx/earshot) | In an active Python environment run `python -m pip install "earshot @ git+https://github.com/Leonxlnx/earshot"`, then `earshot make "mechanical click" -o click.wav`. | MIT code. The base synthesizer runs on CPU without hosted generation. The installed build used in the film lists 922 procedural designs. Optional listening extras can download models. |

### Five bonus repositories

| Repo | Install | Add it when you need |
| --- | --- | --- |
| [Three.js](https://github.com/mrdoob/three.js) | `npm install three` · MIT | Real 3D materials, cameras and light. |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | `npm install three @react-three/fiber` · MIT | Three.js scenes as React components. Match the Fiber major to your React version. |
| [Manim Community](https://github.com/ManimCommunity/manim) | `uv add manim` in an initialized uv project · MIT | Mathematical and technical diagrams. Follow the [platform prerequisites](https://docs.manim.community/en/stable/installation.html) first. |
| [D3](https://github.com/d3/d3) | `npm install d3` · ISC | Scales, shapes and chart geometry. |
| [Matter.js](https://github.com/liabru/matter-js) | `npm install matter-js` · MIT | 2D physics when collisions or gravity convey the idea. |

## 15 prompts for Claude Code or Codex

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

## Three workflows

### 1. HTML animation from a product spec

1. Put your copy and numbers in a clean folder and create the HyperFrames project using the install command above.
2. Put the text and chart into `index.html`, and use prompts 2 and 3 for the paused GSAP timeline. Start with four seconds and one chart.
3. Run `npx hyperframes check --json`. View the opening frame and the final bar positions. Run `npx hyperframes render --fps 60 --output out/html-motion.mp4`.
4. Confirm the file plays at full speed and that each bar belongs to the correct label.

### 2. A screenshot becomes a product film

1. Make a 1080 × 1920, 60 fps Remotion template. Install Video Shotcraft and place an app screenshot you own in the template’s public assets.
2. Ask for one opening that shows the source, one change in camera angle and one feature callout. Use prompts 6–8. Keep screenshots unaltered in the asset folder.
3. Preview with Remotion Studio. Name your vertical composition `ProductDemo`, then render `npx remotion render ProductDemo out/product-demo.mp4` from the project.
4. Check that the callout points at the corresponding feature and that the rotation stops long enough to read it.

### 3. Clean a recording and synchronize sound locally

1. On a copy of your own recording, run `ffmpeg -hide_banner -i raw.mp4 -af silencedetect=n=-36dB:d=0.5 -f null -`. Listen around the detected boundaries. Keep intentional pauses.
2. For one approved silent window from 3.58 to 4.82 seconds, this example renders a new file. Substitute your own cut times. It assumes one video and one audio track starting together.

   ```sh
   ffmpeg -i raw.mp4 -filter_complex \
     '[0:v]trim=end=3.58,setpts=PTS-STARTPTS[v0];[0:a]atrim=end=3.58,asetpts=PTS-STARTPTS,afade=t=out:st=3.55:d=0.03[a0];[0:v]trim=start=4.82,setpts=PTS-STARTPTS[v1];[0:a]atrim=start=4.82,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.03[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]' \
     -map '[v]' -map '[a]' -c:v libx264 -pix_fmt yuv420p -c:a aac -ar 48000 -movflags +faststart clean.mp4
   ```

3. Use prompt 12 and generate effects with Earshot. Pick a frame where the action physically lands. Place the effect with your editing timeline and use prompt 13.
4. Measure the file you actually deliver with `ffmpeg -i final.mp4 -af ebur128=peak=true -f null -`. Review the splice and make sure transient sounds leave the narration clear.

## When installation fails

- **Command missing.** Run it from the project directory and use the same shell as your agent. Restart the shell after updating PATH. For Earshot, confirm `python -m pip --version` points inside your active environment.
- **Blank HyperFrames render.** Check composition ID, stage dimensions, clip timing and the registered paused timeline. Keep external fonts and assets available to the renderer or use local copies you are licensed to use.
- **Remotion cannot read media.** Use relative public asset paths with `staticFile()` or supported media URLs. Inspect the first and last source frames and keep packages on matching versions.
- **Shotcraft skill doesn’t load.** Reopen the project in the selected agent, verify its skill directory and read the repository’s installation notes.
- **Video Use requests a key.** Its documented transcription path calls ElevenLabs. If you want a local silence-only edit, use workflow 3.
- **Earshot package is wrong.** The upstream GitHub install above resolves the right project. Run `earshot sounds`; the installed build may differ from the number shown in the film.
- **No silences found.** Inspect room noise before changing the threshold. Make one preview before cutting a whole recording.

## Commercial use and example rights

Check the individual license of music, footage, fonts and logos you add. An engine’s code license does not license a downloaded track or screenshot. Keep the notices when redistributing code where the license requires it. The download contains only this guide and original written material; it does not contain footage, music, logos, third-party software, or third-party documentation.

**Hasan Karlı · @hasankarlix**
