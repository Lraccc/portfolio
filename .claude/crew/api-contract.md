# api-contract (data contract): smooth scrolling + no laptop drag on touch screens

There are no HTTP endpoints, because the site has no backend. For this feature, the contract is the 3D model's files.
backend-dev owns the files in `public/`, and ui-ux-dev owns `Laptop3D.tsx`, which loads them. Only the architect edits this
file. The exact class names and strings that the tests check are in spec.md.

## Model files (no path changes)
- `app/components/Laptop3D.tsx` loads `/3dImages/laptop/scene.gltf` (lines 13 and 115). This stays unchanged.
- `scene.gltf` references exactly these images, relative to `public/3dImages/laptop/`. Names and formats stay the same:

| uri | now | after T6 |
|-----|-----|----------|
| `textures/Material_baseColor.png` | 1024x1024 PNG | unchanged |
| `textures/Material.006_baseColor.jpeg` | 4096x4096 JPEG, 2,537,813 bytes | 2048x2048 JPEG, at most 1,000,000 bytes |
| `textures/Display_baseColor.png` | 600x600 PNG | unchanged |
| `textures/Display_normal.png` | 1024x1024 PNG | unchanged |

- `scene.gltf`, `scene.bin` (6,132,912 bytes) and every other file in `public/` stay byte-identical. UVs run from 0 to 1, so a
  smaller image needs no edit to the gltf.
- ui-ux-dev changes no asset path.

## Error cases
- If the texture is renamed or re-formatted (for example to `.jpg` or `.webp`), GLTFLoader gets a 404 and the laptop fails to load, with no
  fallback. Test: every `images[].uri` in scene.gltf exists.
- If the model is re-exported (scene.gltf or scene.bin changed), that is out of scope, because it is option O1. Test:
  `buffers[0].byteLength` equals the size of scene.bin.
