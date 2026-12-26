# How to manage revisions and revision clouds with Revit

Adding a revision to forty sheets, or drawing the same clouds twice, takes a lot of time in Revit. In Sheet Canvas you do it on the PDFs, then Revit creates the real revisions and clouds for you.

You need a project linked to your Revit model, and at least one revision in the model that is not issued.

## How it works

Changes go both ways, and nothing is written until you check it.

| Direction | In Sheet Canvas | In Revit |
|---|---|---|
| Canvas to Revit | **Send** | **Get Revisions and Clouds** |
| Revit to canvas | **Review** | **Send to Canvas** |

The Revit buttons are under **ArchiLoom > PDF > Sheet Canvas**. Revisions on sheets and revision clouds travel together.

## Add a revision to many sheets

1. Select the sheets on the canvas. Use **Ctrl**+click, or **Shift**+drag a box.
2. Right-click one of them and select **Revisions on sheet**.
3. Click a revision to add it to all of them. Click a ticked revision to take it off.

![The menu Revisions on 3 sheets. One revision is ticked for all three](revisions-menu.webp)

**Note:** If a cloud on the sheet uses the revision, you cannot take the revision off. Delete the cloud first.

## Make the revision clouds

**From a compare:** click **To Revision clouds** on the compare bar. You get clouds around all the changes. See *How to compare two drawing sets*.

**By hand:**

1. Press **M**, then **C**, and draw a cloud.
2. Right-click it and select **Add to Revision clouds**.

Then, in the **Revision clouds** panel:

1. Select one or more clouds.
2. Pick the revision.
3. Type a comment. It becomes the **Comments** of the cloud in Revit.

![Sheet A103 with two revision clouds, and the Revision clouds panel with all clouds of the project](revision-clouds.webp)

## Send them to Revit

**In Sheet Canvas:**

1. In the Revision clouds panel, click **↑ Send**. For revisions on sheets only, click the **Revit** button and **Send** beside **Revisions and clouds**.

**In Revit:**

2. Click **Sheet Canvas > Get Revisions and Clouds**.
3. If you sent clouds, match each revision to one in Revit, then click **Next**.
4. Check the list and tick what you want.
5. Click **Apply**.

!video[From a revision cloud on the canvas to a real cloud in Revit](clouds)

If something is wrong, press **Ctrl+Z** in Revit once. It takes back everything.

**Note:** Revit does not accept new clouds on an issued revision. Send the clouds before you tick **Issued** in Revit.

## When someone changes a cloud in Revit

1. In Revit, click **Sheet Canvas > Send to Canvas**.
2. In the Revision clouds panel, click **↓ Review**.
3. Tick the changes you accept. The others keep the canvas version.
4. Click **Apply**.

## Know the status of a cloud

| Status | What to do |
|---|---|
| **Draft** | Check it, then send it |
| **Waiting** | Run **Get Revisions and Clouds** in Revit |
| **In Revit** | Nothing. Both sides are the same |
| **Changed** | You edited it after sending. Send it again |
| **Changed in Revit** or **Deleted in Revit** | Click **↓ Review** |
| **From Revit** | It was drawn in Revit. To edit it here, right-click it and select **Take over in canvas** |

The colour of a cloud shows where it is drawn: red on the sheet, blue in a view, purple in a legend, and green in a drafting view.

## Good to know

- **Save your project** with **Ctrl+S**. Send does not save it.
- **A normal markup cloud stays on the canvas.** Only clouds in the Revision clouds panel go to Revit.
- **Many clouds with the same revision:** right-click in the panel and select **Set revision / comment**.

For every option, see *Send a cloud to Revit*.
