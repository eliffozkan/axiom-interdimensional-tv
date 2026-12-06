# AXIOM

An interdimensional television for exploring alternative mathematical and physical rules. All media is prerecorded and served as static files. Missing images display an explicit signal placeholder.

## Development

```bash
npm install
npm run dev
```

## Add media

Place original photographs in `public/media/originals/` named `coffee.jpg`, `commute.jpg`, `sport.jpg`, `city.jpg`, and `people.jpg`. Put matching alternate images in each universe folder: `featherworld`, `squareworld`, `diamondworld`, `lagworld`, `ghostworld`, and `bubbleworld`. The same five scene names apply to every folder. Images should be 16:9, ideally at least 1600 × 900 pixels. You can add them incrementally; missing files show “SIGNAL UNAVAILABLE.”

For a prerecorded video, place `scene.mp4` beside its `scene.jpg` and add `"universe/scene"` to `videoAssets` in `src/universes.ts`, for example `"featherworld/coffee"`. The image is the fallback if video playback fails. There is no live generation or external API.

Universe names, rules, formulas, explanations, colors, and media folders are in `src/universes.ts`. Add or remove an entry in `universes` to change channels. The UI builds its selectors from this list.

## Controls

Left/right arrows change channels. Up/down arrows change scenes. Use the three view buttons for original, alternate, or draggable comparison. The scientific diagnostics panel explains the rule and labels speculative artwork.
