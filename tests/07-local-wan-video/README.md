# I Ran Wan 2.2 on My Mac. Here's the 480p Result.

**Tool:** [Wan 2.2 TI2V-5B via MLX-Gen (mixed q8/BF16 package)](https://github.com/Wan-Video/Wan2.2) MLX-Gen 0.41.1  
**Licence:** Apache-2.0 (Wan 2.2 model and the tested derivative package); MIT (MLX-Gen, MLX)  
**Kind:** own test  
**Tested on:** 2026-12-13  
**Published on:** 2026-12-13

## What the tool claims

Wan 2.2 is an open-weight video model from Alibaba; MLX-Gen's documentation says it can run Wan on Apple Silicon with the MLX/Metal backend.

## What we tested

We installed MLX-Gen 0.41.1 in a separate Python 3.12 environment on an M5 Max MacBook Pro with 36 GB unified memory and downloaded the AbstractFramework mixed q8/BF16 Wan 2.2 TI2V-5B package. We generated four clips with fixed seeds: three at about 512 x 288 and one at 832 x 480, each 49 frames at 24 FPS. Wall-clock time and peak process memory came from macOS /usr/bin/time -l. Output dimensions were read from the saved MP4 files. Quality was judged by eye on the first, middle and last frames.

- Models: Wan 2.2 TI2V-5B, AbstractFramework mixed q8/BF16 package
- Runs: 4
- Environment: M5 Max MacBook Pro, 36 GB unified memory, 18 CPU cores, 32 GPU cores, Metal 4; MLX-Gen 0.41.1; Python 3.12

## Results

| Measure | Value | Note |
|---|---|---|
| Text-to-video product reveal, 512 x 288, 30 steps: wall clock | 106.88 s | Peak process footprint 12.1 GiB. |
| Image-to-video product movement, 480 x 288, 30 steps: wall clock | 99.99 s | Requested 512 x 288; the 640 x 384 source aspect ratio produced 480 x 288. Peak footprint 12.2 GiB. |
| Text-to-video reflective 3D motion, 512 x 288, 30 steps: wall clock | 105.05 s | Peak process footprint 11.9 GiB. |
| Text-to-video 480p product reveal, 832 x 480, 40 steps: wall clock | 297.78 s | Peak process footprint 20.9 GiB. It used 40 steps instead of 30, so this is not a resolution-only comparison. |
| Clips generated, each 49 frames at 24 FPS (about 2.04 s) | 4 |  |
| Model package size on disk | 16.94 GiB | Separate Python environment about 1.3 GiB. |
| Additional API charges for the four runs | $0 | Excludes hardware, electricity and time. |
| Quality observations | Inconsistent | The first speaker render drifted toward glass. The image-conditioned clip kept the phone shape closer but developed background artifacts. The 480p mid-frame was closer to the requested speaker and pedestal. |

## Verdict

Four local Wan 2.2 runs on an M5 Max using MLX + Metal. They took 100–298 seconds each and incurred $0 in additional API charges.

## Limits

- Four runs, one prompt family, one machine; one seed per configuration.
- The 36 GB M5 Max is a tested configuration, not a minimum-memory guarantee. Intel Macs and other backends were not tested.
- The 480p run used 40 steps and the others 30, so timings are not a clean resolution comparison.
- Memory is the macOS peak process footprint, not dedicated GPU memory.
- Quality was judged by eye on a few frames; no quality metric was computed.
- Results can vary with package revision, hardware and runtime.

## Prompts and commands

### Setup: install MLX-Gen and download the model

command · [prompts/setup-commands.txt](prompts/setup-commands.txt)

```text
# WARNING: this downloads the model package, about 17 GiB (16.94 GiB measured), and the Python environment adds about 1.3 GiB. Check your free disk space first.
# The Python path (/opt/homebrew/bin/python3.12) is for Python installed with Homebrew on Apple silicon; change it for your setup.

mkdir -p "<your-working-folder>"
cd "<your-working-folder>"
uv venv --python /opt/homebrew/bin/python3.12 .venv
uv pip install --python .venv/bin/python 'mlx-gen==0.41.1'
.venv/bin/python -c 'from importlib.metadata import version; print(version("mlx-gen"))'
ffmpeg -version
.venv/bin/python -c 'import mlx.core as mx; print(mx.default_device()); print("Metal available:", mx.metal.is_available())'
mkdir -p outputs

MODEL=AbstractFramework/wan2.2-ti2v-5b-diffusers-8bit
HF_HUB_DISABLE_XET=1 .venv/bin/mlxgen download --model "$MODEL"
```

### Text-to-video run (seed 1001)

command · [prompts/text-to-video.txt](prompts/text-to-video.txt)

```text
/usr/bin/time -l .venv/bin/mlxgen generate --model "$MODEL" \
  --prompt 'A cinematic premium technology product reveal in a dark studio. A sleek graphite wireless speaker stands on a polished black pedestal. Cool turquoise edge lights sweep across its curved surface as the camera slowly dollies forward. Subtle atmospheric haze, realistic materials, elegant commercial lighting, shallow depth of field.' \
  --width 512 --height 288 --frames 49 --fps 24 --steps 30 \
  --seed 1001 --low-ram --metadata --output outputs/01-product-reveal.mp4
```

### Image-to-video run (seed 1002)

command · [prompts/image-to-video.txt](prompts/image-to-video.txt)

```text
# You must supply your own reference image: outputs/product-reference.png is the product picture we used and is not published. Put your own image at that path or change --image.

/usr/bin/time -l .venv/bin/mlxgen generate --model "$MODEL" \
  --image outputs/product-reference.png \
  --prompt 'The futuristic smartphone remains centered on the dark studio stage. A soft turquoise rim light moves across the device as the camera slowly pushes in, reflections slide naturally across the glass screen, cinematic product advertising, realistic reflections, smooth restrained motion.' \
  --width 512 --height 288 --frames 49 --fps 24 --steps 30 \
  --seed 1002 --low-ram --metadata --output outputs/02-image-to-video.mp4
```

### Check the saved clip's real dimensions

command · [prompts/inspect-output.txt](prompts/inspect-output.txt)

```text
ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,avg_frame_rate,nb_frames,duration \
  -of default=noprint_wrappers=1 outputs/02-image-to-video.mp4
```

### 15 practical prompts for Wan 2.2

prompt · [prompts/practical-15-prompts.txt](prompts/practical-15-prompts.txt)

```text
1. **Product reveal:** A graphite speaker centered on a dark stone pedestal. Slow camera push, narrow warm rim light, fixed body silhouette and no text.
2. **Screen reflection:** Use the supplied phone image. Keep its outline fixed while a soft window reflection slides across the glass. Keep artwork legible.
3. **Material test:** One brushed aluminum cylinder, small slow turn, broad rectangular key light, black background and stable contact shadow.
4. **Macro detail:** Close-up of one physical USB-C port on an unbranded computer. Slow lateral slide, consistent connector geometry, no disconnected cables.
5. **Reflective objects:** Three objects, one chrome and two translucent glass. Slow orbit over polished black stone. Keep the spacing and number of objects unchanged.
6. **Cable motion:** A single cloth-braided cable rests on a desk. Camera tracks from connector to device. The cable moves subtly near the connector.
7. **Camera-only motion:** Preserve the supplied still. Do a short, smooth dolly right. Keep the desk and all props in the same place.
8. **Lighting-only motion:** Fixed camera on dark ceramic headphones, slow amber lighting sweep. Preserve the earcup shape and the product framing.
9. **Atmosphere plate:** A quiet hazy technology studio wall, soft spotlight sweep, empty foreground and no people or letters. Leave room for a title.
10. **Texture background:** Macro of a dark layered circuit board, small highlight moving across a surface, shallow focus and no invented brand text.
11. **Screen-safe cutaway:** An empty monitor with blank dark glass and an even border. Lock the camera just off-center so an editor can replace the screen.
12. **Depth test:** A small front glass plate, a metal object behind it, and one quiet background shape. Gentle camera movement should create distinct parallax.
13. **Clean opening frame:** Begin with a single centered device already visible. Add a measured forward move, and keep the start and end frames usable.
14. **Image constraint:** Preserve the face, proportions and colors of my source object. Change only background light direction. Stop if the subject drifts.
15. **Prompt an agent for a review:** Without running inference, inspect the existing clip and metadata. Compare first, middle and last frames with my prompt. Flag drift, artifacts and mismatched dimensions, then propose one change.
```

## Watch

- [YouTube](https://www.youtube.com/shorts/LuPDet8ak7o)

## Sources

- [Wan 2.2 upstream](https://github.com/Wan-Video/Wan2.2)
- [Wan 2.2 TI2V-5B Diffusers model](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B-Diffusers)
- [Mixed q8/BF16 package tested](https://huggingface.co/AbstractFramework/wan2.2-ti2v-5b-diffusers-8bit)
- [MLX-Gen Wan documentation](https://github.com/lpalbou/mlx-gen/blob/main/docs/wan-video.md)
- [Local AI Video Toolkit (full guide)](https://github.com/hasankarli/creator-toolkit/tree/main/ai/local-ai-video-toolkit)
