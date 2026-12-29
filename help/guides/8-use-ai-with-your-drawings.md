# How to use AI with your drawings

Connect an AI app such as Claude to Sheet Canvas. Then ask questions about the drawings you have open, in your own words.

**Before you start:** your AI app may send sheet content to its provider. Check your company's rules before you use it on confidential drawings.

## Connect your AI app

1. In Sheet Canvas, go to **File > Preferences > AI clients**.
2. Click **Connect** beside your app.
3. Restart the AI app.

Claude Desktop, Claude Code, Codex and Antigravity are tested. For others, see *Connect an AI client*.

## Ask your first question

1. Open your project or PDFs in Sheet Canvas, and keep it open.
2. In the AI app, type: *List the sheets open in Sheet Canvas.*

If you get your list of sheets, it works.

!video[An AI app checks a drawing and adds notes on the canvas](ai)

## Questions to try

**Find something**

- *Which sheets mention fire-rated glass?*
- *Which sheets have no scale in the title block?*

**Check the drawings**

- *Look for spelling mistakes on A401 and add a note at each one.*
- *Do the sheet names on the drawings match the sheet list?*

**See what changed** (in a project)

- *What changed on A102 between the last two issues?*
- *Which sheets are new since Tender?*

**Sort the changes of a compare**

Open a compare on the canvas and click **AI** on the compare bar. Paste the copied request into your AI app. Each change gets a type and a colour, such as Layout, Annotation or Text. See *Sort the changes with AI*.

!video[How to sort the changes of a compare with an AI app](sort)

**Organize**

- *Group the sheets by discipline.*
- *Mark the sheets with open comments as Needs fix.*

## Get better answers

- **Name the sheets.** *Check A101 to A105* works better than *check everything*.
- **Say what to look for.** *Find rooms without a number* works better than *find mistakes*.
- **Point at it.** Select a sheet or markup first, then ask about *the selected sheet*.
- **Ask for notes on the canvas.** You can then go through them one by one in the **Markups** panel.

## What AI can and cannot do

| AI can | AI cannot |
|---|---|
| Read the sheets, text, comments and sheet data | Save your project |
| Add markups and Draft revision clouds | Send anything to Revit |
| Change values, groups and review marks on the canvas | Change your Revit model |

You stay in control: check what the AI did, delete what you do not want, and press **Ctrl+S** only when you are happy with it.

**Important:** AI makes mistakes. It can miss a problem, or report one that is not there. Use it as a second pair of eyes, not as the final check.
