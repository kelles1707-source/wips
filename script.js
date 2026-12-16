// WIPS stands for Work in Progress, One Stitch at a Time.
// WIPS helps fiber artists track their crochet and knit projects.
// Project information includes the project name, skill type, and skill level.
// Work Units identify whether the pattern uses rows or rounds.
// Users enter Cast-On status, total work units, and current work unit.
// Notes allow users to save additional information about each project.
// Users can add, find, edit, and delete saved projects.
// Project information is saved in localStorage.
// JavaScript calculates completed work units, remaining work units, and percentage of progress.
// Input validation prevents invalid work unit entries.
// A blank Current Work Unit is treated as zero.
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
const editProjectButton = document.querySelector("#edit-project");
const deleteProjectButton = document.querySelector("#delete-project");
const clearFormButton = document.querySelector("#clear-form");
const summary = document.querySelector("#summary");
const progressStats = document.querySelector("#progress-stats");
const yarnTrack = document.querySelector("#yarn-track");
const yarnStrandFill = document.querySelector("#yarn-strand-fill");
const yarnBallMarker = document.querySelector("#yarn-ball-marker");

const wips = [];
const savedWips = localStorage.getItem("wips");
if (savedWips) {
  wips.push(...JSON.parse(savedWips));
}
let projectToEdit = null;

function updateYarnProgress() {
  const total = Math.max(0, Number(totalWorkUnitsInput.value) || 0);
  const current = Math.max(0, Number(currentWorkUnit.value) || 0);

  let completed = 0;
  if (total > 0) {
    completed = castOn.checked
      ? Math.min(current + 1, total)
      : Math.min(current, total - 1);
  }

  const rawUnit = workUnits.value.trim();
  const unitLabel = rawUnit
    ? rawUnit.charAt(0).toUpperCase() + rawUnit.slice(1)
    : "Units";

  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  const ballScale = Math.max(0.55, 1 - (percent / 100) * 0.45);
  const rotationDeg = percent * 5.4;

  progressStats.textContent = `${completed} / ${total} ${unitLabel} (${percent}%)`;
  yarnTrack.setAttribute("aria-valuenow", percent);
  yarnStrandFill.style.width = `${percent}%`;
  yarnBallMarker.style.left = `${percent}%`;
  yarnBallMarker.style.transform = `translate(-50%, -50%) rotate(${rotationDeg}deg) scale(${ballScale})`;
}

totalWorkUnitsInput.addEventListener("input", updateYarnProgress);
currentWorkUnit.addEventListener("input", updateYarnProgress);
workUnits.addEventListener("change", updateYarnProgress);
castOn.addEventListener("change", function () {
  updateYarnProgress();
});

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

    if (totalWorkUnits <= 0) {
      alert("Complete Project Details");
      return;
    } else if (currentWork < 0) {
      alert("Current Work Unit cannot be negative");
      return;
    } else if (currentWork > totalWorkUnits) {
      alert("Current Work Unit cannot exceed Total Work Units");
      return;
    } else {
      console.log("Numbers are valid. Ready to calculate progress.");
    }

    const completedWorkUnits = caston
      ? Math.min(currentWork + 1, totalWorkUnits)
      : Math.min(currentWork, totalWorkUnits - 1);
    const remainingWorkUnits = totalWorkUnits - completedWorkUnits;
    const percentageComplete = (completedWorkUnits / totalWorkUnits) * 100;

    reportList.innerHTML = `
  <li>Completed: ${completedWorkUnits} ${workunits}</li>
  <li>Remaining: ${remainingWorkUnits} ${workunits}</li>
  <li>Progress: ${percentageComplete.toFixed(1)}%</li>
`;
    if (percentageComplete === 100) {
      summary.textContent = "Congratulations! You completed your project!";
      launchConfetti();
    } else {
      summary.textContent = "";
    }

    updateYarnProgress();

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
        updateYarnProgress();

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
        updateYarnProgress();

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
  reportList.innerHTML = "";
  summary.textContent = "";
  updateYarnProgress();
});

function launchConfetti() {
  const confettiContainer = document.querySelector("#confetti-container");
  confettiContainer.innerHTML = "";

  const colors = ["#6e847b", "#3d574b", "#e5b96f", "#d98c75", "#fbfaf6"];

  for (let i = 0; i < 300; i++) {
    const piece = document.createElement("div");
    piece.style.position = "absolute";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.top = "-10px";
    piece.style.width = "8px";
    piece.style.height = "12px";
    piece.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    const duration = Math.random() * 2 + 2.5;
    const delay = Math.random() * 3.5;
    piece.style.animation = `confetti-fall ${duration}s linear ${delay}s forwards`;

    confettiContainer.appendChild(piece);
  }
}
