# Sheet Canvas Help

Find a topic with the search bar, the menu, or the lists below.

---

# 1. Get started

## Install and update

1. Download **SheetCanvas.exe** from the latest release.
2. Close Revit.
3. Run the installer. No admin rights are needed.
4. Open Sheet Canvas from the Start menu, or in Revit from **ArchiLoom > PDF > Sheet Canvas**.

To update, install the new version the same way.

**You need:** 64-bit Windows with the Microsoft Edge WebView2 Runtime (included in Windows 11). Revit 2023 to 2026 is optional.

## Get help in the app

Press **F1**. The Help page of the tool under the mouse opens in your browser. It works on buttons, panels and dialogs, and on the Sheet Canvas buttons in Revit.

**File > About Sheet Canvas** shows your version, with links to new versions and to report a problem.

## Project or Quick view

| | Quick view | Project |
|---|---|---|
| Use it to | Read and mark up PDFs | Follow a drawing set through its issues |
| Files | Your PDFs, where they are | Copies in a project folder |
| **Ctrl+S** saves to | The PDF itself | The project file (.ashc) |
| Compare issues | No | Yes |
| Send to Revit | No | Yes |

To turn a Quick view into a project, go to **File > Save as project**. Your markups and layout come along.

## Create a project

1. Go to **File > New project**.
2. Pick where it goes and give it a name. Sheet Canvas makes a folder with that name.
3. Click **Import PDFs** and select the PDFs.
4. Enter a title and date for the first issue.
5. Check the list of sheets, then click **Import**.
6. Press **Ctrl+S**.

**Tip:** Name the files like *A-101 - Ground Floor Plan.pdf*. Sheet Canvas uses the number to match each PDF to its Revit sheet.

**Note:** Projects are not saved automatically. A ● on the tab means there are unsaved changes.

## Open PDFs in Quick view

Do one of the following:

- Go to **File > Quick view PDFs**.
- In Windows Explorer, right-click a PDF and select **Open in Sheet Canvas**.

Each PDF opens in its own tab. To see several together, see *Several PDFs in one view*.

## Arrange the window

- **Move a panel:** drag its title to the left or right sidebar.
- **Open or close a panel:** click the gear at the top right, then use the switches under **Panels**.
- **Hide both sidebars:** press **Tab**.
- **Full screen:** press **F11**.
- **Light or dark:** gear > **Appearance**.
- **Start over:** gear > **Reset layout**.

**Lock layout** stops panels and toolbars from being moved by accident.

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

## Arrange sheets

The canvas is locked at first, so sheets do not move by accident.

1. Press **L** to unlock the canvas.
2. Drag a sheet. It snaps to the sheets around it. Hold **Alt** to move it freely.
3. Press **L** to lock again.

Tools that help:

- **Auto arrange:** puts the sheets back in number order.
- **Close gaps:** removes empty places and keeps your order.
- **Align:** select two or more sheets, right-click and select **Align**.
- **Spacing & columns:** sets the gaps and the number of columns.

**Tip:** With the canvas locked, **Ctrl**+drag still moves a sheet.

## Set sheets aside

Set aside the sheets you don't need now. They turn grey and move above the canvas. Nothing is deleted.

1. Select the sheets.
2. Press **Delete**.

To bring them back, right-click and select **Restore to canvas**.

## Canvas, Table and Board views

A project can have many views of the same sheets.

- **Canvas:** the drawings.
- **Table:** one row per Revit sheet. Good for editing many values.
- **Board:** cards in columns. Drag a card to another column to change its value.

To add a view, click **+** beside the view tabs and pick a type. Right-click a tab to rename, duplicate or delete the view.

Each Canvas view keeps its own sheet positions.

## Group, filter, sort and colour

Use the **Filter**, **Sort**, **Group** and **Colour** buttons beside the view tabs.

1. Click a button, for example **Group**.
2. Pick what to use, for example **Sheet number prefix**.
3. Click **Save view** to keep the change, or **Cancel** to go back.

On a canvas, sheets stay in number order inside each group.

To group like Revit, pick **Revit browser (current)**, or any other sheet browser of the model by its name.

To make your own group, select the sheets, right-click and select **Move to group > New group**.

**Note:** If you group by a Revit parameter, moving a sheet to another group changes that value. It reaches Revit only after you send and import it.

## Mark sheets as reviewed

1. Select one or more sheets.
2. Press **1** for OK or **2** for Needs fix. Press **3** to clear.

To add your own statuses, go to **View settings > Review marks > Edit statuses**. You can have up to eight.

Review marks are never sent to Revit.

## Check sheets one by one

- **Quarter review (Q):** shows each sheet in four parts. Press **→** for the next part.
- **Region compare (G):** drag a box on one sheet to see the same area on many sheets, side by side. Press **→** for the next page.

Press **Esc** to stop.

## Find and copy text

**To find text:**

1. Press **Ctrl+F**.
2. Type a word. The search covers every sheet and its PDF comments.
3. Press **Enter** for the next result or **Shift+Enter** for the previous one.

**To copy text:** hold **Alt** and drag a box on a sheet. The text is copied when you let go.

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

When you click corners, double-click or press **Enter** to finish. Press **Backspace** to remove the last corner.

**Tip:** Click the middle mouse button on the canvas to pick a tool at the cursor.

**Note:** In a project, markups belong to one issue. A new issue starts clean.

## Edit markups

Pick **Select and move (V)** first.

- **Move:** drag the markup, or use the arrow keys.
- **Resize:** drag a corner.
- **Edit text:** double-click it.
- **Duplicate:** **Ctrl+D**.
- **Copy to another sheet:** **Ctrl+C**, point at the other sheet, **Ctrl+V**.
- **Change the order:** right-click and select **Bring to front** or **Send to back**.
- **Delete:** **Delete**.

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

For a border, pick one under **Text frame** in the Markup panel.

## Add a picture

Copy a picture and press **Ctrl+V** over a sheet, or drag an image file onto the sheet.

**To show where the picture belongs:**

1. Select the picture.
2. Click **Callout** in the Markup panel.
3. Drag a box on the spot. A line joins the two.

To change the picture but keep its place, click **Replace**.

## Change the style

1. Select a markup, or pick a tool.
2. Set the colour, stroke, fill and other options in the Markup panel.

Each tool remembers its last style. Sizes are in points on paper, so they do not depend on the zoom.

## Save styles in My Tools

The **My Tools** panel opens with markup mode. Click a tool to draw with its style.

**To add your own:**

1. Select a markup with the style you want.
2. Click **Add to My Tools**.
3. Type a name and press **Enter**.

Right-click a tool to rename, update, move or delete it.

---

# 4. Markups list and PDF comments

## Use the Markups panel

The panel lists every markup and PDF comment on the canvas. If it is closed, open it from the gear > **Panels > Markups**.

- **Go to a markup:** click its row.
- **Edit a markup:** double-click its row.
- **Find one:** type in the filter box.
- **Show one kind only:** click **All**, **Canvas** or **PDF comments**.
- **Group the list:** click **Sheet**, **Group**, **Status**, **Type** or **Author**.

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

To bring everything back, click **Show all** above the list.

**Note:** Hidden markups are left out of **Export PDF**. PDF comments are always kept.

---

# 5. Compare issues

## Compare two issues

You need a project with at least two issues.

1. Press **D**.
2. Pick the **Older** and **Newer** issue.
3. Pick the sheets: current, selected or all.
4. Under **Show the result as**, tick **Overlay**, **Revision clouds** or both.
5. Click **Compare**.

## Read the result

- **Red:** only in the older issue (removed).
- **Green:** only in the newer issue (added).
- **Grey lines:** in both issues.
- **Greyed-out sheet:** no change.

On the compare bar:

- Switch between **Overlay**, **Older** and **Newer**.
- Use the arrows to go to the next changed sheet.
- Click **Clouds** to add clouds around the changes.

Press **Esc** to close. The clouds are kept as markups. The overlay is not saved, so run the compare again to see it.

## Ignore dates and title blocks

A new date in the title block makes every sheet look changed. Tell Compare to skip that area.

1. In the Compare window, click **Draw** under **Ignore areas**.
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
4. Click **Send**.

**In Revit:**

5. Click **Sheet Canvas > Import Revision Clouds**.
6. Match each revision to one in Revit, then click **Next**.
7. Check the list and tick the clouds you want.
8. Click **Apply**. One Undo reverses it.

**Note:** Revit does not accept new clouds on an issued revision.

## Set the revision for many clouds

1. Right-click in the Revision clouds panel and select **Set revision / comment**.
2. Choose which clouds to change.
3. Pick the revision. For the comment, choose **Keep**, **Replace** or **Add to the end**.
4. Click **Apply**.

## Copy clouds to other sheets

1. Select the clouds in the panel.
2. Right-click and select **Copy to sheets**.
3. Tick the sheets. **Shift**+click ticks a range.
4. Click **Copy**.

The copies are new Draft clouds in the same place on each sheet.

## Get cloud changes from Revit

Use this when someone edited or deleted the clouds in Revit.

1. In Revit, click **Sheet Canvas > Sync to Canvas**.
2. In the Revision clouds panel, click **Sync**.
3. Tick the changes to accept. Rows you leave unticked keep the canvas version.
4. Click **Apply**.

## Edit a cloud made in Revit

Clouds drawn in Revit show as dashed blue lines and are view only.

1. Right-click the cloud in the panel and select **Take over in canvas**.
2. Edit it.
3. Click **Send**, then import in Revit. The same cloud is updated, not copied.

Clouds on an issued revision cannot be taken over.

## Delete a cloud

1. Select it in the panel and press **Delete**.
2. If the cloud is already in Revit, it changes to **To delete**. Click **Send**, then import in Revit.

To cancel before the import, right-click it and select **Keep (cancel delete)**.

## What the cloud statuses mean

| Status | Meaning |
|---|---|
| Draft | Not sent yet |
| Waiting | Sent, not imported in Revit yet |
| In Revit | The same here and in Revit |
| Changed | Edited here after it was sent. Send it again |
| Changed in Revit | Edited in Revit. Use **Sync** |
| Deleted in Revit | Deleted in Revit. Use **Sync** |
| From Revit | Drawn in Revit, view only |
| Taken over | Drawn in Revit, now edited here |
| To delete | Deleted here, not sent yet |
| Deleting | Sent. The next import deletes it in Revit |
| Legend copy | The same cloud, in a legend placed on several sheets |

---

# 7. Sheet data and Revit

Sheet Canvas never changes your model by itself. You check every change in Revit before it is written.

## The Revit buttons

Find them in Revit under **ArchiLoom > PDF > Sheet Canvas**.

| Button | What it does |
|---|---|
| Sheet Canvas | Opens the app with this model's sheets |
| Sync to Canvas | Sends the latest sheet data to the app |
| Import Sheet Data | Writes the values you changed in Sheet Canvas |
| Import Revision Clouds | Draws, updates or deletes the clouds you sent |
| About | Opens this website |

Press **F1** with the mouse on a button to open its Help page.

Save the model once before you use them.

## Link a Revit model

1. Open the model in Revit and click **Sheet Canvas**.
2. In Sheet Canvas, open or create your project.

The open model is linked to the project.

**To add another model to the same project:**

1. Open that model in Revit and click **Sheet Canvas**.
2. In your project, click the Revit model name in the document bar.
3. Click **Add to project**.

If the model was only renamed or moved, click **Same model, renamed** instead.

## Choose which parameters to show

1. Click **Sheet data fields** in the document bar.
2. Pick a source on the left, for example the title block.
3. Tick the parameters.
4. Click **Apply**.

## Edit sheet data

**In Sheet Canvas:**

1. Select a sheet and change a value in the **Properties** panel, or type in a Table view.
2. Click **Send Sheet Data**.

**In Revit:**

3. Click **Sheet Canvas > Import Sheet Data**.
4. Check the old and new values. Tick the rows to write.
5. Click **Apply**. One Undo reverses it.

**To change many sheets at once:** select their rows in a Table view, pick the parameter beside **Set**, type the value and click **Apply to selected**.

**Note:** A row marked **Changed in Revit** has a newer value in the model. Tick it only if you want to replace that value.

## Get sheet data from Revit

1. In Revit, click **Sheet Canvas > Sync to Canvas**.
2. In Sheet Canvas, click **Sync Sheet Data**.
3. Check the changes and click **Apply**.

## Add your own properties

Use these for things that do not belong in the model, such as *Checked by*.

1. Go to **View settings > Properties**.
2. Click **+ New property**.
3. Type a name and pick a type: Text, Select, Checkbox or Date.
4. Click **Create**.

Your own properties are never sent to Revit.

---

# 8. PDF pages, combine and export

## Add a new issue

1. Click **Import PDFs** and select the PDFs.
2. Select **New issue**, then enter a title and date.
3. Check each sheet in the list.
4. Click **Import**.

Older issues stay as they are. A sheet that is not in the new issue keeps showing its last PDF.

To add missing sheets to an issue you already have, select **Add to an existing issue**.

## Show an older issue

1. Click the issue name in the document bar.
2. Click an issue, then **Show on canvas**.

To go back, click **Latest issue**.

You can also edit or delete an issue here. **Deleting an issue deletes its PDFs from the project folder and cannot be undone.**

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
2. Pick the sheets.
3. Choose whether to include **Markups** and **Revision clouds**.
4. Choose **One PDF** or **One PDF per sheet**.
5. For one PDF, drag the pages into order.
6. Click **Export**.

Each markup becomes a PDF comment. Other PDF apps can move or delete it, but not change its text or colour.

**Note:** Fonts are replaced with similar Windows fonts, so text can look slightly different.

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

Click the group name to collapse or expand it. Right-click the name for more options, such as **Pin group** and **Ungroup**.

You can also drag a tab into or out of a group.

## Several PDFs in one view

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
| Markup | Straight lines, steady hand for the pen |
| Compare | How small a change to find |
| Toolbars | Which tools, toolbars and panels to show |
| Shortcuts | Your own keys |
| AI clients | Connect AI apps |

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
