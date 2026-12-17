# CAPSTONE: WIPS — Work in Progress, One Stitch at a Time

**Purpose of WIPS:**

1. **Organize:** Project information.
2. **Track progress:** Work units (rows and rounds).
3. **Keep records:** Miscellaneous notes entered by the crafter about the project.

## Questions Asked

**1. What type of project are you making?**

Answer: Gifts for family, friends, or projects for the home or charity.

**2. What craft skill type are you using (knit or crochet)?**

Answer: Depending upon the project, it could be either crochet or knitting. Each project has its own name, skill type, and skill level.

Skill levels: Beginner, Easy, Intermediate, and Experienced.

Skill levels follow the Craft Yarn Council (CYC) terminology.

The term **Work Unit** describes rows and rounds.

**3. What information will be used to measure project progress?**

Answer: WIPS uses the following trackers:

- Cast-On checkbox to mark the start.
- Total Number of Work Units.
- Current Work Unit.

**4. How does WIPS calculate project progress?**

Answer: JavaScript calculates the remaining work units by subtracting the completed work units from the total work units. It also calculates the percentage of completion.

**5. How does WIPS know how much progress has been made?**

Answer: The user enters the total number of work units (rows or rounds) from the pattern directions and the current work unit. Each project has its own progress.

## Decomposition

**Inputs:**

- Project name: Each project has its own name.
- Skill Type: Knit or Crochet.
- Skill Level: Beginner, Easy, Intermediate, or Experienced.
- Cast-On checkbox.
- Work Unit dropdown (Rows or Rounds).
- Total Work Unit input.
- Current Work Unit input.
- Notes area.

One project record at a time.

**Steps:**

JavaScript performs the following steps:

1. Check whether Cast-On has been selected.
2. Get the Total Number of Work Units.
3. Get the Current Work Unit.
4. Calculate completed Work Units.
5. Calculate remaining Work Units.
6. Calculate the percentage of progress.
7. Display the results.

Some crochet and knit patterns use the word *rows*, while others use *rounds*. A Work Unit dropdown menu allows the user to select the appropriate label: Rows or Rounds.

WIPS uses the correct wording throughout the project tracker.

**Note:** The Project Name is used as the heading for the project details: Cast-On, Total Work Units, Current Work Unit, and Notes.

## Output

The results of Input + Steps = Output.

WIPS displays the work units completed, work units remaining, and percentage of completion. When a project reaches 100%, a congratulatory message and confetti effect are displayed.

## Test Cases

The progress calculations were tested using different values:

- 0 work units completed = 0% progress.
- 2 of 5 work units completed = 40% progress.
- 5 of 5 work units completed = 100% progress.

HTML was submitted to the validation website and passed validation. HTML and CSS were tested. JavaScript was tested using the browser Console and by checking the application's features.

## Pseudocode (Input + Steps = Output)

User enters the project information. Progress is calculated using the total number of work units (rows or rounds) from the pattern directions and the user's current work unit. The results are displayed.

- Receive the project information.
- Calculate completed work units, remaining work units, and percentage of progress.
- Display results.
- A Work Unit dropdown menu allows the user to select the appropriate label: Rows or Rounds.

## Project Management and Duplicate Prevention

WIPS allows users to manage saved projects.

- **Find:** Recall a saved project using its project name.
- **Edit:** Update an existing project's information without creating a duplicate.
- **Delete:** Remove a saved project.
- **Clear:** Clear the form without deleting saved project information.

Project information is saved in localStorage.
