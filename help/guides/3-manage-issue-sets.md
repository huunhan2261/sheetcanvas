# How to manage issue sets and track drawing history

Which drawings did we send at Tender? When did A403 become A404? Sheet Canvas keeps every issue of your set in one project, so you can answer both in a few clicks.

You need a project with at least one issue. See *What is a Sheet Canvas project, and when do you need one?*

## How issues work

- **Package:** a part of the project that you issue on its own, such as *Level 10* or *Core and stairs*. A small project can have just one.
- **Issue set:** the PDFs of a package that went out on one date, such as *For Construction*.
- **Set Group:** several issue sets that you combined to see them as one, for example because a package went out in parts.

You can import a whole package or only the drawings you sent. A drawing of the package that is not in the new set shows as **Not issued**. Nothing is removed, and older sets do not change.

## Add a new issue

1. In Revit, export the drawings to PDF with the same export setup as before.
2. In Revit, click **Sheet Canvas > Send to Canvas**, so new and renumbered sheets are known.
3. In Sheet Canvas, open the project. If the **Revit** button shows a number beside **↓**, click it and **Review** those changes first.
4. Click the issue name in the bar at the bottom. On the package, click **Import here** and select the PDFs.
5. Select **New issue set**, then enter a title and date.
6. Check the list. The window also shows which drawings of the package are not in this import.
7. Click **Import**, then press **Ctrl+S**.

**A new part of the project?** In the **Issues** window, click **Import PDFs > New package** and give it a name.

**Use the real issue date.** Issue sets are kept in date order. The current revision of each sheet is recorded only when the date is within 14 days of today.

## Forgot a sheet?

You do not need a new issue set.

1. In the **Issues** window, click the set, then **Replace PDFs**. Select only the missing or corrected PDFs.
2. If a sheet is already there, choose **Replace** or **Keep**.
3. Click **Import**, then press **Ctrl+S**.

The other drawings of the set stay as they are.

## See what is in each issue

Click the issue name in the bar at the bottom.

![The Issues window: one line for each package with its issue sets by date, and the numbers of the selected set on the right](issues-list.webp)

Each line is a package, with its issue sets by date. Click a set: the right side shows how many drawings are new, reissued, renamed and not issued.

## Did a package go out in parts?

Say *Level 10 part 1* went out on Monday and *part 2* a week later. To see them as one:

1. Click the first issue set, then **Ctrl**+click the second.
2. Click **Combine into Set Group** and give it a name.

The canvas shows the drawings of both. A drawing that is in both shows its newest PDF. This is for viewing only: files and dates do not change, and **Split Set Group** undoes it.

!video[How to add an issue set, combine two parts and see the history of each drawing](issues)

## Go back to an older issue

1. In the **Issues** window, click the issue set.
2. Click **Show on the canvas**.

The canvas now shows the drawings as they were on that date, with the markups made on that issue. To go back, click **Follow the latest**.

## See the history of one drawing

In the **Issues** window, click **By drawing number**. Each row is one drawing, each column is an issue set.

![The history of 14 drawings in three packages. The panel on the right shows when the selected drawing went out](issues-history.webp)

Click a drawing to see its full history on the right.

| Label | Meaning |
|---|---|
| **New** | The first time this drawing goes out, in any package |
| **Reissued** | It went out before. The revision is under the dot |
| **Renamed** | The number or name changed |
| **Not issued** | The package had it before, but this issue does not |
| **Deleted** | The sheet is no longer in the Revit model |

**Only have the old number?** Type it in the search box. You find the drawing under the number it has today. To look for several drawings, put `;` between them.

**Note:** The same revision does not mean the drawing is the same. Click **Compare last two** to check.

## Make a drawing list for Excel

1. In **By drawing number**, filter the list, for example with **Not issued**.
2. Click **Copy for Excel**.
3. Paste it into Excel.

## Change or delete an issue

Click an issue set in the **Issues** window, then:

- **Edit:** change the title or date.
- **Move to:** put it in another package. You can also drag it there.
- **Delete:** remove the issue set.

**Important:** Delete also deletes the PDFs of that issue set from the project. You cannot undo it.

## Send the PDFs of the whole project

In **Packages**, click **Export all PDFs** and pick a place. You get a folder for each package, with a folder for each issue set in it. The PDFs are the ones you imported, without markups.

## What next?

The history tells you which sheets changed. To see what changed on the drawing, read *How to compare two drawing sets*.
