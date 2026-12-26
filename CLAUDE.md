# Sheet Canvas: public landing repo

Public repo: website + installers only. The source is in `89_AI Skills/20_SheetCanvas`. **Never copy source code here.**

- `docs/` = GitHub Pages root (Settings › Pages › Deploy from a branch › `main` `/docs`). Plain HTML, no build step.
- `docs/videos/` = web copies (1440 px, no sound) of the real app recordings in `20_SheetCanvas/_video/SheetCanvas_Demo/assets/clips`.
- Colours = the app's dark theme (`:root` in `20_SheetCanvas/app/web/app.css`), as the user asked, not the light ArchiLoom page. Coral only for the main action.
- Installers are never committed: attach `20_SheetCanvas/installer/output/SheetCanvas.exe` to a GitHub Release tagged `vX.Y.Z`. Keep that file name.
- Revit versions, features and `EULA.txt` must match the installer (`installer/License.rtf`).
- Help: the text is `help/content.md` (`# n.` = page, `## ` = article). After an edit run `node help/build.cjs`: it writes `docs/help/*.html` and `search-index.js`. Don't edit those by hand. `help.css` and `search.js` are written by hand.
- Button names and shortcuts in the Help must match the app (`KEY_DEF` in `app/web/app.js`).
