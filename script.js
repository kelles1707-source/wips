// WIPS stands for Work in Progress, One Stitch at a Time.
// WIPS helps fiber artists track their crochet and knit projects.
// Project information includes project name, skill type, and skill level.
// Work Unit identifies whether the pattern uses rows or rounds.
// The user enters Cast-On, total work units, and current work unit.
// Notes allow the user to record reminders about the project.
// JavaScript calculates completed work units, remaining work units,
// and percentage of progress.
// The results are displayed to the user.

const projectInput = document.querySelector("#project");
const reportList = document.querySelector("#report");
const skillType = document.querySelector("#skill-type");
const skillLevel = document.querySelector("#skill-level");
const workUnits = document.querySelector("#work-units");
const castOn = document.querySelector("#cast-on");
const totalWorkUnitsInput = document.querySelector("#total-work-units");
const currentWorkUnit = document.querySelector("#current-work-unit");
const notes = document.querySelector("#notes");
const addForm = document.querySelector("#add-form");
const findProjectButton = document.querySelector("#find-project");

const wips = [];
const savedWips = localStorage.getItem("wips");
if (savedWips) {
  wips.push(...JSON.parse(savedWips));
}

addForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const project = projectInput.value.trim();
  if (project === "") {
    alert("Enter Project Name");
    return;
  } else {
    const skill = skillType.value.trim();
    const level = skillLevel.value.trim();
    const workunits = workUnits.value.trim();
    const caston = castOn.checked;
    const totalWorkUnits = Number(totalWorkUnitsInput.value);
    const currentWork = Number(currentWorkUnit.value);
    const note = notes.value.trim();
    const projectData = {
      project,
      skill,
      level,
      workunits,
      caston,
      totalWorkUnits,
      currentWork,
      note
    };
    wips.push(projectData);
    localStorage.setItem("wips", JSON.stringify(wips));
  }
});

findProjectButton.addEventListener("click", function (event) {
  const projectName = projectInput.value.trim();

  if (projectName === "") {
    alert("enter Project Name");
    return;
  } else {
    for (const savedProject of wips) {
      if (savedProject.project === projectName) {
        alert("Project name exists");
        return;
      }
    }
    alert("Project not found");
  }
});
