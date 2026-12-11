# Cardistry moves

A static site with 13 cardistry moves grouped by stage (Intro, Beginner, Popular, Specialized). Each move has a tip, common mistakes and an empty box where its video goes. Everything is in `index.html`, with no build step.

## Publish on GitHub Pages

Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", pick `main` and `/ (root)`, and save. The site is at `https://thezimouz.github.io/cardistry/`.

## Edit the content

The moves, tips and mistakes are in the `MOVES` list near the bottom of `index.html`. The general notes and the showcase plan are plain HTML above it.

## Videos

The video boxes are blank on purpose. Files already uploaded to `videos/` are not used by the page yet.
