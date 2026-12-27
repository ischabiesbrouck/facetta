# Facetta | creative tools

**Photo editing, vector design, page layout, print production and 3D — in one browser app.**

▶ **Open the live app:** https://ischabiesbrouck.github.io/facetta/app/

No installation, no account, no server. Facetta is a single HTML file that runs entirely in your browser; your work stays on your own device.

![Pim, the sample 3D character, waving](pim-zwaait.gif)

*Pim, the sample 3D character, animated and rendered inside Facetta.*

---

**Website:** https://ischabiesbrouck.github.io/facetta/ · **Open the app:** https://ischabiesbrouck.github.io/facetta/app/ · **Free for 90 days**, then €25 once

## Contents

- [Features](#features)
- [Getting started](#getting-started)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Saving and privacy](#saving-and-privacy)
- [Languages](#languages)
- [Known limitations](#known-limitations)
- [Running it yourself](#running-it-yourself)

---

## Features

### Photo
- Layers with blend modes, opacity, groups, clipping masks and layer masks
- Pixel selections: rectangle, ellipse, lasso and magic wand, with add/subtract, feather, grow and shrink
- Retouching: healing brush, content-aware fill, clone stamp, dodge, burn and blur brush
- Adjustments: curves, levels, dehaze, split toning, duotone, auto contrast and colour, plus 18 one-click presets
- Filters such as motion blur, tilt-shift, halftone, emboss and RGB split
- Layer styles: outer and inner glow, inner shadow, bevel and emboss, colour/gradient overlay and reflection

### Vector and logos
- Pen tool with anchor points and Bézier handles
- Boolean shape operations (unite, subtract, intersect, exclude) and compound paths
- Text to outlines and image tracing (single colour or up to 16 colours)
- SVG import as editable vectors and SVG export
- Text on an arc or circle, 3D text depth, metallic and multi-stop gradients

### Layout
- Multi-page documents with master pages and automatic page numbers
- Linked text frames with columns that flow across pages
- Paragraph and character styles, lists, justification and rich text
- Rulers, guides, margins, column grids, rule-of-thirds grid

### Print
- Vector PDF export with bleed, crop marks and registration marks
- CMYK output with a total ink limit and black text printed on black ink only, soft proof and gamut warning
- Spot colours, overprint and a preflight check
- Units in millimetres, centimetres, points or pixels

### 3D workspace ("Space")
- Primitives, 3D text, extrusions and lathe shapes from your 2D designs
- Edit mode for vertices and faces, fast boolean operations (large meshes are computed in the background) and a stack of non-destructive modifiers
- Physically based materials, textures and patterns, sun and point lights with shadows
- Fast real-time view plus a ray-traced renderer for realistic light, with a denoiser
- Skeletons, particles, cloth and fluid simulation
- Keyframe timeline with ready-made animations (turntable, float, bounce, camera orbit)
- On-canvas move / rotate / scale handles, navigation gizmo and modal keys (G, R, S, then X/Y/Z)
- Export to GLB, OBJ, STL, 3MF, MP4/WebM video, GIF and PNG sequences

### Templates
Four ready-to-edit starting points: a gospel-night poster, a nature-walk poster, a two-page newsletter and the 3D character Pim. All names, dates and addresses in them are fictional placeholders.

---

## Getting started

1. Open the [live app](https://ischabiesbrouck.github.io/facetta/app/).
2. In the welcome window, pick a template or **New document**.
3. Click any text or shape to edit it in the panel on the right.
4. Export through **Export** (top right): PNG, JPG, SVG, print PDF and more.
5. For 3D, click **3D** in the top bar. The workspace opens with the demo character Pim; press **Space** to watch him wave. Pim is always there when you open the 3D workspace; your own scene is kept and can be brought back with **3D → Restore previous 3D scene**. **3D → New 3D scene** gives you an empty scene.

Press **Ctrl+K** to search every command, or **F1** for the built-in manual.

## Keyboard shortcuts

| Action | Shortcut |
|---|---|
| Command search | Ctrl+K |
| Undo / redo | Ctrl+Z / Ctrl+Shift+Z |
| Save project | Ctrl+S |
| Duplicate layer | Ctrl+J |
| Deselect | Ctrl+D |
| Curves | Ctrl+M |
| Toggle panels | Tab |
| 3D workspace | Ctrl+Shift+3 |
| 3D move / rotate / scale | G / R / S, then X, Y or Z to lock an axis |
| Play animation (3D) | Space |

The complete list is under **Help → Keyboard shortcuts**, and shortcuts can be customised.

## Trial and license
Facetta can be used free for 90 days with every feature. After that it asks for a personal license code (€25, one-off). Your designs are kept, and you can always save them as a project file. License codes are signed and checked offline in the browser.

## Saving and privacy

- Your current work is saved automatically in your browser's local storage, with recovery versions every two minutes.
- **File → Save** writes a project file to your computer.
- Nothing is uploaded: Facetta has no backend, no analytics and no account system. Every visitor works only in their own browser.

## Languages

The interface is available in English, Dutch, Spanish, French, German, Portuguese, Russian, Chinese, Japanese, Hindi and Arabic. Choose a language in the welcome window or under **Help → Language**. The built-in manual and some longer messages are currently in Dutch only.

## Known limitations

- No AI features (generative fill, AI upscaling); these would need an external service.
- No cloud storage or real-time collaboration: your work stays in your own browser.
- The built-in CMYK model follows the published FOGRA39 aims but is not the official profile file. For exact results, load your printer's ICC profile.
- Ray tracing still shows some grain at very low sample counts, even with the denoiser. Booleans on meshes above 400,000 triangles are refused.
- Large photos (50 MP and up) adjust smoothly thanks to background processing, but brushes and filters still work at full size and can be slower.
- Facetta is made for computers and tablets; on phones it shows a notice first.

## Running it yourself

Download [`index.html`](index.html) and open it in a recent version of Chrome, Edge or Firefox. That's it — there is no build step and there are no dependencies to install. Fonts are loaded from Google Fonts when online.

