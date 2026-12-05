# Mahnoor's Desktop 🐱

A macOS-style portfolio: a menu bar, draggable windows, Finder folders, and a dock.
It's plain HTML/CSS/JS with no build step.

## Edit content
Everything (about text, projects, links, notes) is in **`js/config.js`**.

Before deploying, replace:
- `preply`: your Preply tutor profile URL

## Files you add
- `assets/Mahnoor_Rauf_Resume.pdf`: your resume (already included)
- `assets/cat.jpg`: your cat (square-ish crops look best)

## Deploy (replacing the old portfolio)
1. In your existing portfolio repo, delete the old files and copy these in (keep `.git`).
2. `git add -A && git commit -m "New desktop-style portfolio" && git push`
3. Vercel redeploys automatically. In Project Settings → Build, set Framework = "Other"
   and leave the build command empty (it's a static site).
