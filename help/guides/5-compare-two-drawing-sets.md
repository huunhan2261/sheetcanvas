# How to compare two drawing sets

A new set arrives. Which sheets changed, and where? Sheet Canvas compares every sheet for you and colours the differences, so you do not have to look from one PDF to the other.

## Choose your way

| You have | Go to |
|---|---|
| Two issues of a drawing set | *Compare two issues of a set* |
| Two versions of one drawing | *Compare two PDFs without a project* |

## Compare two issues of a set

You need a project with both issues. See *How to manage issue sets and track drawing history*.

1. Press **D**, or click **Compare** on the tool bar.
2. On the right, pick the **Older** and the **Newer** issue, of the same package.
3. Select **All sheets**.
4. Click **Draw** beside **Ignore areas**, drag a box around the dates in the title block, and click **Done**.
5. Click **Compare**. When it is done, click **Open on the canvas**.

!video[How to compare two issues and read the result](compare)

**Do not skip step 4.** A new date or print time in the title block makes every sheet look changed. You draw the box once for each paper size, and the project remembers it.

## Compare two PDFs without a project

1. In Windows Explorer, select both PDFs.
2. Right-click and select **Open PDFs in one view (Sheet Canvas)**. In Windows 11, look under **Show more options**.
3. Click the first sheet, then **Ctrl**+click the second.
4. Right-click and select **Compare these 2 sheets**.

Both sheets must have the same paper size. The bar at the bottom shows which one counts as the older. If your PDFs are already open in two tabs, select both tabs with **Ctrl**+click, right-click, and open them in one view.

## Read the result

| You see | Meaning |
|---|---|
| A greyed-out sheet | No change |
| Red lines | Only in the older drawing. They were removed or moved |
| Green lines | Only in the newer drawing. They were added or moved here |
| Grey lines | The same in both |

A door that moved shows in red at its old place and in green at its new place.

Use the bar at the bottom of the canvas:

- **The arrows:** go to the next changed sheet.
- **Older** and **Newer:** see each drawing on its own.
- **Unchanged:** make the grey lines lighter or darker.

## Mark the changes

- **For your own review:** click **Add clouds**. You get a cloud around each change, as a normal markup.
- **For Revit:** click **To Revision clouds**. The clouds go to the Revision clouds panel, ready to send.

The clouds and the result are kept with the project when you press **Ctrl+S**. To see an earlier compare again, press **D** and click its curve.

![The Compares tab: one line for each package, and a curve for every compare you kept. 8 of 11 means 8 of the 11 compared drawings changed](compares-map.webp)

## Too many or too few changes?

Go to **File > Preferences > Compare**.

| Problem | Try this |
|---|---|
| Every sheet is changed | Draw an ignore area over the dates and print times |
| Many tiny changes | Raise **Smallest change** or **Ink difference that counts** |
| A small change was missed | Raise **Detail**. The compare takes longer |
| Too many clouds close together | Raise **Join changes within** |

**Note:** Compare looks at the lines on the page. It cannot tell you if a change is correct, so always check the result yourself.

## What next?

To send the changes to Revit as revision clouds, read *How to manage revisions and revision clouds with Revit*.
