import { loadFont } from '@remotion/google-fonts/ArchivoBlack';
import { useLayoutEffect, useRef, useState } from 'react';
import { Composition, continueRender, delayRender, registerRoot, useCurrentFrame } from 'remotion';
import { H, W } from './kit';
import { scenes } from './scenes';

const FPS = 60;
const BLUR = 16; // moments averaged into one frame. Set it to 1 for a faster preview.
const { waitUntilDone } = loadFont('normal', { weights: ['400'], subsets: ['latin'] });

let sum = 0;
const starts = scenes.map((scene) => {
  const from = Math.round(sum * FPS);
  sum += scene.seconds;
  return from;
});
const total = Math.round(sum * FPS);

const Reel = () => {
  const frame = useCurrentFrame();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender('Loading the font'));

  useLayoutEffect(() => {
    waitUntilDone().then(() => setReady(true));
  }, []);

  useLayoutEffect(() => {
    if (!ready || !canvas.current) return;
    const c = canvas.current.getContext('2d')!;
    const sample = document.createElement('canvas');
    sample.width = W;
    sample.height = H;
    const s = sample.getContext('2d')!;
    const index = starts.findLastIndex((from) => frame >= from);
    // Motion blur: draw several moments inside this frame and average them, like an open camera shutter.
    for (let i = 0; i < BLUR; i++) {
      s.save();
      scenes[index].draw(s, (frame - starts[index] + (i / BLUR) * 0.8) / FPS);
      s.restore();
      c.globalAlpha = 1 / (i + 1);
      c.drawImage(sample, 0, 0);
    }
    continueRender(handle);
  }, [frame, ready, handle]);

  return <canvas ref={canvas} width={W} height={H} />;
};

registerRoot(() => <Composition id="Reel" component={Reel} width={W} height={H} fps={FPS} durationInFrames={total} />);
