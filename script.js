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
const projectInformation = document.querySelector("#project-information");
const projectDetails = document.querySelector("#project-details");
const editProjectButton = document.querySelector("#edit-project");
const deleteProjectButton = document.querySelector("#delete-project");
const clearFormButton = document.querySelector("#clear-form");

const wips = [];
const savedWips = localStorage.getItem("wips");
if (savedWips) {
  wips.push(...JSON.parse(savedWips));
}
let projectToEdit = null;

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

    if (projectToEdit) {
      projectToEdit.project = project;
      projectToEdit.skill = skill;
      projectToEdit.level = level;
      projectToEdit.workunits = workunits;
      projectToEdit.caston = caston;
      projectToEdit.totalWorkUnits = totalWorkUnits;
      projectToEdit.currentWork = currentWork;
      projectToEdit.note = note;
      projectToEdit = null;
    } else {
      wips.push(projectData);
    }
    localStorage.setItem("wips", JSON.stringify(wips));
  }
});

findProjectButton.addEventListener("click", function (event) {
  const projectName = projectInput.value.trim();

  if (projectName === "") {
    alert("Enter Project Name");
    return;
  } else {
    for (const savedProject of wips) {
      if (savedProject.project === projectName) {
        projectDetails.textContent = savedProject.project;
        projectInformation.hidden = false;
        alert("Project name exists");
        return;
      }
    }
    alert("Project not found");
  }
});

editProjectButton.addEventListener("click", function (event) {
  const projectName = projectInput.value.trim();

  if (projectName === "") {
    alert("Enter Project Name");
    return;
  } else {
    for (const savedProject of wips) {
      if (savedProject.project === projectName) {
        projectToEdit = savedProject;
        projectInput.value = savedProject.project;
        skillType.value = savedProject.skill;
        skillLevel.value = savedProject.level;
        workUnits.value = savedProject.workunits;
        castOn.checked = savedProject.caston;
        totalWorkUnitsInput.value = savedProject.totalWorkUnits;
        currentWorkUnit.value = savedProject.currentWork;
        notes.value = savedProject.note;

        alert("Project loaded for editing");
        return;
      }
    }
    alert("Project not found");
  }
});

deleteProjectButton.addEventListener("click", function (event) {
  const projectName = projectInput.value.trim();
  if (projectName === "") {
    alert("Enter Project Name");
    return;
  }
  for (const savedProject of wips) {
    if (savedProject.project === projectName) {
      if (confirm("Are you sure you want to delete this project?")) {
        for (const projectToDelete of [...wips]) {
          if (projectToDelete.project === projectName) {
            wips.splice(wips.indexOf(projectToDelete), 1);
          }
        }
        localStorage.setItem("wips", JSON.stringify(wips));

        projectInput.value = "";
        skillType.selectedIndex = 0;
        skillLevel.selectedIndex = 0;
        workUnits.selectedIndex = 0;
        castOn.checked = false;
        totalWorkUnitsInput.value = "";
        currentWorkUnit.value = "";
        notes.value = "";

        projectToEdit = null;
        projectInformation.hidden = true;

        alert("Project Deleted!");
      }
      return;
    }
  }
  alert("Project not found");
});

clearFormButton.addEventListener("click", function () {
  addForm.reset();
  projectToEdit = null;
  projectInformation.hidden = true;
});
