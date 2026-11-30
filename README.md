# Cardistry videos

A small static site that shows every video in the `videos/` folder. There is no build step and no list to edit: add a video file, wait about a minute, and it appears.

## Publish on GitHub Pages (one time)

1. On GitHub, create a **public** repository (for example `cardistry`).
2. Upload `index.html`, `app.js`, `README.md` and the `videos` folder (Add file, then Upload files).
3. Go to Settings, then Pages. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. After a minute your site is at `https://YOUR-USERNAME.github.io/cardistry/`.

## Add a video

Put the file in the `videos` folder (Add file, then Upload files, then commit). Refresh the site after about a minute.

- **Name the file after the trick:** `charlier-cut.mp4` shows as "Charlier cut".
- **Add a date at the start** to sort newest first and show a date: `2026-11-28_charlier-cut.mp4`. Videos from the last 14 days get a "New" badge.
- **Make categories with folders:** `videos/one-handed-cuts/charlier-cut.mp4` puts it under "One handed cuts". Files directly in `videos` are "Uncategorized".

## File size

GitHub's website accepts files up to 25 MB, and git pushes accept up to 100 MB per file. Use MP4 (H.264) so every browser can play it. This command shrinks a phone video to 720p:

```
ffmpeg -i input.mov -vf scale=-2:720 -c:v libx264 -crf 28 -preset veryfast -c:a aac -b:a 96k -movflags +faststart output.mp4
```

A Pages site is limited to about 1 GB in total.

## Notes

- Anyone with the link can watch the videos, since the repository and site are public.
- The page reads the file list from GitHub's public API, which allows 60 requests per hour per visitor. That is plenty for a personal site.
- If you use a custom domain or want to test locally, fill in `owner` and `repo` at the top of `app.js`.
