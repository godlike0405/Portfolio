# Portfolio

Senior AI & Software Engineer in Singapore. I build production AI systems: LLM pipelines, RAG, full-stack apps, and cloud infrastructure. I also author and validate frontier-model evaluation tasks for Snorkel AI, AfterQuery, and Handshake. I care about AI that's measurable, reliable, and actually ships.

This repo is my portfolio website, a static site built with plain HTML, CSS and JavaScript. There is no build step.

## Run locally

Open `index.html` in a browser. Or serve the folder with any static server, for example `python -m http.server 8000`, and open http://localhost:8000.

## Before you publish

1. **Resume.** Copy `Michael_Lee_Resume.pdf` into this folder, next to `index.html`. Every "Download CV" button links to it.
2. **Avatar.** Replace `assets/avatar.jpg` to change the profile photo. The circular crop works best with the face centered.
3. **Contact.** Set `PROFILE.email` in `js/data.js` to update the visible address and the form recipient. Send Message opens a draft in the visitor's email app for them to review and send. Quick Facts and Connect With Me share the link in `PROFILE.linkedin`.

## Editing content

Edit the interactive profile in `js/data.js`. When changing the name, role, contact details or CV path, also update the short `<noscript>` profile in `index.html`. It gives visitors a way to reach you when scripts are disabled.

| Constant | What it controls |
| --- | --- |
| `PROFILE` | Name, links, About summary |
| `STATS` | The four stat tiles in the hero |
| `BIOS` | Lines cycled by **Generate new bio** |
| `SKILLS` | Technology categories and icons (`mono: true` turns a dark logo white) |
| `EXTRA_SKILLS` | Chips under the technology grid |
| `ARSENAL` | Skill bars in About |
| `TIMELINE` | Experience and education timeline |
| `PROJECTS` | Project cards (open-source projects, credited to their authors) |

## Files

```
index.html          page structure
css/style.css       all styles
js/data.js          content
js/sky.js           animated stars, orbital trails and play/pause control
js/background.js    glowing cursor with orbit and particle trail
js/sphere.js        three.js wireframe sphere behind the avatar
js/avatar.js        previous spiral-galaxy avatar (unused)
js/main.js          navbar, bio typer, rendering, scroll effects
assets/avatar.jpg   profile photo
assets/loading-cats.svg   animated developer and lucky cats on the loading screen
assets/kitten-typing.gif  previous avatar (unused)
assets/avatar.svg   "ML" badge (favicon)
```

## Deploy

Upload the folder as-is to Vercel, Netlify, GitHub Pages or Cloudflare Pages. You don't need a framework preset or a build command.

## Projects section

The four project cards are open-source projects by other authors: RAGFlow, promptfoo, OpenHands and Vercel Chatbot. Each card credits its maintainers and links to the original repository. The "Where It Meets My Work" text ties each one to real resume experience. Don't relabel these as your own work.

To turn one into your own project:

1. Fork it into github.com/godlike0405.
2. Ship a real feature on the fork, such as a pgvector RAG pipeline or an eval dashboard.
3. Deploy it.
4. Update that project's entry in `js/data.js`:
   - Point `githubUrl` and `demoUrl` at your fork and deployment.
   - Set `by` to something like "Michael Lee · built on vercel/chatbot".
   - Add a `contribution` string. The card shows it in a "My Contribution" block.
