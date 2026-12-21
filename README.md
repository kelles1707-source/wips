# WIPS- Work In Progress, One Stitch at a Time. 

Helps crocheters and knitters organize their projects and track their progress. 

## Fiber artists often have several projects going at once and need the ability to digitally track all those projects and their progress.

The fiber community has a special day for unfinished projects called WIP Wednesday. As fiber artists, we often have multiple projects going at once.
Keeping track of them can mean dealing with lots of paper notes and digital downloads. This tracker helps us stay digitally organized, 
keep track of our progress, and stay on track to finish our projects.

## Open WIPS whenever a fiber artist is working on a crochet and/or knitting project and wants to record or check progress. 
## How to run it

You need nothing installed.

1. Open the [live page](https://kelles1707-source.github.io/wips/).
2. Enter your project's total pattern rows or rounds to track a project, or follow this example walkthrough:
   - Enter a **Project Name** (for example, `Cowboy Blanket`).
   - Select a **Skill Type** (for example, `Crochet`).
   - Select a **Skill Level** (for example, `Intermediate`).
   - Select **Rounds or Rows** for **Work Units** (for example, `Rows`).
   - Enter a number for **Total Work Units** (for example, `150`).
   - Enter a number for **Current Work Unit** (for example, `50`).
   - Tick the **Cast-On** checkbox. (When Cast-On is checked, it counts as one completed work unit toward the total number of rows or rounds.)
   - Click **SAVE**.
   - **Progress tracker: ** Shows your completed work units and percentage live as you enter your numbers and tick Cast-On.

Or click "Code", then "Download ZIP", unzip the folder, and open `index.html` in your browser.

## What it looks like when it works

```
Logic: 
Completed: 50 current work units + 1 for Cast-on Clicked= 51 rows
Remaining: 150 total units – 51 completed = 99 Rows 
Progress: (51/150) x 100 = 34.0%

```

## How I built it

- Written in JavaScript, HTML and CSS, first as a pen on CodePen, then kept here and published with GitHub Pages.
- The data is invented. WIPS sample data is made-up of test data and not real patterns. 
- I chose a knitting and crochet project tracker because building something I already know about
would help me relate to the project and better understand how coding works.
- AI use: My Code Coach helped me understand coding concepts, build my capstone, and test and debug my code. I reviewed, changed, or rejected suggestions when needed and made my own project decisions.

## What I would change next

- I would add the ability for users to upload their own knitting and crochet patterns.
- I would also explore adding an AI feature that could help users create their own patterns. 

## Files

- `index.html`: The page, which loads `style.css` and `script.js`
- `style.css`: The decorations that control how `index.html` looks.
- `script.js`: Holds the instructions and makes `index.html` interactive and functional.  
- `plan.md`: my capstone plan from the course
