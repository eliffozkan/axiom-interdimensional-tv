# AXIOM

An interdimensional television for exploring alternative mathematical and physical rules. All 42 images, including Earth references, are AI-generated illustrations served as static files. They are not documentary photographs or exact scientific simulations.

## Development

```bash
npm install
npm run dev
```

## Add media

The five core scenes (`coffee`, `commute`, `sport`, `city`, `people`) exist in all seven universe folders. `nature` exists in Earth, Squareworld, Diamondworld and Bubbleworld. `automotive` exists in Earth, Squareworld and Bubbleworld. The app only offers scenes available for the selected universe. Portrait media is shown uncropped against the dark TV screen.

To replace media, use the same scene filenames in `public/media/originals/`, `featherworld/`, `squareworld/`, `diamondworld/`, `lagworld/`, `ghostworld/`, or `bubbleworld/`. Update `additionalSceneAvailability` in `src/universes.ts` if availability changes. The Squareworld leaf uses raised square facets; the Diamondworld leaf uses recessed diamond-like facets. These are artistic interpretations of their respective metrics.

For a prerecorded video, place `scene.mp4` beside its `scene.jpg` and add `"universe/scene"` to `videoAssets` in `src/universes.ts`, for example `"featherworld/coffee"`. The image is the fallback if video playback fails. There is no live generation or external API.

Universe names, rules, formulas, explanations, colors, and media folders are in `src/universes.ts`. Add or remove an entry in `universes` to change channels. The UI builds its selectors from this list.

## Controls

Left/right arrows change channels. Up/down arrows change scenes. Use the three view buttons for original, alternate, or draggable comparison. The scientific diagnostics panel explains the rule and labels speculative artwork.
