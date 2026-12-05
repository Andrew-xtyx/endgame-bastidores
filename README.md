# Avengers: Endgame — Behind the Scenes

Local English school presentation. Includes the approved Hero, production, filming gallery, cast, visual effects, a brief production process, legacy and linked sources.

## Run

```bash
cd "/workspaces/novahost-ai/site de apresentação"
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` for a checked production build, and `npm run preview` to serve it.

## Structure

React + TypeScript + Vite, Tailwind CSS 3, and shadcn/ui-compatible configuration are ready. Reusable components live in `components/ui`; this keeps the requested imports and shadcn CLI aliases consistent. Styles live in `styles/globals.css`. `components.json` configures future shadcn additions. No additional setup is required.

The supplied button, sheet, input, label and navigation-menu components are included. The missing hero utility components were implemented for this project. The header uses an accessible Radix mobile sheet. The chapter strip links to the full sections. Gallery cards open an accessible modal; a short three-step section explains planning, filming and finishing. The watch button scrolls to a responsive YouTube embed in the filming section: a 30-second excerpt of Chris Pratt’s on-set video (https://www.youtube.com/watch?v=pJy14xQj_FQ). Playback is user-initiated and requires internet access; a direct YouTube link is provided if embedding is unavailable.

Images are official film artwork and stills from https://movies.disney.com/avengers-endgame, stored locally in public/images. Small circular previews are film stills, not individual actor portraits. Film and imagery belong to Marvel Studios. This is an unofficial educational presentation.
