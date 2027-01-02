# Phase 5C Stage A — asset provenance

All study assets are stored under `docs/fieldnotes/phase5c/assets/`. No production asset was replaced. No application screenshots, stock photographs, film stills, movie logos, video backgrounds or audio are used.

| Study file | Source | Meaning | Bytes |
| --- | --- | --- | --- |
| `assets/blogflow.webp` | Unmodified copy of `public/images/projects/blogflow/atelier-cover.webp` | Existing original conceptual editorial artwork | 237,086 |
| `assets/rentflix.webp` | Unmodified copy of `public/images/projects/rentflix/atelier-cover.webp` | Existing original conceptual architectural miniature | 263,834 |
| `assets/auv.webp` | Unmodified copy of `public/images/projects/auv/underwater-study.webp` | Existing original conceptual underwater artwork | 46,304 |
| `assets/contact-sheet.webp` | New built-in imagegen output, converted to WebP quality 84 with installed Sharp | Fictional architectural photographic studies and fictional engineering-note texture | 356,978 |

The generated contact sheet is 1536 × 1024. It is not an authentic photograph of Chiraag's workspace, handwriting, travel or research. Its handwritten marks are decorative, not evidence or claims. The three project images also remain conceptual and are not representations of implemented interfaces or measured outcomes.

The new output was generated on 2 January 2027 using the built-in `image_gen` tool through the imagegen skill. CLI/API fallback was not used. Original output: `01a2d0f5-79d0-7061-9941-804d6402829c/exec-dcee3259-801e-49cb-8f47-336382c7c687.png` in the local generated-image archive. The project uses the self-contained WebP above, not that external archive path.

## Exact generation prompt

> Use case: photorealistic-natural. Asset type: original photographic supporting asset for a cinematic editorial developer portfolio collage, NOT a website mockup. Generate one high-resolution landscape photograph of a physical analog contact sheet on charcoal black cotton paper, viewed straight overhead. The sheet contains three large grayscale architectural study photographs: close view of weathered concrete stairs with hard afternoon shadows; a brutalist facade with a deeply recessed window; a close fragment of a ribbed concrete wall and thin diagonal sunlight. Beside the contact sheet a partially overlapping torn ivory engineering notebook page, with faint hand-drawn boxes and connecting lines, small informal graphite mathematical doodles, subtle illegible handwritten marks; these are fictional design studies, no personal facts or measurements. Matte photographic silver gelatin print, realistic fiber, slightly rough torn edges, black film borders, restrained rust-red grease pencil crop marks, fine photographic grain. Carefully art-directed independent cinema archive quality, tactile and understated. Flat lay, no desk objects, no hands, no people, no computers, no screens, no logos, no title, no large typography, no watermarks, no fantasy imagery, no shiny metal. Palette carbon black, aged ivory, silver ash, very restrained dull crimson. Architectural images should occupy most of the frame with the ivory notes only along one edge. Realistic analog photographic texture, not simple vector art or 3D geometric sculptures.

## Typography and masks

The title alphabet is original path geometry in `scripts/build-phase5c-studies.mjs`: narrow heavy proportions, chamfered corners, open rectangular counters and a shallow offset edge. No existing movie logotype was traced or reconstructed. These are display paths for the ten letters used by the name, not an installable font.

Every title glyph contains an SVG `<image>` clipped by its own original glyph path. The image references point to the three existing project artworks. They are genuine photographic image masks, not gradient fills. All repeated references share the same three image resources. After the masked-image sequence, the base aged-ivory silhouette and a low-opacity print texture remain.

Body and editorial supporting text use the system Arial and Georgia stacks in these isolated studies. Stage B can inherit the existing Space Grotesk/Fraunces/IBM Plex Mono system without adding another font family. No font or animation package was installed.
