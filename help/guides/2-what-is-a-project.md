# What is a Sheet Canvas project, and when do you need one?

A project keeps one drawing set together: the PDFs of every issue, your markups and reviews, and the link to Revit. This guide helps you decide if you need one, and shows you how to make it.

## Project or Quick view?

You can open any PDF in Sheet Canvas without a project. That is called Quick view, and it is often enough.

| You want to | Use |
|---|---|
| Read a PDF or mark it up once | Quick view |
| Combine or reorder PDF pages | Quick view |
| Keep every issue of a drawing set | Project |
| See what changed between two issues of a set | Project |
| Send sheet data or revision clouds to Revit | Project |

**Not sure?** Start with Quick view. You can turn it into a project later with **File > Save as project**. Your markups and layout come along.

## What is in a project

A project is one file (.ashc) on your computer or network. Inside it are:

- **The PDFs of every issue**, one per sheet.
- **Your work:** layout, views, markups, review marks and revision clouds.

Sheet Canvas copies the PDFs into the project. Your original files stay where they are and do not change.

![A project with 16 sheets on the canvas. The bar at the bottom shows the Revit model, the project name and the issue](project-window.webp)

The bar at the bottom tells you where you are: the linked Revit model, the project name, and the issue on the canvas.

## Before you start

Sheet Canvas recognises a sheet by the number printed on it. With Revit, do this once:

1. Save an export setup whose **File Name** is your drawing number.
2. Use that setup to export the whole drawing set to PDF.

!video[How to save the naming rule in a Revit export setup](naming)

All the steps are in *Prepare the PDFs in Revit*. If you do not use Revit, you only need the PDFs.

## Create the project

**With Revit:**

1. In Revit, open the model and click **ArchiLoom > PDF > Open Sheet Canvas**.
2. On the Home tab, click **New project** on the card of your model.
3. Pick where the project goes and give it a name.

**Without Revit:** go to **File > New project**.

!video[How to create a project from Revit](project)

## Import the first issue

1. Click **Import PDFs** and select the PDFs.
2. Draw a box around the sheet number on one page. Sheet Canvas reads the same place on every page.
3. Check the numbers in the list, then click **Use these numbers**.
4. Under **Package**, enter a name, such as *Level 10*. A small project can have just one package.
5. Enter a **Title** and a **Date** for its first issue set, for example *Design Development*.
6. In **Drawing number**, choose **Sheet Number**, or the export setup you used for the PDFs.
7. Check the list of pages, then click **Import**.
8. Press **Ctrl+S**.

!video[How to import the first issue of a project](import)

**What is a package?** A part of the project that you issue on its own, such as a level or a building. Each time you send its drawings, you add an issue set to it. See *How to manage issue sets and track drawing history*.

**The PDFs decide which sheets are in the project.** If your model has 200 sheets and you import 50 PDFs, the project shows 50 sheets.

## Work with more than one Revit model

One project can use several models, for example one for each building.

1. Open the other model in Revit and click **Open Sheet Canvas**.
2. In your project, click the model name in the bar at the bottom.
3. Click **Add to project**.

If a model was only renamed or moved, click **Same model, renamed** instead.

## Look after the project

- **Save often:** press **Ctrl+S**. Nothing is saved automatically. A ● on the tab means there are changes to save.
- **Move or back up:** copy the .ashc file. Everything is in it.
- **Share:** send the file, or put it on a network drive and work in it one person at a time.
- **Get the PDFs out:** see *Export all PDFs of a project*.

## What next?

- *How to manage issue sets and track drawing history*
- *How to compare two drawing sets*
