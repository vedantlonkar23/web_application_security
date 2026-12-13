# Web Security Notes (React + Vite)

Run locally:
  npm install
  npm run dev

Build:
  npm run build   (output goes to dist/)

Deploy on Vercel: upload this folder to GitHub, import it at vercel.com/new, click Deploy.
Vercel detects Vite automatically (build: npm run build, output: dist).

On page load, the full-screen intro GIF at `public/intro.gif` plays for one cycle before the notes open.
Choose “Continue to notes” to skip it. Select a topic card to show only that topic; choose
“Show all topics” to return to the full notes.
