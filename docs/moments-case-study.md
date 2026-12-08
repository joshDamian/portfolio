# Moments — portfolio case study

Everything here was captured from the release APK (0.20.0, retaken 10 Nov 2026) running on a Pixel
emulator, with demo data built in the app itself: two plans (Tennis at the club,
Sunday hike), one live day, six memories across five days, handwritten captions.

## What was added

```
public/project-images/moments/
  cover.png               3200x1800, three phones on warm paper
  gallery/*.png           1080x2400, 12 screens
```

The cover is exactly 16:9, so `.case__cover` shows all of it without cropping.
The entry below is in `src/data/projects.json` at the top of the list, and the
dimensions are in `src/v2/data/imageSizes.js`.

## projects.json entry

Added to `src/data/projects.json` (top of the list — newest first):

```json
{
  "name": "Moments",
  "description": "An Android app for the moments you plan around. You build a timeline that leads up to a pinned time — tennis at 5:30pm — get nudged at each step, and keep photos, videos and notes on the steps as they happen. Every day becomes a gallery you can flip back through, and any memory can go out as a postcard. Kotlin and Jetpack Compose, everything on the phone.",
  "image": "/project-images/moments/cover.png",
  "linkIsExternal": false,
  "timestamp": "Oct 2026",
  "id": "moments",
  "role": "Solo builder",
  "mediaFolder": "/project-images/moments",
  "showcase": [
    "/gallery/the_day_so_far.png",
    "/gallery/journal.png",
    "/gallery/memories.png",
    "/gallery/memory.png",
    "/gallery/photo_postcard.png",
    "/gallery/film_frame.png",
    "/gallery/plan_steps.png",
    "/gallery/plans.png",
    "/gallery/plan_for_a_day.png",
    "/gallery/add_a_memory.png",
    "/gallery/nudges.png",
    "/gallery/on_this_phone.png"
  ]
}
```

Captions come from the filenames: "The Day So Far", "Journal", "Memories",
"Memory", "Photo Postcard", "Film Frame", "Plan Steps", "Plans", "Plan For A Day",
"Add A Memory", "Nudges", "On This Phone".

## src/v2/data/imageSizes.js

Without these the gallery falls back to 16:10 and jumps as each image decodes.

CARD_SIZES:

```js
  "/project-images/moments/cover.png": [3200, 1800],
```

GALLERY_SIZES (all twelve):

```js
  "/project-images/moments/gallery/the_day_so_far.png": [720, 1600],
  "/project-images/moments/gallery/journal.png": [720, 1600],
  "/project-images/moments/gallery/memories.png": [720, 1600],
  "/project-images/moments/gallery/memory.png": [720, 1600],
  "/project-images/moments/gallery/photo_postcard.png": [720, 1600],
  "/project-images/moments/gallery/film_frame.png": [720, 1600],
  "/project-images/moments/gallery/plan_steps.png": [720, 1600],
  "/project-images/moments/gallery/plans.png": [720, 1600],
  "/project-images/moments/gallery/add_a_memory.png": [720, 1600],
  "/project-images/moments/gallery/nudges.png": [720, 1600],
  "/project-images/moments/gallery/on_this_phone.png": [720, 1600],
```

## Nothing else in the template needs changing

- No link button: it only renders when `url` and `linkIsExternal` are set, and
  the repo is private.
- No diagrams: the "How it's built" section only renders for projects with
  `diagrams`, and its intro paragraph is still hardcoded to Bench. Leaving
  `diagrams` off Moments avoids that; adding a diagram later means giving that
  paragraph a per-project `diagramNote` first.

## Gallery order, if you want to tell the story

The Day So Far (live countdown mid-run) → Journal → Memories → Memory →
Postcard → Film frame → Plan → Plans → Plan for a day → Add a memory → Nudges → On This Phone.
