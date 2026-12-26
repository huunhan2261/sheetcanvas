# How to manage issue sets and track drawing history

Which drawings did we send at Tender? When did A403 become A404? Sheet Canvas keeps every issue of your set in one project, so you can answer both in a few clicks.

You need a project with at least one issue. See *What is a Sheet Canvas project, and when do you need one?*

## How issues work

An issue is the whole drawing set on one date, such as *Tender* or *For Construction*. Each issue has its own folder of PDFs.

**Important:** Always import the whole set, not only the sheets that changed. A sheet that is missing from the new issue is marked **Removed** and leaves the canvas. Older issues do not change.

## Add a new issue

1. In Revit, export the whole set to PDF with the same export setup as before.
2. In Revit, click **Sheet Canvas > Send to Canvas**, so new and renumbered sheets are known.
3. In Sheet Canvas, open the project. If the **Revit** button shows a number beside **↓**, click it and **Review** those changes first.
4. Click **Import PDFs** and select the PDFs.
5. Select **New issue**, then enter a title and date.
6. Check the list. It also shows the sheets that will be removed.
7. Click **Import**, then press **Ctrl+S**.

**Use the real issue date.** Issues are kept in date order. The current revision of each sheet is recorded only when the date is within 14 days of today.

## Forgot a sheet?

You do not need a new issue.

1. Click **Import PDFs** and select only the missing PDFs.
2. Select **Add to an existing issue** and pick the issue.
3. If a sheet is already there, choose **Replace** or **Keep**.
4. Click **Import**, then press **Ctrl+S**.

## See what is in each issue

Click the issue name in the bar at the bottom.

![The Issues window: three issues on the left, and a table of sheets and issues on the right](issues-list.webp)

On the left are the issues, newest first, with the number of new, revised and removed sheets. The table on the right shows which sheet is in which issue. A red line means the sheet was removed.

## Go back to an older issue

1. In the **Issues** window, click the issue.
2. Click **Show on canvas**.

The canvas now shows the set as it was on that date, with the markups made on that issue. To go back, click **Latest issue**.

## See the history of one drawing

In the **Issues** window, click **By drawing number**. Each row is one drawing, from the first issue to the last.

![The history of 16 drawings in three issues. The panel on the right shows that A404 was A403 at the first issue](issues-history.webp)

Click a drawing to see its full history on the right. In this example, A404 was A403 at Design Development and got its new number at Tender.

| Label | Meaning |
|---|---|
| **New** | The first issue with this drawing |
| **Revised** | The revision changed |
| **was A403** | The sheet has a new number. This is the old one |
| **Renamed** | The sheet name changed |
| **Same revision** | Issued again with the same revision |
| **Issued again** | The number or revision was not recorded in one of the issues |
| **Removed** | In the issue before, but not in this one |
| **Added back** | Removed earlier, and now in the set again |

**Only have the old number?** Type it in the search box. You find the drawing under the number it has today.

**Note:** *Same revision* does not mean the drawing is the same. Click **Compare last two** to check.

## Make a drawing list for Excel

1. In **By drawing number**, filter the list, for example with **Removed**.
2. Click **Copy for Excel**.
3. Paste it into Excel.

## Change or delete an issue

Click an issue in the **Issues** window, then:

- **Edit:** change the title or date.
- **Open folder:** see its PDFs in Windows Explorer.
- **Delete:** remove the issue.

**Important:** Delete also deletes the PDFs of that issue from the project folder. You cannot undo it.

## What next?

The history tells you which sheets changed. To see what changed on the drawing, read *How to compare two drawing sets*.
