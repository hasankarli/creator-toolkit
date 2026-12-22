# Motion reel template

By [Hasan Karlı](https://hasankarli.dev) (@hasankarlix), Software Engineer. An 8 second motion graphics video written in code, ready for your own words and colours.

The video that goes with this shows how I rebuilt a motion reel by [@cevox__](https://www.instagram.com/p/DeDaXyYoRTG/) with Claude Code and [Remotion](https://www.remotion.dev), a tool that turns code into video. **This template is not that reel.** It uses the same ideas (letters that punch in, shapes that melt into each other, motion blur) in scenes I made for you to change.

## Start

You need [Node.js](https://nodejs.org). In a terminal:

```sh
git clone https://github.com/hasankarli/creator-toolkit.git
cd creator-toolkit/ai/motion-reel-template
npm install
npm run dev
```

`npm run dev` opens a preview in your browser. `npm run render` saves `out/reel.mp4` (1920 x 1080, 60 fps, no sound). The render took under a minute on my Mac.

## Make it yours

1. Open `src/config.ts`. Change the words, the name and the five colours. Capital letters work best.
2. Open `src/scenes.ts`. Each scene is one function: give it a second, it draws that moment. Change a time, a shape or a size and look at the preview.
3. Change the order or the length of the scenes in the list at the bottom of that file.

| File | What it does |
|---|---|
| `src/config.ts` | Words and colours |
| `src/scenes.ts` | The four scenes |
| `src/kit.ts` | Timing helpers and the word that fills a box |
| `src/index.tsx` | Puts the scenes in order and adds motion blur |

If the preview is slow, set `BLUR` to `1` in `src/index.tsx`. Set it back before you render.

## Learn from a video you like

This is how I worked. It took several rounds of fixes, not one prompt.

**1. Grab a frame every tenth of a second** (needs [ffmpeg](https://ffmpeg.org)):

```sh
mkdir -p frames && ffmpeg -i reference.mp4 -vf fps=10 frames/%04d.png
```

**2. Ask what moves, and when:**

> Look at the images in `frames/`. They are 0.1 seconds apart. List every scene with its start and end time. For each scene, list what moves, from where to where, when it starts and stops, and whether it speeds up, slows down or bounces. Do not write code yet.

**3. Build one scene at a time:**

> Build scene 1 in `src/scenes.ts` as a function of time, using the helpers in `src/kit.ts`. Use the times from your list. Use my own words, colours and shapes from `src/config.ts`.

**4. Compare, fix, repeat:**

> Render the scene and save a frame every 0.1 seconds. Put each one next to the reference frame from the same time. List the differences in timing, size and position, biggest first. Fix the first three, then compare again.

**5. Change it.** Learn the timing from the reference, then use your own words, colours and shapes.

## Credit and licences

- Learning from a video is fine. Before you publish a close copy, ask the person who made it, and name them.
- The code here is under the [MIT License](../../LICENSE-CODE).
- Remotion has its own licence. On 21 December 2026 it was free for individuals and for companies with up to 3 employees; larger companies need a paid licence. Check [the current terms](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
- The font is Archivo Black, under the SIL Open Font License. It loads from Google Fonts, so the first run needs the internet.
