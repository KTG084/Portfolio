# macOS-style portfolio

A portfolio that behaves like a Mac desktop, and like a phone home screen on small screens.
Built with Next.js, Tailwind CSS, GSAP and Zustand.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Make it yours

1. Edit `data/portfolio.ts`. All text, links, projects, skills and contact details are there.
2. Replace the images in `public/images` and the PDFs in `public/files`.
3. Replace `public/images/og.jpg` (1200 x 630), the picture shown when the link is shared.

A project without `links` or `image` simply doesn't show those files, so nothing looks broken.

## Shortcuts

| Key | What it does |
| --- | --- |
| Ctrl/Cmd + K | Search everything |
| Esc | Close the front window |
| `help` in the terminal | List the commands |

## Where things are

| Folder | What's in it |
| --- | --- |
| `data/` | The content |
| `Windows/` | One file per app window |
| `HOC/WindowWrapper.tsx` | Opening, dragging, minimizing and full screen |
| `components/` | Dock, menu bar, Spotlight, wallpapers |
| `store/` | Window and system state |
| `lib/actions.ts` | Opens any file, folder or app |
