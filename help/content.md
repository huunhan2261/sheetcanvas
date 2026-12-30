# Sheet Canvas Help

Find a topic with the search bar, the menu, or the lists below.

---

# 1. Get started

## Install and update

1. Download **SheetCanvas.exe** from the latest release.
2. Close Revit.
3. Run the installer. No admin rights are needed.
4. Open Sheet Canvas from the Start menu, or in Revit from **ArchiLoom > PDF > Open Sheet Canvas**.

To update, install the new version the same way.

**You need:** 64-bit Windows with the Microsoft Edge WebView2 Runtime (included in Windows 11). Revit 2023 to 2026 is optional.

## Get help in the app

Press **F1**. The Help page of the tool under the mouse opens in your browser. It works on buttons, panels and dialogs, and on the Sheet Canvas buttons in Revit.

Point at any button to see its name and shortcut.

**File > About Sheet Canvas** shows your version, with links to new versions and to report a problem.

## The Home tab

Home shows what you opened last, with a preview of the first sheet.

- **Linked project:** if you came from Revit, the first card is for the model open there. Click **Open project** or **New project**.
- **Pinned:** projects you want to keep at the top. Point at a card and click its pin.
- **Recent projects** and **Recent PDFs:** click a card to open it.

**✕** on a card removes it from the list. The files stay on the disk. **NOT FOUND** means the file was moved, renamed or deleted.

To come back from a project, go to **File > Home**.

## Project or Quick view

| | Quick view | Project |
|---|---|---|
| Use it to | Read and mark up PDFs | Follow a drawing set through its issues |
| Files | Your PDFs, where they are | Copies inside the project file |
| **Ctrl+S** saves to | The PDF itself | The project file (.ashc) |
| Compare issues | No | Yes |
| Send to Revit | No | Yes |

**To turn a Quick view into a project:**

1. Go to **File > Save as project**.
2. Name the package, then enter a title and date for its first issue set.
3. Click **Save project**, pick where the project goes and give it a name.

The PDFs are copied into the project. Your markups and layout come along.

## Prepare the PDFs in Revit

Do this once, before your first project. Sheet Canvas recognises a page by the **drawing number** printed on it, so it must know how Revit builds that number.

**First, save the naming rule in an export setup:**

1. Open the model and save it.
2. Go to **File > Export > PDF**. The **PDF Export** window opens.
3. Clear **Combine selected views and sheets into a single PDF file**. Revit offers the naming rule only for separate files.
4. Click the edit button beside **File Name**. The **Setup Naming Rules** window opens.
5. Remove the fields that are already in the list on the right.
6. Set **Parameter Type** to **Sheets** or **Project Information**. It starts on **Views**.
7. Add the parameters that make your drawing number, in order. Set the separator between them.
8. Clear the separator of the last parameter. Revit fills it in by itself, and the file name would end with a -.
9. Check **Preview of value**, then click **OK**.
10. Click **…** beside the export setup, select **Save As** and give the setup a name.

| Drawing number on the title block | Naming rule in Revit |
|---|---|
| A-101 | Sheet Number |
| PRJ-ARC-A-101 | Project code + Discipline + Sheet Number, with - as the separator |

**Then export the set:**

11. Select every sheet of the drawing set, not only the changed ones.
12. Export with the setup you just saved.

**Rules for the name:**

- Use only parameters of the sheet or of **Project Information**. Sheet Canvas cannot read a rule with other parameters.
- Leave the revision out. With it, the drawing number changes at every issue.
- The name must be the same as the number printed on the sheet.

**Note:** The video uses Project Number and Sheet Number as an example. Use the parameters of your own title block. One PDF with all the sheets also works. Sheet Canvas still uses the setup's naming rule to match its pages. Button names can differ a little between Revit versions.

## Create a project

**Before you start:** prepare the export setup and export the PDFs. See *Prepare the PDFs in Revit*.

**From Revit (recommended):**

1. In Revit, open the model and click **ArchiLoom > PDF > Open Sheet Canvas**. The sheets, revisions and export setups of the model go to the app.
2. On the Home tab, click **New project** on the card of your model.
3. Pick where it goes and check the name. The project is one file with that name (.ashc).
4. Click **Import PDFs** and select the PDFs. You can also drop them on the empty canvas. No PDFs yet? Click **Import later**. You can already make packages: click **Packages** at the bottom.
5. Follow *Import the first issue*.
6. Press **Ctrl+S**.

**Without Revit:** start at **File > New project**. You can compare, mark up and review. Link the model later to get sheet data and send clouds.

If there is already a project with that name, Sheet Canvas opens it instead of making a second one.

**Note:** Projects are not saved automatically. A ● on the tab means there are unsaved changes.

## Import the first issue

The **Import PDFs** window has four parts. Go through them from top to bottom.

**1. Show where the drawing number is**

The window **Sheet number area** opens by itself. Until you pick an area, **Import** is disabled.

1. Zoom in on the title block with the mouse wheel. Hold the right button to move the page.
2. Drag a box around the drawing number. Take the whole number and nothing else.
3. Check the list on the right. It shows the number read on every page.
4. If the set has several paper sizes, check one page of each size.
5. Click **Use these numbers**.

You do this once. Later imports into the project use the same area.

**2. Name the package and the issue set**

Under **Package**, enter a name, such as *Level 10*. A package is a part of the project that you issue on its own. Then enter a **Title** for its first issue set, such as *For Review*, and a **Date**. Issue sets are kept in date order.

**3. Pick the drawing number**

In **Drawing number**, choose how Revit builds the number on the page:

- **Sheet Number:** the page shows only the sheet number, such as A-101.
- **An export setup:** the page shows a longer number. Pick the setup you exported the PDFs with.

The list shows how many pages match each setup. All pages must match. If your setup is missing, save it in Revit, click **Send to Canvas**, then import again.

**4. Check the pages**

| Result | Meaning |
|---|---|
| New | The first time this drawing goes out |
| Reissued | It went out before |
| Renamed | It had another number or name when it was last issued |
| Not identified | No sheet has this number. Choose the sheet in the list in the first column |
| Twice · skipped | Two pages have the same number. Only one is used |

Untick a page to leave it out. Then click **Import** and press **Ctrl+S**.

**Tip:** Use the real issue date. Sheet Canvas records the current revision of each sheet only when the issue date is within 14 days of today.

## Open PDFs in Quick view

Do one of the following:

- Go to **File > Quick view PDFs**.
- In Windows Explorer, right-click a PDF and select **Open in Sheet Canvas**.

Each PDF opens in its own tab. To see several together, see *Several PDFs in one view*.

## Save and undo

- **Save:** **Ctrl+S**. Nothing is saved automatically. A ● on the tab means there are unsaved changes.
- **Undo and redo:** **Ctrl+Z** and **Ctrl+Y**, or the buttons on the toolbar.
- **Go back to the last save:** **File > Revert to saved**. Every change since then is lost.

When you close a tab with changes, Sheet Canvas asks first.

## Share or move a project

A project is one file (.ashc). The PDFs of every issue are inside it, with your markups and layout.

- **Move, copy or back it up:** take that one file.
- **Share it:** send the file, or put it on a network drive. Others can open it without Revit.
- **Get the PDFs out:** see *Export all PDFs of a project*.

**Important:** Work in a shared project one at a time. If someone else has it open, Sheet Canvas tells you who. You can look at the project, but you can only save once they close it. If they saved changes, open the project again to get them.

While a project is open, a small hidden file whose name starts with **~$** is next to it. It goes away when you close the project.

## Arrange the window

**Panels**

- **Move a panel:** drag its title to the left or right sidebar.
- **Open or close a panel:** click the gear at the top right, then use the switches under **Panels**.
- **Fold a panel:** double-click its title, or click the arrow in it.
- **More options:** click **⋯** in the title. You can float the panel in its own window, move it up or down, or send it to the other sidebar.
- **Show one panel at a time:** panel **⋯** > **One panel at a time (tabs)**.
- **Hide both sidebars:** press **Tab**.

**Toolbars**

- **Move a toolbar:** drag it to the top or bottom of the canvas.
- **Share the width:** when both toolbars are in one row, drag the line between them. Double-click the line to go back to automatic.
- **Choose the buttons:** go to **File > Preferences > Toolbars**.

**Window**

- **Full screen:** press **F11**.
- **Light or dark:** gear > **Appearance**.
- **Start over:** gear > **Reset layout**.

**Lock layout** keeps panels and toolbars in place. It is on from the start: to move one, click the gear and turn **Lock layout** off first.

---

# 2. Canvas and views

## Move around

| To | Do this |
|---|---|
| Zoom | Scroll the mouse wheel |
| Pan | Drag, or hold **Space** and drag |
| Zoom to a sheet | Double-click it |
| See all sheets | Press **F** |
| Go to 100% print size | Press **0** |
| Next or previous sheet | Press **→** or **←** |

The arrow keys keep your zoom and position, so you see the same part of each sheet.

## Select sheets

- **One sheet:** click it.
- **Add or remove a sheet:** **Ctrl**+click.
- **Several sheets:** **Shift**+drag a box.
- **All sheets:** **Ctrl+A**.

## Use the Sheets panel

The **Sheets** panel lists the sheets on the canvas, in their groups.

- **Find a sheet:** type a number or name in the box at the top.
- **Go to a sheet:** click it.
- **Select several sheets:** drag over the rows, or use **Ctrl** or **Shift**.
- **Fold a group:** click its heading.
- **Rename a group:** unlock the canvas (**L**), then double-click its name.
- **Change its colour:** click the colour square.
- **Move a sheet to another group:** right-click it and select **Move to group**.
- **More options:** right-click a group to select its sheets, zoom to it, tidy it, mark it reviewed or set it aside.

A link icon shows that the sheet is linked to a Revit sheet. If a sheet is not linked, see *Link a PDF to its Revit sheet*.

To change what is shown as the number, open the **⋯** menu of the panel, then **Drawing number**.

## See and edit the details of a sheet

Select a sheet. The **Properties** panel shows:

- its number, name, revision and Revit model
- its review status
- the Revit parameters you picked, by source: sheet, title block, project
- the revisions on the sheet
- your own canvas properties

Change a value in its box. A blue icon means the value belongs to Revit. A purple icon means it stays in the canvas.

With several sheets selected, a value that is not the same on all of them shows **(varies)**. Type a value to set it on all of them.

## Arrange sheets

The canvas is locked at first, so sheets do not move by accident.

1. Press **L** to unlock the canvas.
2. Drag a sheet. It snaps to the sheets around it. Hold **Alt** to move it freely.
3. Press **L** to lock again.

Tools that help:

- **Auto arrange:** puts the sheets back in number order.
- **Close gaps:** removes empty places and keeps your order.
- **Align:** select two or more sheets, right-click and select **Align**. You can line up edges or centres, or stack the sheets in one row or column. With three or more sheets you can also make the gaps equal.
- **Snap (S):** turns snapping on or off.

**Tip:** With the canvas locked, **Ctrl**+drag still moves a sheet.

## Change the layout and what is shown

Click the gear beside the view tabs to open **View settings**, then **Layout**.

| Setting | What it does |
|---|---|
| Spacing | Compact, Normal or Loose, or your own gaps between sheets, rows and groups |
| Arrange | A grid, one row or one column |
| Columns | A number, or automatic |
| Fill | Rows first or columns first |
| Show | Group frames and titles, sheet labels, shadows, markups, PDF comments, status dots and revision clouds |
| Label | Number only, number and name, or number and a property |

**Revision marks** and **Review marks** have their own pages in View settings. Revisions can show as a strip, as dots or not at all.

To start every new canvas this way, click **Use this layout as the default**.

## Set sheets aside

Set aside the sheets you don't need now. They turn grey and move above the canvas. Nothing is deleted.

1. Select the sheets.
2. Press **Delete**.

To set a whole group aside, right-click its name in the **Sheets** panel.

To bring sheets back, right-click and select **Restore to canvas**.

## Canvas, Table and Board views

A project can have many views of the same sheets.

- **Canvas:** the drawings.
- **Table:** one row per sheet. Good for editing many values.
- **Board:** cards in columns. Drag a card to another column to change its value.

To add a view, click **+** beside the view tabs and pick a type. Right-click a tab to rename, duplicate, move or delete the view, or to open its settings.

Each view keeps its own filter, sorting, grouping and colours. Each Canvas view also keeps its own sheet positions.

## Work in a table

- **Sort:** click a column title. Click again to reverse.
- **Column menu:** click the small arrow in the title to sort, group, filter or hide the column.
- **Add or reorder columns:** go to **View settings > Properties**.
- **Show some rows only:** use the list beside the filter box, for example **Changed only**, **Refused by Revit** or **Without PDF**.

**To type values:** click a cell and type. **Enter** or **↓** goes to the next row, **↑** to the previous one. **Esc** cancels.

**To change many sheets at once:**

1. Select the rows: **Ctrl**+click, **Shift**+click or **Ctrl+A**.
2. Pick the parameter beside **Set** and type the value.
3. Click **Apply to selected**.

**To work with Excel:** click **Copy** to copy the selected rows, or all rows if none is selected. To bring values back, copy the cells in Excel, click the first cell in the table and press **Ctrl+V**.

**To undo your changes:** click **Revert selected** or **Revert all**. The values go back to those in Revit.

Grey cells are read only. Revit values you change here wait until you send them: see *Edit sheet data*.

## Work with a board

- **Change a value:** drag a card to another column.
- **Select every card in a column:** tick the box in its title. You can tick several columns.
- **Move a column:** drag its title.
- **Hide a column:** click its **⋯** and select **Hide column**. Hidden columns are listed on the right: click one to show it again.
- **Add, rename or delete a column:** group the board by a property of your own. Click **+ New value** after the last column, or the **⋯** in a column title.
- **Change the cards:** go to **View settings > Cards** for the size and the preview, and **Properties** for the text on them.

Grouped by a Revit browser, dragging a card changes the parameters behind the folders. Grouped by revision, a board is view only: see *Change the revisions on sheets*.

## Group, filter, sort and colour

Use the **Filter**, **Sort**, **Group** and **Colour** buttons beside the view tabs.

1. Click a button, for example **Group**.
2. Pick what to use, for example **Sheet number prefix**.
3. Click **Save view** to keep the change, or **Cancel** to go back.

**Filter:** a rule can be **contains**, **does not contain**, **equals**, **does not equal**, **is empty** or **is not empty**. A sheet must match every rule. Every filter box has the first four too: click the small arrow in the box, or type `!text`, `=text` or `!=text`. To look for several things at once, put `;` between them: `A-101; A-205; stair`.

**Group:** you can group by:

- the browser of the Revit model, or any other sheet browser in it by name
- the start of the sheet number
- the latest revision, the current revision or the number of revisions
- any parameter of the sheet or title block. If it is not in the list, select **Pick more parameters**
- a property of your own
- **Custom:** groups you make by hand

**To make your own group:** select the sheets, right-click and select **Move to group > New group**.

On a canvas, sheets stay in number order inside each group.

**Note:** If you group by a Revit parameter, moving a sheet to another group changes that value. It reaches Revit only after you click **Send** in Sheet Canvas and **Get Sheet Data** in Revit.

## Mark sheets as reviewed

1. Select one or more sheets.
2. Press **1** for OK or **2** for Needs fix. Press **3** to clear.

To add your own statuses, go to **View settings > Review marks > Edit statuses**. You can have up to eight. Keys **4** to **9** set the extra ones.

To see what is left, filter or group the view by review status.

Review marks are never sent to Revit.

## Check sheets one by one

**Quarter review (Q):** shows each sheet in four parts. Press **→** for the next part.

**Region compare (G):** shows the same area of many sheets side by side.

1. Press **G** and drag a box on one sheet.
2. Press **→** and **←** to go through the pages.
3. Use the bar to set the columns, rows and gap, or to draw a **New box**.

Press **Esc** to stop.

## Thin lines

Press **H**, or click **Thin lines** on the toolbar, to draw every line of the PDFs 1 pixel wide at any zoom. Press **H** again to bring the line weights back.

Only the picture on the canvas changes. Files you save or export keep their line weights. Markups, PDF comments and Compare are not affected.

**Note:** Scans, and lines drawn as filled shapes, stay as they are.

## Find and copy text

**To find text:**

1. Press **Ctrl+F**.
2. Type a word. The search covers every sheet and its PDF comments.
3. Press **Enter** for the next result or **Shift+Enter** for the previous one.

**To copy text:** hold **Alt** and drag a box on a sheet. The text is copied when you let go. To copy several times, press **X** first, then drag without **Alt**. Press **X** again to stop.

**Note:** Scanned drawings have no text to find or copy.

## Jump between sheets

1. Click **Sheet number links** on the toolbar.
2. Click a sheet number on a drawing, for example in a section mark. The canvas goes to that sheet.
3. Press **Alt+←** to go back.

---

# 3. Markup tools

## Draw a markup

1. Press **M** to start marking up.
2. Pick a tool.
3. Draw on the sheet.
4. Press **M** again to stop.

| Tool | Key | How to draw |
|---|---|---|
| Select and move | **V** | Click, or drag a box |
| Revision cloud | **C** | Drag, or click the corners |
| Region | **G** | Drag, or click the corners |
| Rectangle | **R** | Drag |
| Ellipse | **O** | Drag |
| Arrow | **A** | Drag |
| Line | **L** | Drag, or click the corners |
| Pen | **P** | Draw freehand |
| Text | **T** | Click, then type |
| Text with leader | **N** | Drag from the point to the text |

**While you draw:**

- **Straight lines and squares:** hold **Shift** after you start. Lines turn in steps of 15°, rectangles become squares and ellipses become circles.
- **Finish clicked corners:** double-click, press **Enter** or click the first corner.
- **Remove the last corner:** press **Backspace**.
- **Turn off lining up:** hold **Alt**.

**Tip:** Click the middle mouse button on the canvas. The tools open in a ring at the cursor. Move towards one and click: you do not have to hit its button.

**Note:** In a project, markups belong to one issue. A new issue starts clean.

## Edit markups

Pick **Select and move (V)** first.

- **Move:** drag the markup, or use the arrow keys. **Shift**+arrow moves 10 steps.
- **Resize:** drag a corner.
- **Edit text:** double-click it.
- **Duplicate:** **Ctrl+D**.
- **Copy to another sheet:** **Ctrl+C**, point at the other sheet, **Ctrl+V**.
- **Change the order:** right-click and select **Bring to front** or **Send to back**.
- **Delete:** **Delete**.

## Straighten a hand-drawn shape

1. Press **P** and draw the shape. End near the start: the shape closes by itself and takes a fill.
2. Press **V** and click the shape.
3. In the Markup panel, drag **Straighten** until the sides are straight.

Under **Angles**, choose what happens to the corners:

- **As drawn:** the angles stay.
- **Square corners, keeping the tilt:** for a shape that follows a turned building.
- **Square corners, level and upright:** for everything else.

Set **Straighten** back to 0 to get your own line back.

It also works on lines, regions and clouds. A piece you add or cut later is straightened too.

**Note:** Use the lowest value that gives straight sides. A higher one can move a corner or tilt a short side.

## Add to or cut from a shape

Works with regions, clouds, rectangles, ellipses and closed pen strokes.

- **Add:** hold **Shift** and draw across the shape.
- **Cut:** hold **Ctrl** and draw across the shape.

To combine shapes you already have, select them on one sheet, right-click and select **Union**, **Subtract** or **Intersect**.

## Text and leaders

1. Press **T** and click on the sheet, or press **N** and drag from the point to where the text goes.
2. Type. **Enter** starts a new line.
3. Press **Esc** when done.

Drag a corner to change the width. The words wrap to fit.

In the Markup panel you can set:

- the font, size, colour and alignment
- bold, italic and underline (**Ctrl+B**, **Ctrl+I**, **Ctrl+U**)
- a border under **Text frame**: a box, rounded box, cloud, ellipse, underline or speech bubble
- the leader: straight, curved, brush, swoosh or block arrow, and its arrowhead

**Opacity** changes only the background of a text, so the words stay easy to read.

## Add a picture

Copy a picture and press **Ctrl+V** over a sheet, or drag an image file onto the sheet.

Drag a corner to resize it. Hold **Shift** to change its proportions.

**To show where the picture belongs:**

1. Select the picture.
2. Click **Callout** in the Markup panel.
3. Drag a box on the spot. A line joins the two.
4. To change the look, set **Callout frame**, **Connector** (a line or a magnifier cone), **Callout line** and the line end.

To change the picture but keep its place, click **Replace** and pick a file. To use a copied picture, right-click instead.

## Change the style

1. Select a markup, or pick a tool.
2. Set the options in the Markup panel. It shows only those that fit the markup.

| Option | What it does |
|---|---|
| Stroke, Fill | Line and fill colours. Fills can be solid or hatched |
| Edge | Straight, revision cloud or freehand |
| Cloud arc size | Small or large bumps on a cloud |
| Corner radius | Rounds the corners |
| Sloppiness | From exact lines to hand drawn |
| Straighten, Angles | Straight sides and square corners for a shape drawn by hand |
| Close shape | Joins the two ends of a pen stroke |
| Arrow body | A line, a bold arrow or one that fades |

Each tool remembers its last style. Sizes are in points on paper, so they do not depend on the zoom.

## Save styles in My Tools

The **My Tools** panel opens with markup mode. It starts with a set of ready tools. Click one to draw with its style.

**To add your own:**

1. Select a markup with the style you want.
2. Click **Add to My Tools**.
3. Type a name and press **Enter**.

Right-click a tool to rename, move or delete it, or to update it from the selected markup. **Restore the starter tools** brings back the ready ones you deleted.

---

# 4. Markups list and PDF comments

## Use the Markups panel

The panel lists every markup and PDF comment on the canvas. If it is closed, open it from the gear > **Panels > Markups**.

- **Go to a markup:** click its row.
- **Edit a markup:** double-click its row.
- **Find one:** type in the filter box.
- **Show one kind only:** click **All**, **Canvas** or **PDF comments**.
- **Group the list:** click **Sheet**, **Group**, **Status**, **Type** or **Author**.
- **Change several:** select their rows with **Ctrl** or **Shift**, then right-click to set the status, move them to a group or delete them.

## Select markups on the canvas

1. Press **V**.
2. Click a markup or comment, or drag a box.
   - Left to right selects what is fully inside the box.
   - Right to left also selects what the box touches.
3. Hold **Shift** or **Ctrl** to add more.
4. Press **Esc** to stop.

## Read comments from other PDF apps

Comments made in apps such as Bluebeam Revu or Adobe Acrobat show on the sheet.

Click a comment to see the author, date and text.

You can give a comment a status, put it in a group or hide it. You cannot edit or delete it here.

## Set a status

1. Select one or more markups or comments.
2. Press a key:

| Status | Key |
|---|---|
| Accepted | **Q** |
| Rejected | **W** |
| Cancelled | **E** |
| Completed | **R** |
| None | **T** |

The status shows as a coloured dot on the canvas.

**Note:** These keys do not work in markup mode, where the letters pick tools. The status of a PDF comment is kept in Sheet Canvas. Other PDF apps do not see it.

## Group markups

1. Select markups or comments in the panel.
2. Click **Group** at the bottom of the panel.
3. Pick a group, or select **New group**.

## Hide and show markups

Click the eye on any heading in the Markups panel. For example, group by **Status** and hide **Completed**.

To hide all markups and comments, click **Hide** in the panel title.

To bring everything back, click **Show all** above the list.

**Note:** Hidden markups are left out of **Export PDF**. PDF comments are always kept.

---

# 5. Compare issues

## Compare two issues

You need a project with at least two issue sets.

1. Press **D**. The **Issues** window opens on **Compares**.
2. On the right, pick the **Older** and the **Newer** one: a whole Set Group or one issue set. Start with two of the same package.
3. Check the numbers below: how many drawings are in both, only in the newer, and not issued in the newer.
4. Pick the sheets: current, selected or all.
5. Under **Show the result as**, tick **Overlay**, **Revision clouds** or both.
6. Click **Compare**. Click **Stop** to end early and keep what is ready.
7. Click **Open on the canvas** to see the result on the drawings.

**Other way to pick the two:** right-click an issue set, select **Compare to**, then click the second issue set. A green line joins them. When the compare is done, the line turns red, or grey if nothing changed.

Did you compare these two before? Then you see the kept result. Click **Other settings…** to choose the sheets or ignore areas and compare again.

The canvas goes to the newer one, so the clouds sit on its drawings.

A sheet that was renumbered in Revit is still compared with its older PDF.

## Read the result

- **Red:** only in the older issue (removed).
- **Green:** only in the newer issue (added).
- **Grey lines:** in both issues.
- **Greyed-out sheet:** no change.

| Status | Meaning |
|---|---|
| Changed | The drawing is different |
| No change | The drawing is the same |
| New | Not in the older issue |
| Not issued | Not in the newer issue. This is normal when only a part of the package went out |
| Size changed | The paper size is different, so it cannot be compared |

On the compare bar:

- Switch between **Overlay**, **Older** and **Newer**.
- Use the arrows to go to the next changed sheet.
- Click **Removed** or **Added** to hide one colour. Drag **Unchanged** to make the grey lines lighter or darker.
- Click **Boxes** to show a box around each change.
- Click **Add clouds** to put clouds around the changes, on every changed sheet or only the selected ones.
- Click **Clouds** to hide these clouds and show them again. Nothing is deleted.
- Click **To Revision clouds** to move all of them to the Revision clouds panel. If there are none yet, they are made first. They stay selected, so you can set one revision and comment for all, then click **Send**.

Press **Esc** to close. The clouds are kept, as markups or as revision clouds. In a project the result is kept too: press **Ctrl+S**, and open it later from **Issues > Compares**.

## Sort the changes with AI

An AI client can look at every box and give it a type, so you see at once which changes matter. You need a connected AI client first: see *Connect an AI client*.

1. Open a compare on the canvas and click **AI** on the compare bar.
2. Click **Sort all boxes without a type**, or only those on the selected sheets. A request is copied.
3. Paste it into your AI client and send it.
4. The boxes take their colours while the AI works.

| Type | What belongs in it |
|---|---|
| Layout | Walls, doors, equipment, furniture |
| Annotation | Tags, section marks, dimensions |
| Text | Notes, room names |
| Title block | Revision, dates, drawing title |
| No visible change | Nothing you would see |
| Unsure | You have to look |

Under the compare bar, each type has its colour and number of boxes:

- **Click a name** to select every box of that type. Then click **Add clouds**, or **Ignore**.
- **Click the eye** to hide a type. Hidden boxes get no cloud.
- **Click one box** to read the note the AI left.

**To change a type:** select one or more boxes, right-click and select **Type**. The AI does not change a type you set.

The AI only proposes. It adds no clouds and saves nothing. Press **Ctrl+S** to keep the types with the result.

If **AI** is dim, no client is connected. Click it, then **Connect an AI client…**.

## See and clean up the kept compares

1. Press **D**, or click the issue name in the document bar and select **Compares**.
2. Each package is a line in time. A circle is an issue set, a curve is a compare you ran.
3. Click a curve to see its numbers and the sheets that changed the most, then **Open on the canvas**.

**Right-click a curve** for **Open on the canvas**, **Compare again**, **Other settings…** and **Delete**.

- **Curve above the line:** an issue and the one before it in the same package.
- **Curve below the line:** any other two.
- **Dashed label:** a PDF was replaced after the compare. Click **Compare again**.
- **In sequence only** hides the curves below the line.

**To zoom the timeline:** hold **Ctrl** and turn the wheel, or use the slider. **Fit all** shows every issue set, **Fit selected** goes to the two you compare. Drag the empty part to move along.

**To make the project file smaller:** click **Clean up results**, click the curves to delete, or use **Select out of date** or **Select not in sequence**, then click **Delete**. The PDFs, issue sets and clouds stay. **Ctrl+Z** brings the results back.

## Ignore dates and title blocks

A new date in the title block makes every sheet look changed. Tell Compare to skip that area.

1. Press **D** and pick the two issue sets, then click **Draw** under **Ignore areas**.
2. Choose **Every sheet this size** or **This sheet**.
3. Drag a box over the area.
4. Click **Done**, then compare.

## Compare two different sheets

1. Select exactly two sheets.
2. Right-click and select **Compare these 2 sheets**.

This also works in Quick view. Both sheets must be the same paper size.

## Too many or too few changes

Go to **File > Preferences > Compare**.

- **Too many small changes:** raise **Smallest change** or **Ink difference that counts**.
- **Missed changes:** raise **Detail**. The compare takes longer.
- **Too many separate clouds:** raise **Join changes within**.

---

# 6. Revision clouds

Draw clouds on the PDF, then have Revit create them as real revision clouds.

## Send a cloud to Revit

**In Sheet Canvas:**

1. Draw a cloud with the **Revision cloud** tool.
2. Right-click it and select **Add to Revision clouds**.
3. In the **Revision clouds** panel, pick a revision and type a comment.
4. Click **↑ Send**. It sends every new and changed cloud. To send only some, right-click them and select **Send selected to Revit**.

**In Revit:**

5. Click **Sheet Canvas > Get Revisions and Clouds**.
6. Match each revision to one in Revit, then click **Next**.
7. Check the list and tick the clouds you want.
8. Click **Apply**. One Undo reverses it.

**Note:** Revit does not accept new clouds on an issued revision. If the revision you need is missing, make it in Revit under **Sheet Issues/Revisions**, then click **Send to Canvas**.

## Check the clouds in Revit

**Get Revisions and Clouds** opens two windows.

**Revisions for the clouds:** on the left are the revisions used in the canvas, on the right those of the model. Pick one for each row, or **Skip** to leave its clouds out. Issued revisions are not in the list.

**The list of changes:** each row is one cloud or the revisions of one sheet.

| Action | What Apply does |
|---|---|
| New | Draws a new cloud |
| Update | Changes the revision or comment of a cloud |
| Redraw | Draws the cloud again, because its shape or place changed |
| Delete | Deletes a cloud you deleted in the canvas |
| Revisions on sheet | Adds or takes off revisions |

If a row cannot be ticked, its status says why:

- **Revision issued:** clear **Issued** on that revision in Revit, or pick another one.
- **Borrowed by** a name: ask that person to synchronise and give up the sheet.
- **View not on the sheet:** the view with the cloud was taken off the sheet.
- **No title block on the sheet:** Sheet Canvas needs the title block to place the cloud.
- **Sheet size differs from the PDF:** the cloud may land in the wrong place. Tick the row to draw it anyway.

## Edit or split a cloud

In markup mode (**M**) you can move, resize and reshape a revision cloud like any other markup. Hold **Shift** to add to its shape and **Ctrl** to cut from it.

Right-click a cloud for more:

- **Split into separate clouds:** makes one cloud from each closed outline.
- **Move to the sheet:** takes a cloud out of a view or legend and puts it on the sheet. You cannot move it back.

## Set the revision for many clouds

1. Right-click in the Revision clouds panel and select **Set revision / comment**.
2. Choose which clouds to change.
3. Pick the revision. For the comment, choose **Keep**, **Replace** or **Add to the end**.
4. Click **Apply**.

**Tip:** In the panel, group the clouds by **Sheet** or **Revision**, or click a status to see only those clouds.

## Copy clouds to other sheets

1. Select the clouds in the panel.
2. Right-click and select **Copy to sheets**.
3. Tick the sheets. **Shift**+click ticks a range.
4. Click **Copy**.

The copies are new Draft clouds in the same place on each sheet.

## Get cloud changes from Revit

Use this when someone edited or deleted the clouds in Revit.

1. In Revit, click **Sheet Canvas > Send to Canvas**.
2. In the Revision clouds panel, click **↓ Review**.
3. Tick the changes to accept. Rows you leave unticked keep the canvas version.
4. Click **Apply**.

**To keep your own version instead:** right-click the cloud and select **Send selected to Revit**. For a cloud deleted in Revit, select **Draw again in Revit**.

**Note:** If a revision is set to show **None** in Revit, its clouds are hidden on the canvas too. Select one in the panel to see it.

## Edit a cloud made in Revit

Clouds drawn in Revit show as dashed lines and are view only.

1. Right-click the cloud in the panel and select **Take over in canvas**.
2. Edit it.
3. Click **↑ Send**, then **Get Revisions and Clouds** in Revit. The same cloud is updated, not copied.

Clouds on an issued revision cannot be taken over.

## Delete a cloud

1. Select it in the panel and press **Delete**.
2. If the cloud is already in Revit, it changes to **To delete**. Click **↑ Send**, then **Get Revisions and Clouds** in Revit.

To cancel before that, right-click it and select **Keep (cancel delete)**.

## What the cloud colours mean

The colour shows where the cloud is drawn.

| Colour | Drawn |
|---|---|
| Red | On the sheet |
| Blue | In a view, such as a plan, section or detail |
| Purple | In a legend |
| Green | In a drafting view |

Dashed lines mean the cloud was drawn in Revit. Dotted lines mean a legend copy. A cloud over a schedule is on the sheet, because Revit does not allow clouds inside a schedule.

## What the cloud statuses mean

| Status | Meaning |
|---|---|
| Draft | Not sent yet |
| Waiting | Sent. Next: **Get Revisions and Clouds** in Revit |
| In Revit | The same here and in Revit |
| Changed | Edited here after it was sent. Send it again |
| Changed in Revit | Edited in Revit. Use **↓ Review** |
| Deleted in Revit | Deleted in Revit. Use **↓ Review** |
| From Revit | Drawn in Revit, view only |
| Taken over | Drawn in Revit, now edited here |
| To delete | Deleted here, not sent yet |
| Deleting | Sent. **Get Revisions and Clouds** deletes it in Revit |
| Legend copy | The same cloud, in a legend placed on several sheets |

---

# 7. Sheet data and Revit

Sheet Canvas never changes your model by itself. You check every change in Revit before it is written.

## The Revit buttons

Find them in Revit under **ArchiLoom > PDF > Sheet Canvas**.

| Button | What it does |
|---|---|
| Open Sheet Canvas | Opens the app with this model's sheets |
| Send to Canvas | Sends the latest sheets, revisions, clouds and export setups to the app |
| Get Sheet Data | Writes the values you sent from Sheet Canvas |
| Get Revisions and Clouds | Sets the revisions on sheets, and draws, updates or deletes the clouds you sent |
| About | Opens this website |
| Buy Me a Coffee | Opens the page to support Sheet Canvas |

Press **F1** with the mouse on a button to open its Help page.

**Before you use them:** save the model once. They work in project models, not in families.

**The usual round:**

1. Change something in Revit, then click **Send to Canvas**. If the app is closed, the data waits for it.
2. In Sheet Canvas, click **Revit > Review** and accept the changes.
3. Edit in Sheet Canvas, then click **Revit > Send**.
4. In Revit, click **Get Sheet Data** or **Get Revisions and Clouds**, check the list and click **Apply**.

## Review and send

The **Revit** button in the document bar shows what waits in each direction.

- **↓ From Revit:** what differs from the model. Click **Review** to check it.
- **↑ To Revit:** what you changed and have not sent yet. Click **Send**.

Each direction has two rows:

- **Sheet data:** the values of parameters.
- **Revisions and clouds:** the revisions on sheets and the revision clouds.

The last line tells you what to do next, for example which button to click in Revit.

## Check the values in Revit

**Get Sheet Data** lists every value you sent, with the value in Revit now and the new one. Nothing is written until you click **Apply**.

- **Ready:** will be written.
- **Changed in Revit:** the model has a newer value. Tick the row only to replace it.
- **Cannot be written:** point at the row to see why.
- **Already in Revit:** nothing to do.

Use the list at the top to show only one of these. Values of the project itself, from **Project Information**, are in the list too.

Two sheets cannot have the same number. Sheet Canvas marks such rows: untick them, or change the number in the app and send again.

## Values Revit could not write

Some values cannot be changed from Sheet Canvas: a view template, a formula or the family sets them, or another user has borrowed the sheet. **Get Sheet Data** lists them as **Cannot be written**. When you close its window, Sheet Canvas marks these values red, and the Revit button shows **!** with their number.

- Point at a red value to see the reason.
- To list them all, open a table and choose **Refused by Revit** in the list next to the filter.
- Change the value in Revit where it is set, or click **Review** and take the Revit value back.

## Link a Revit model

**A new project** made from the Home tab is linked to the model open in Revit.

**To link a project you made without Revit:**

1. Open the model in Revit and click **Open Sheet Canvas**.
2. In Sheet Canvas, open your project.
3. Click the Revit model name in the document bar and check that the model is listed.

**To add another model to the same project**, for example a consultant's:

1. Open that model in Revit and click **Open Sheet Canvas**.
2. In your project, click the Revit model name in the document bar.
3. Click **Add to project**.

If the model was only renamed or moved, click **Same model, renamed** instead.

**To take a model off the project:** click **Remove** beside it. Its PDFs stay.

You do not need Revit to open the project later. The last data from the model stays in it.

## Link a PDF to its Revit sheet

Sheet Canvas links each PDF to its Revit sheet by number. If one is not linked, or linked to the wrong sheet:

1. Select the sheet on the canvas.
2. In the **Properties** panel, click **Unlink** if it has the wrong sheet.
3. Pick the right Revit sheet in the list and click **Link**.

The link stays when the sheet gets another number in Revit.

If many sheets are not linked, the number area or the drawing number is wrong. See *Read the sheet numbers from an area* and *Use a drawing number made of several parameters*.

## Which Revit sheets are in the project

A model often has more sheets than your drawing set. The PDFs decide: the project has the sheets of the issue on the canvas. Import a new issue set or show another one, and the list, the tables and Review follow.

A sheet that is not in that issue stays in the list only while its changed values are not in Revit yet.

## Choose which parameters to show

1. Click **Data** in the document bar.
2. Pick a source on the left.
3. Tick the parameters.
4. Click **Apply**.

| Source | What it has |
|---|---|
| Picked | The parameters you ticked |
| Sheet | Parameters of the sheets |
| Title block | Parameters of the title block on each sheet |
| Title block type | One value for all sheets with that title block. Edit it in Revit |
| Project | Project Information, the same on every sheet |
| Revisions | Revision parameters, and the revisions of the model with their sheets |
| Canvas | Your own properties |

Click a column title to sort, or its small arrow to filter by value. **Editable only** and **Hide empty** make the list shorter. **Reset filters** clears every filter.

## Edit sheet data

**In Sheet Canvas:**

1. Select one or more sheets and change a value in the **Properties** panel, or type in a Table view.
2. Click **Revit**, then **Send** beside **Sheet data**.

**In Revit:**

3. Click **Sheet Canvas > Get Sheet Data**.
4. Check the old and new values. Tick the rows to write.
5. Click **Apply**. One Undo reverses it.

**To change many sheets at once:** select their rows in a Table view, pick the parameter beside **Set**, type the value and click **Apply to selected**.

**Note:** A row marked **Changed in Revit** has a newer value in the model. Tick it only if you want to replace that value.

## Change the revisions on sheets

1. Select one or more sheets, right-click and select **Revisions on sheet**.
2. Tick a revision to add it to every selected sheet. Untick it to take it off.
3. Click **Revit**, then **Send** beside **Revisions and clouds**.
4. In Revit, click **Sheet Canvas > Get Revisions and Clouds**.

You can also click **Change** beside the revisions in the **Properties** panel, or click a revision cell in a Table view.

**To change the latest revision by dragging:** on a canvas, group by **Latest revision** and drag sheets to another group. The revision of that group is added, and later ones are taken off.

**The dots under a sheet:** a ring is a revision that is not in Revit yet. A dot with a slash comes from a revision cloud: delete the cloud to take it off.

**Note:** New revisions are made in Revit, under **Sheet Issues/Revisions**.

## Get sheet data from Revit

1. In Revit, click **Sheet Canvas > Send to Canvas**.
2. In Sheet Canvas, click **Revit**, then **Review**.
3. Check the changes and click **Apply**.

**Changed here:** the second part of the list shows the values you changed on the canvas that Revit does not have. Tick one to give up your change and take the Revit value back.

## Add your own properties

Use these for things that do not belong in the model, such as *Checked by*.

1. Go to **View settings > Properties**.
2. Click **+ New property**.
3. Type a name and pick a type: Text, Select, Checkbox or Date.
4. For Text or Select, click **+ Add value** for each value to choose from. You can also paste a list.
5. Click **Create**.

Select offers only these values. Text suggests them, and you can still type something else.

To change a property later, click the **⋯** beside it in the **Properties** panel. Renaming a value renames it on every sheet.

Your own properties are never sent to Revit.

---

# 8. PDF pages, combine and export

## Packages and Set Groups

- **Package:** a part of the project that is issued on its own, such as *Level 10* or *Core and stairs*.
- **Issue set:** the PDFs that went out on one date. Every issue set is in a package.
- **Set Group:** several issue sets that you combined to see together. You can name it. They can be of different packages.

Click the issue name in the document bar to see them: a line for each package, its issue sets by date.

**To zoom the timeline:** hold **Ctrl** and turn the wheel, or use the slider. **Fit all** shows every issue set, **Fit selected** goes to the ones you selected. Drag the empty part to move along.

**To combine issue sets:** did a package go out in two parts, such as *Level 10 part 1* and *part 2*? Click one, **Ctrl+click** the other, then click **Combine into Set Group** and type a name. The canvas then shows all their drawings together. A drawing that is in both shows its newest PDF.

A line over the timeline joins the issue sets of a Set Group. An issue set under the line with no branch to it is not in the group. Point at the name to light up the whole group.

- Combining is for viewing only. The files, dates and titles do not change.
- Click **Split Set Group** to undo it at any time. The name goes too.
- Both are in the right-click menu of an issue set too.
- You can combine issue sets of different packages. Each stays in its package, and each package is compared with its own issue before.
- **To change the name:** double-click it, or type in **Set Group name** on the right. Without a name it shows the numbers of its issue sets.

**To add a package:** click **New package** and type a name. You do not need PDFs yet: import them later with **Import here**.

- **Revit models:** tick the models the drawings of this package come from. With one model in the project there is nothing to choose. When two models have the same sheet number, Import takes the sheet of the ticked model.
- **To change the name or the models:** click the package name.
- **To delete a package:** move its issue sets out first, then click **Delete**.

**To move an issue set to another package:** drag it to that package, or drop it on **New package**. You can also right-click it, or select it and click **Move to**. The issue sets of a Set Group move together, and so do the ones you selected with **Ctrl+click**.

**Note:** A project made with an older version has one package with the name of the project. Move its issue sets to other packages if you need them.

## Add a new issue

1. In Revit, export the drawings to PDF with the same export setup as before.
2. Click **Send to Canvas** in Revit, so new and renumbered sheets are known.
3. In Sheet Canvas, open the project. If the Revit button shows **↓**, click **Review** first.
4. Click the issue name in the document bar. On the package, click **Import here** and select the PDFs.
5. Select **New issue set**, then enter a title and date.
6. Check that **Drawing number** matches all the pages. The area for the number is remembered.
7. Check each sheet in the list. Wrong sheet? Click it and choose the right one.
8. Click **Import**, then press **Ctrl+S**.

**For another part of the project:** in **Issues**, click **Import PDFs > New package** and name it, or add the package first and click its **Import here**.

You can also click **Import PDFs** in the document bar, or drop the PDFs on the canvas, and pick the package in the window.

If Revit has new sheet numbers that you have not reviewed yet, the window says so. Click **Review first**: the same PDFs are matched again after the review.

Older issue sets stay as they are. You do not have to issue the whole package again: the window shows which drawings of the package are in this import, and the others show as **Not issued**. Nothing is removed.

## Add or replace sheets in an issue

Use this when you forgot some sheets, or exported them again.

1. Click **Import PDFs** and select only those PDFs.
2. Pick the package, then the issue set under **Replace PDFs in an existing set**.
3. If a sheet is already in the set, choose **Replace** to use the new PDF or **Keep** to leave the old one. **Replace all** and **Keep all** do it for the whole list.
4. Click **Import**, then press **Ctrl+S**.

The other drawings of the set do not change. You can also start in **Issues**: click the set, then **Replace PDFs**.

## Read the sheet numbers from an area

Sheet Canvas reads the drawing number at the same place on every page. You show it that place once, at the first import of a project: the window opens by itself. To change it later:

1. In the **Import PDFs** window, click **Pick again**.
2. Zoom in with the mouse wheel. Hold the right button to move the page.
3. Drag a box around the drawing number.
4. Check the list on the right: it shows the number read on every page.
5. Click **Use these numbers**.

| Message | What to do |
|---|---|
| Same number as page | The box may be too large or in the wrong place. Or the PDF has the sheet twice |
| Not a Revit sheet number | Check the box, and the choice in **Drawing number** |
| No number in the area | The number is elsewhere on this page. Draw the box again |
| No text on this page | The page is a scan. Pick its sheet by hand in the import list |

If the pages have different sizes, check one page of each size and draw the box again where it is off. Each size keeps its own area.

**Use file names instead** goes back to file names and bookmarks. At the first import you see it only when no number can be read in the area.

## Use a drawing number made of several parameters

Is the number on your drawings longer than the sheet number in Revit, such as PRJ-ARC-A-101? Then tell Sheet Canvas how it is made. It uses the PDF naming that is already in Revit: the **File Name** of an export setup.

1. In Revit, save a setup with your naming rule. The steps are in *Prepare the PDFs in Revit*.
2. Click **Sheet Canvas > Send to Canvas**.
3. In the **Import PDFs** window, pick that setup in **Drawing number**.
4. Check the number of pages beside it. Every page must have this name.

**Important:** Pick the setup your PDFs were exported with. If the names are different, Sheet Canvas cannot recognise the pages by their full drawing number.

**The setup is not in the list?**

- Save it in the export dialog, not only change the name for one export.
- Click **Send to Canvas** again after you save it.
- Use only parameters of the sheet or of **Project Information** in the name.
- Link the Revit model to the project first.

The sheet list, the labels on the canvas, the **Drawing name** column of a table and the history of each drawing then show the full number. The project keeps your choice. To change it later, open the **⋯** menu of the **Sheets** panel, then **Drawing number**.

## See the history of each drawing

See when each drawing went out, also after Revit renumbers the sheet.

1. Click the issue name in the document bar.
2. Select **By drawing number**. Each column is an issue set, grouped by package. A line with a name joins the sets of a Set Group.
3. Click a drawing to see its history on the right.

- **New:** the first time this drawing goes out, in any package.
- **Reissued:** it went out before. The revision under the dot shows if it changed.
- **Renamed:** the number or name changed. The old number is under the new one.
- **Not issued:** the package had this drawing before, and this issue does not have it.
- **Deleted:** the sheet is no longer in the Revit model.

**To find drawings:** pick a **Package** or an **Issue set**, click a status, or type in the search box. Put `;` between several numbers or names. An old number finds the drawing it belongs to now.

**To see more at once:**

- Hold **Ctrl** and turn the wheel, or use the slider. **Fit all** shows every column.
- Click the name of a package, or of a Set Group, to make its columns one. Click it again to open them. **Collapse all** and **Expand all** do it for all.
- A collapsed column shows the newest revision and how many times the drawing went out, such as *C08 8×*.
- **Columns by** groups them by **Package** or by **Month**.

**Compare last two** compares the two newest PDFs of the drawing. **Copy for Excel** copies the drawings in the list.

Drag the bottom right corner to resize the window, or use the button next to **Close**.

**Note:** Numbers, names and revisions are recorded at each import. Issue sets imported with an older version of Sheet Canvas show no revision.

## Show an older issue

1. Click the issue name in the document bar.
2. Click an issue set, then **Show on the canvas**. The window closes and the canvas shows it. For a Set Group you can show all of it, or only one of its sets.

The canvas stays on it until you show another one. To go back to the newest, click **Follow the latest**.

## Edit or delete an issue

1. Click the issue name in the document bar.
2. Click an issue set, then:
   - **Edit** to change its title or date. Issue sets are kept in date order, so a new date can move it.
   - **Delete** to remove it.

**Important:** Deleting an issue set deletes its PDFs from the project and its compare results. This cannot be undone.

**To close the window:** click **Close**, or press **Esc** twice.

## Save markups in the PDF (Quick view)

- **Ctrl+S** saves into the open PDF. The markups stay editable in Sheet Canvas.
- **Ctrl+Shift+S** saves the current sheet's PDF as a new file and leaves the original as it is.

**Note:** Saving into a signed PDF breaks the signature. Sheet Canvas asks first.

## Insert, delete and reorder pages (Quick view)

**Insert pages:**

1. Drag a PDF from Windows Explorer and drop it beside a page. A label shows which PDF it goes into.
2. Press **Ctrl+S**.

If you drop it in an empty place, it stays a separate PDF.

**Delete pages:**

1. Select the pages, right-click and select **Delete page**.
2. Press **Ctrl+S**. Until then, **Ctrl+Z** brings them back.

**Reorder pages:**

1. Press **L** to unlock the canvas, then drag the pages into order.
2. Right-click and select **Save page order to PDF**.
3. Click **Save**.

Pages are read left to right, top to bottom.

**Note:** In a project, use **Delete from project** instead. It deletes the sheet and its PDFs in every issue and cannot be undone.

## Combine PDFs

1. In Windows Explorer, select the PDFs.
2. Right-click and select **Combine PDFs in Sheet Canvas**. In Windows 11, look under **Show more options**.
3. Drag the pages into order.
4. Click **Combine** and choose where to save.

The original PDFs do not change.

## Export PDF

Use this to share markups with people who do not have Sheet Canvas.

1. Go to **File > Export PDF**.
2. Pick the sheets: current, selected or all. **Only sheets with markups or clouds** leaves out the rest.
3. Choose whether to include **Markups** and **Revision clouds**.
4. Choose **One PDF** or **One PDF per sheet**.
5. For one PDF, drag the pages into order, or sort them by canvas, number, name or label. Click the same button again to reverse.
6. Click **Export**.

The export is always a new file. The PDFs of your project do not change.

Each markup becomes a PDF comment. Other PDF apps can move or delete it, but not change its text or colour.

**Note:** Fonts are replaced with similar Windows fonts, so text can look slightly different.

## Export all PDFs of a project

Use this to get every PDF of the project as separate files, for example to send a whole package.

1. Click the issue name in the document bar.
2. In **Packages**, click **Export all PDFs**.
3. Pick where the new folder goes.

The folder has the name of the project. In it is a folder for each package, and in that a folder for each issue set, such as *260928_For Construction*.

The PDFs are the ones you imported, without markups. To export only the sheets on the canvas, with their markups, see *Export PDF*.

---

# 9. Tabs and windows

## Work with tabs

- **Close a tab:** **Ctrl+W**.
- **Move a tab:** drag it.
- **See all tabs:** click **▾** at the right of the tabs.
- **Select several tabs:** **Ctrl**+click or **Shift**+click.
- **Keep a tab:** right-click and select **Pin tab**. It opens again the next time you start Sheet Canvas.

## Group tabs

1. Select the tabs, right-click and select **Add to new group**.
2. Type a name and pick a colour.

- **Collapse or expand:** click the group name.
- **Go to a tab in a collapsed group:** click **▾** on the group name and pick the tab.
- **Add or take out a tab:** drag it into or out of the group.
- **Move the whole group:** drag its name. Drag it out of the window to open the group in a second window.
- **Keep the group:** right-click its name and select **Pin group**. Tabs you add later are pinned too.

Right-click the name for more options, such as **Ungroup** and **Close group**. Pinned tabs stay open.

## Several PDFs in one view

**When you open many PDFs:** each one gets its own tab. With more than 20, Sheet Canvas asks if you want one view or separate tabs.

**From open tabs:** select the tabs, right-click and select **Open PDFs in one view**. The menu shows how many PDFs.

**From Windows Explorer:** select the PDFs, right-click and select **Open PDFs in one view (Sheet Canvas)**. In Windows 11, look under **Show more options**.

To split them again, right-click the tab and select **Open each PDF in its own tab**.

Each PDF is still saved to its own file.

## Use a second window

Drag a tab out of the window. It opens in a new window that you can move to another screen. Drag it back to return it.

**Note:** Closing the main window closes Sheet Canvas.

---

# 10. AI clients

## Connect an AI client

1. Go to **File > Preferences > AI clients**.
2. Click **Connect** beside your client.
3. Restart the client.

| Client | Tested |
|---|---|
| Claude Desktop | Yes |
| Claude Code | Yes |
| Codex | Yes |
| Antigravity | Yes |
| Cursor | Not yet |
| VS Code (Copilot) | Not yet |
| Gemini CLI | Not yet |

For another client, click **Copy JSON** or **Copy TOML** and paste it into the client's MCP settings.

## What AI can do

Open your project or PDFs in Sheet Canvas first. Then ask, for example:

- *What changed on A-101 between the last two issues?*
- *Which sheets mention fire-rated glass?*
- *Add a note where the door tag is missing.*
- *Group the sheets by discipline.*
- *Sort the changes of the open compare by type.*

AI can read the sheets, comments and sheet data. It can add markups and Draft revision clouds, and change values on the canvas.

AI cannot save your project, send to Revit or change your model. You do that yourself, after you check the result.

**Note:** Your AI client may send sheet content to its provider. Check your company's rules before you use it on confidential drawings.

---

# 11. Preferences and shortcuts

## Change preferences

Press **Ctrl+,**. Changes apply at once, to all your projects.

| Page | What you can set |
|---|---|
| General | Light or dark, lock or reset the layout |
| Canvas | How close sheets snap |
| Markup | Lining up corners, straight lines, closing shapes |
| Compare | How small a change to find |
| Toolbars | Which tools, toolbars and panels to show |
| Shortcuts | Your own keys |
| AI clients | Connect AI apps |

**Steadier pen lines:** on the **Markup** page, raise **Steady hand** for smoother strokes and **Keep corners** for sharper turns.

## Change a shortcut

1. Go to **File > Preferences > Shortcuts**.
2. Click the key you want to change.
3. Press the new key.

If another command uses that key, it loses it. Click **Reset all shortcuts** to go back to the defaults.

## Keyboard shortcuts

**General**

| Command | Key |
|---|---|
| Help for the tool under the mouse | **F1** |
| Preferences | **Ctrl+,** |
| Find text | **Ctrl+F** |
| Find next / previous | **F3** / **Shift+F3** |
| Left sidebar | **Ctrl+B** |
| Right sidebar | **Ctrl+Shift+B** |
| Both sidebars | **Tab** |
| Full screen | **F11** |

**Canvas**

| Command | Key |
|---|---|
| Fit all | **F** |
| Print size, 100% | **0** |
| Lock or unlock the canvas | **L** |
| Snap on or off | **S** |
| Thin lines on or off | **H** |
| Quarter review | **Q** |
| Region compare | **G** |
| Review: OK | **1** |
| Review: Needs fix | **2** |
| Review: clear | **3** |
| Review statuses 3 to 8 | **4** to **9** |
| Back after a sheet link | **Alt+←** |
| Markup on or off | **M** |
| Compare issues | **D** |
| Select text on or off | **X** |
| Select markups and comments | **V** |

**Markup tools (in markup mode)**

| Command | Key |
|---|---|
| Select and move | **V** |
| Revision cloud | **C** |
| Region | **G** |
| Rectangle | **R** |
| Ellipse | **O** |
| Arrow | **A** |
| Line | **L** |
| Pen | **P** |
| Text | **T** |
| Text with leader | **N** |
| Duplicate | **Ctrl+D** |
| Bring to front / forward | **Ctrl+Shift+]** / **Ctrl+]** |
| Send to back / backward | **Ctrl+Shift+[** / **Ctrl+[** |
| Bold, italic, underline | **Ctrl+B**, **Ctrl+I**, **Ctrl+U** |

**Status (markups or comments selected, not in markup mode)**

| Command | Key |
|---|---|
| Accepted | **Q** |
| Rejected | **W** |
| Cancelled | **E** |
| Completed | **R** |
| None | **T** |

**Fixed keys**

| Command | Key |
|---|---|
| Save | **Ctrl+S** |
| Save a copy as PDF (Quick view) | **Ctrl+Shift+S** |
| Close the tab | **Ctrl+W** |
| Undo | **Ctrl+Z** |
| Redo | **Ctrl+Y** or **Ctrl+Shift+Z** |
| Select all | **Ctrl+A** |
| Copy, cut, paste markups | **Ctrl+C**, **Ctrl+X**, **Ctrl+V** |
| Set aside or delete | **Delete** or **Backspace** |
| Cancel or clear the selection | **Esc** |
| Edit a text, end a line | **Enter** |
| Next or previous sheet, move a markup | **Arrow keys** (**Shift**: 10 steps) |
| Pan | Hold **Space** |

---

# 12. Fix a problem

## Import is disabled or sheets are not found

- **Import is grey:** pick the sheet number area first. Click **Pick sheet number area** and draw a box around the number.
- **Not identified:** Sheet Canvas read no number, or one that is not in the model. Point at the row to see what was read, then choose the sheet in the list.
- **No page matches:** check **Drawing number**. It must be the export setup you used for these PDFs.
- **The Drawing number list is disabled:** no Revit model is linked, or the model has no saved export setup. See *Prepare the PDFs in Revit*.
- **New sheets are missing:** click **Send to Canvas** in Revit, then import again.
- **Scanned PDFs:** they have no text to read. Choose each sheet by hand.

## A PDF does not open

- **Damaged or password-protected:** open the PDF in another app and save a copy without the password.
- **The file is gone (Quick view):** the PDF was moved, renamed or deleted. Open it from its new place.

## Sheet Canvas and Revit do not show the same

- **Revit does not have my changes:** click **Revit > Send** in Sheet Canvas, then **Get Sheet Data** or **Get Revisions and Clouds** in Revit.
- **Sheet Canvas does not have the changes from Revit:** click **Send to Canvas** in Revit, then **Revit > Review** in Sheet Canvas.
- **Values are red:** Revit could not write them. See *Values Revit could not write*.
- **No Revit model is linked:** see *Link a Revit model*.
- **The Revit buttons are missing:** close Revit, run the installer again and start Revit. Sheet Canvas works with Revit 2023 to 2026.

## I cannot save the project

- **Someone else has it open:** you can only look at it until they close it. Then save again.
- **Someone else saved it after you opened it:** open the project again to get their changes, then redo yours.
- **The layout cannot be saved:** the project groups by the Revit browser but has no Revit data yet. Open it once from Revit.
- **The folder is read only:** ask for write access, or copy the project file to a place where you can write.

## Shortcuts do not work

- **In a Table or Board view:** the canvas keys work only in a Canvas view.
- **In markup mode:** the letters pick markup tools. Press **M** to leave it.
- **While you type in a box:** press **Esc** first.
- **You changed the key:** look in **File > Preferences > Shortcuts**.

## Sheet Canvas does not start

It needs the Microsoft Edge WebView2 Runtime. Windows 11 has it. On Windows 10, install it from Microsoft, then start Sheet Canvas again.
