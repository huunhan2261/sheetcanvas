# Sheet Canvas: public landing repo

Public repo: website + installers only. The source is in `89_AI Skills/20_SheetCanvas`. **Never copy source code here**, with one exception the user agreed to (2026-12-26): the markup tools, minified, in `docs/markup`.

- `docs/` = GitHub Pages root (Settings › Pages › Deploy from a branch › `main` `/docs`). Plain HTML, no build step.
- `docs/videos/` = web copies (1440 px, no sound) of the real app recordings in `20_SheetCanvas/_video/SheetCanvas_Demo/assets/clips`. `naming`, `project`, `import`, `compare`, `clouds` and `data` have numbered steps: made by `20_SheetCanvas/_video/SheetCanvas_Help/build.cjs`.
- `demo.mp4` (top of the website) = `_video/SheetCanvas_Demo/renders/SheetCanvas_Demo_v5_voice_small.mp4`, the only clip with sound: never `muted` or autoplay it. The other clips have no sound track. GitHub refuses files over 100 MB.
- `docs/markup/` = the app's own markup tools ("Go on, draw on it", an iframe). Generated: never edit it by hand. After a change to markup in the app run `node build.cjs`, then `node test.cjs <docs folder> <screenshot prefix>`, in `20_SheetCanvas/app/tools/web-markup`. Touch screens and windows under 1040 px keep the small board in `site.js`.
- "From a red cloud to a Revit revision" is a small working copy written in `site.js` (no app code): draw, Send, tick, Apply. Its states follow the app (Draft, Waiting, In Revit, Changed). Same test.
- Colours = the app's dark theme (`:root` in `20_SheetCanvas/app/web/app.css`), as the user asked, not the light ArchiLoom page. Coral only for the main action.
- Installers are never committed: attach `20_SheetCanvas/installer/output/SheetCanvas.exe` to a GitHub Release tagged `vX.Y.Z`. Keep that file name.
- Revit versions, features and `EULA.txt` must match the installer (`installer/License.rtf`).
- Website: `index.html` + `site.css` + `site.js`; `scene.js` = the 3D hero (own WebGL2, no library; pictures in `assets/scene`). Preview: `node preview.cjs`, http://localhost:8321 (opened as a file, the browser refuses the 3D pictures and a still picture shows).
- With reduced motion the scroll scenes stand still; without WebGL2 a still picture shows. Keep both.
- Help: the text is `help/content.md` (`# n.` = page, `## ` = article). After an edit run `node help/build.cjs`: it writes `docs/help/*.html` and `search-index.js`. Don't edit those by hand. `help.css` and `search.js` are written by hand.
- The top bar and footer are the same on the website and in the Help (user's wish: one website). Change both: `docs/index.html` and `page()` in `help/build.cjs`.
- Guides (user, 2026-12-26: one job from start to finish, 8 of them, no more than needed): `help/guides/<order>-<address>.md`, built by the same command to `docs/help/guide-<address>.html`. `![alt](x.webp)` = picture in `docs/help/img`, `!video[label](name)` = clip in `docs/videos`, `*Title*` = link to an article, a guide or a part of the same guide. Pictures: `20_SheetCanvas/_video/SheetCanvas_Guides` (hidden stage, the Revit sample set only, no mouse needed). A guide links to the Help for details, it does not repeat it.
- Guide thumbnails (user, 2026-12-26: a small picture per guide, less plain, with motion): one SVG scene per guide in `help/thumbs.cjs`, motion in `help.css`, `docs/help/guides.js` plays it once in view and again on hover. The list page is one big canvas, not a grid of cards (user: cards and frames are monotone): each guide has its own place and shape (`.s1` to `.s8` in `help.css`), and `guides.js` draws a line from number to number while you scroll. A new guide needs a scene (the build stops without it) and an `.sN` rule. Keep it still with reduced motion.
- Button names and shortcuts in the Help must match the app (`KEY_DEF` in `app/web/app.js`).
