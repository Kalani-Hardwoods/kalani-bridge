# Kalani Bridge logo concepts

Open `preview.html` to compare every concept with the current logo at 72, 36, 32 and 16px, on the site's light and dark colors.

## Why the original logo was replaced

It's the combination, not any single part: a bright orange-yellow rounded box, near-black heavy shapes inside it, and a dark page around it. On the dark theme that is very close to the Pornhub color scheme. The bridge was also a stock Tabler icon, so it has no identity of its own to push back with.

All of these concepts follow three rules:

1. **No bright yellow box.** Gold is a small accent at most. The main color is the wood brown already used for "hardwood inventory" on the homepage.
2. **No black and orange pairing.** Darks are brown or green, and lights are cream.
3. **Original shapes.** Nothing is taken from Tabler.

## The concepts

### 1. Butterfly key

<img src="1-butterfly-key-tile.svg" width="96" alt="Butterfly key, dark wood"> <img src="1-butterfly-key-tile-light.svg" width="96" alt="Butterfly key, light wood"> <img src="1-butterfly-key-mark.svg" width="96" alt="Butterfly key, one color">

A butterfly key is the inlay woodworkers set across a crack or seam to hold two pieces of wood together. It is a bridge, made of hardwood. The two boards are AppSheet and Shopify, and the key is this project.

- **For:** it says both "hardwood" and "bridge" without drawing a bridge. It is simple enough to hold up at 16px.
- **Against:** people who don't know joinery may see a bow tie. The seam and two wood tones help, but that reading won't go away completely.

### 2. Ring arch

<img src="2-ring-arch-tile.svg" width="96" alt="Ring arch, color"> <img src="2-ring-arch-mark.svg" width="96" alt="Ring arch, one color">

Tree growth rings, cut in half, become the arches under a bridge deck.

- **For:** wood and bridge in one shape, and it looks good large.
- **Against:** when small it resembles a Wi-Fi symbol, and the rings blur at 16px. The favicon would need a version with fewer rings.

### 3. K span

<img src="3-k-span-tile.svg" width="96" alt="K span, color"> <img src="3-k-span-mark.svg" width="96" alt="K span, one color">

A K for Kalani: a tower, a sweeping cable above and an arch below.

- **For:** the clearest of the first four at 16px, and the safest choice.
- **Against:** it says "Kalani" more than "bridge" or "wood", and letter logos are common.

### 4. Reflection

<img src="4-reflection-tile.svg" width="96" alt="Reflection, color"> <img src="4-reflection-mark.svg" width="96" alt="Reflection, one color">

An arch bridge over water, which can also be read as a sunrise over the ocean. The deep green moves furthest from the original colors.

- **For:** friendly, with the strongest sense of Hawaiʻi.
- **Against:** the most detailed, so it is the weakest at 16px. Green would also be a new color for the site.

### 5. Canopy (current logo)

<img src="5-canopy-tile.svg" width="96" alt="Canopy tile"> <img src="5-canopy-mark.svg" width="96" alt="Canopy transparent mark">

Two broad crowns frame a low footbridge. The cable and deck dip between flared trunks. This is the clearest side view at navigation size.

### 6. Creek bend

<img src="6-creek-bend-tile.svg" width="96" alt="Creek bend tile"> <img src="6-creek-bend-mark.svg" width="96" alt="Creek bend transparent mark">

One bank sits higher than the other. A narrow stream winds toward the viewer under the rising deck. The light tile uses the same cream as the site’s brand wash.

### 7. Trailhead

<img src="7-trailhead-tile.svg" width="96" alt="Trailhead tile"> <img src="7-trailhead-mark.svg" width="96" alt="Trailhead transparent mark">

Looking down the planks, the handrails lead toward a patch of sun between the trees. The gaps between planks read best at 36px and above.

## Which file goes where

| Place                              | Use                                   |
| ---------------------------------- | ------------------------------------- |
| Favicon, homepage navbar, login    | `*-tile.svg` (has its own background) |
| Docs sidebar, or any one-color use | `*-mark.svg` (no background)          |

The marks use `currentColor`, so they follow the text color in light and dark mode. That only works when the SVG is inline, such as in a React component. Loaded through `<img>` or `next/image`, they show as black.

## Do you need PNGs?

Keep SVG as the original and export PNGs only where SVG isn't accepted:

| File                | Size                    | Why                                                                                                                  |
| ------------------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Apple touch icon    | 180 × 180               | iPhone and iPad home screens. Export with square corners and no transparency, because iOS rounds the corners itself. |
| `favicon.ico`       | 16, 32 and 48           | Older browsers and tools that ask for it by name                                                                     |
| App icons           | 192 × 192 and 512 × 512 | Only if the site gets a web app manifest                                                                             |
| Social preview      | 1200 × 630              | Link previews in Slack, Messages and so on. This is a full banner, not just the logo.                                |
| Email and documents | About 512 wide          | Many email apps don't show SVG                                                                                       |

Export each size from the SVG instead of shrinking one large PNG, and check the 16px version by eye.

## Before you settle on one

These are drafts. Show the favorite to a few people at small size and ask what they see first. Run a reverse image search as well, and a trademark check if it will be used outside the company. Neither has been done.
