# AI Built 20 3D Models Without Blender. Then I Checked the Gears.

**Tool:** [Sculta](https://github.com/wrong-nebula/sculta) 0.4.7  
**Licence:** GPL-3.0-or-later  
**Kind:** own test  
**Tested on:** 2026-12-14  
**Published on:** 2026-12-16

## What the tool claims

Sculta is an open-source tool that lets an AI agent build 3D models without opening Blender: the agent writes code and Sculta creates the geometry.

## What we tested

One AI agent was asked to build 20 different 3D models by writing Sculta code from an assignment per model, after the model wrote its own design brief. The models were exported as GLB files and opened in Blender 5.3.0 and loaded with Three.js. For one model, a planetary gear set, we then ran Sculta's build check (sculta eval) and its separate check (sculta lint), measured the volume where gear teeth overlap with Sculta and with an independent Blender boolean, and measured again after turning the center gear 10 degrees.

- Models: Claude Sonnet 5.5 (claude-sonnet-5-5), as the generating agent
- Runs: 1
- Environment: Sculta 0.4.7 native binary, Blender 5.3.0, Three.js 0.187; one computer. Models built 2026-12-14, checks repeated 2026-12-15.

## Results

| Measure | Value | Note |
|---|---|---|
| Models that opened in Blender, of 20 | 20 | Blender 5.3.0 imported each GLB. |
| Models that loaded in Three.js, of 20 | 20 | Parsed with GLTFLoader in the repeat run; an earlier run also rendered them. |
| Models whose first build failed, of 20 | 14 | 12 were code Sculta does not accept, 2 were geometry errors. The agent fixed all of them. |
| Tooth overlap per gear pair (3 pairs), cubic millimetres | 178.08 | Same value from Sculta's boolean and from an independent Blender boolean; about 1.9% of the center gear's volume per pair. Never zero across 20 rotation positions in one tooth pitch (171.6 to 178.1). |
| sculta eval on the gear model | OK, no warnings | Strict is the default. |
| sculta lint on the gear model | 10 findings | Includes all three overlapping gear pairs. Not all 10 are faults; some are probably intended contact. |
| Overlap per pair after turning the center gear 10 degrees, cubic millimetres | 0 | Sculta and Blender agree. The outer gears still overlap the ring gear by 0.1 to 0.3 mm3, unchanged. |
| Ring gear overlap if the three outer gears are turned 10 degrees instead, cubic millimetres per pair | 377 to 389 | The collision moves to the ring gear. |

## Verdict

The model looks right. But that doesn't mean it's built correctly. One machine passed the build check (sculta eval), yet its gear teeth pass through each other. The separate check (sculta lint) reports it. One project, one run, Sculta v0.4.7. This is not a benchmark.

## Limits

- One agent, one tool version, one computer, one run.
- Whether the gears would turn was not tested; no physics or print test.
- The overlap may not have been intended. The assignment for this model was "exploded assembly with separate components"; the planetary gear design was the generating model's own design brief, in which overlapping teeth are not expected.
- Only one model was inspected in depth; the other 19 were not checked for overlaps.
- Cost and speed against other tools were not measured.
- Sculta's lint reports 10 findings on this model, and not every one is necessarily a fault.
- Shown 3D scenes use our own materials and lighting; some animations are illustrative.

## Prompts and commands

### Model 11: gear (assignment and model-written design brief)

prompt · [prompts/model-11-gear.txt](prompts/model-11-gear.txt)

```text
# 11_gear: generation prompt

Assignment (from the orchestrator): "gear"

Shared requirements: genuinely detailed, named parts, PBR materials, semantic bevels; assets 15-20 keep moving parts separate with sensible pivots.

Design brief written by the generating model before authoring:

40-tooth wheel with recessed web and six windows, raised hub, 14-tooth pinion, shaft, key and set collar.

Generator: Claude Sonnet 5.5 (claude-sonnet-5-5), writing Sculta-Pipe by hand. No external 3D generator, no downloaded meshes or textures.
```

### Model 15: planetary gear assembly (assignment and model-written design brief)

prompt · [prompts/model-15-planetary-gear-assembly.txt](prompts/model-15-planetary-gear-assembly.txt)

```text
# 15_exploded_assembly: generation prompt

Assignment (from the orchestrator): "exploded assembly with separate components"

Shared requirements: genuinely detailed, named parts, PBR materials, semantic bevels; assets 15-20 keep moving parts separate with sensible pivots.

Design brief written by the generating model before authoring:

Base, input shaft, ball bearing, sun, three planets, internal ring gear, carrier with pins, output shaft, cover and screws, spread along Z.

Generator: Claude Sonnet 5.5 (claude-sonnet-5-5), writing Sculta-Pipe by hand. No external 3D generator, no downloaded meshes or textures.
```

### Model 05: CPU processor (assignment and model-written design brief)

prompt · [prompts/model-05-cpu-processor.txt](prompts/model-05-cpu-processor.txt)

```text
# 05_cpu_processor: generation prompt

Assignment (from the orchestrator): "CPU processor"

Shared requirements: genuinely detailed, named parts, PBR materials, semantic bevels; assets 15-20 keep moving parts separate with sensible pivots.

Design brief written by the generating model before authoring:

45 mm substrate with side notches, stepped heat spreader with engraved-style label, SMD components, gold pin-1 mark, underside land grid and capacitors.

Generator: Claude Sonnet 5.5 (claude-sonnet-5-5), writing Sculta-Pipe by hand. No external 3D generator, no downloaded meshes or textures.
```

### Model 07: server rack (assignment and model-written design brief)

prompt · [prompts/model-07-server-rack.txt](prompts/model-07-server-rack.txt)

```text
# 07_server_rack: generation prompt

Assignment (from the orchestrator): "server rack"

Shared requirements: genuinely detailed, named parts, PBR materials, semantic bevels; assets 15-20 keep moving parts separate with sensible pivots.

Design brief written by the generating model before authoring:

Posts, plinth and top with cable holes, mounting rails, two 1U-style servers with drive bays, GPU node with grilles, storage, switch with ports and LEDs, patch panel with cables, UPS with screen, handles.

Generator: Claude Sonnet 5.5 (claude-sonnet-5-5), writing Sculta-Pipe by hand. No external 3D generator, no downloaded meshes or textures.
```

### Model 09: laptop-inspired model (assignment and model-written design brief)

prompt · [prompts/model-09-laptop.txt](prompts/model-09-laptop.txt)

```text
# 09_laptop: generation prompt

Assignment (from the orchestrator): "laptop-inspired model"

Shared requirements: genuinely detailed, named parts, PBR materials, semantic bevels; assets 15-20 keep moving parts separate with sensible pivots.

Design brief written by the generating model before authoring:

Rounded unibody base with key grid, trackpad, speaker holes, hinge barrels and feet; lid opened about 105 degrees with webcam and an abstract code and chart screen.

Generator: Claude Sonnet 5.5 (claude-sonnet-5-5), writing Sculta-Pipe by hand. No external 3D generator, no downloaded meshes or textures.
```

### The two checks: build check and lint

command · [prompts/check-commands.txt](prompts/check-commands.txt)

```text
sculta eval --unit mm <your-model>.sculta
sculta lint <your-model>.sculta
```

## Watch

- [YouTube](https://www.youtube.com/shorts/z2Ui5T30BKQ)

## Sources

- [Sculta on GitHub](https://github.com/wrong-nebula/sculta)
- [Blender](https://www.blender.org)
