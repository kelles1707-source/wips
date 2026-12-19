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
// Cast-On counts as 1 completed unit toward total progress when checked.
// Clicking EDIT opens a dedicated Edit View screen with a read-only project name.
// SAVE stores new projects on the main screen; SUBMIT saves updates on the Edit View.
// Status messages confirm when a project is saved, updated, or deleted.
// Preserved FIND, DELETE, CLEAR, localStorage, progress tracking,
// validation, and confetti.
// Added button to view saved projects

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
const submitButton = addForm.querySelector('button[type="submit"]');
const editView = document.querySelector("#edit-view");
const editProjectName = document.querySelector("#edit-project-name");
const editSkillType = document.querySelector("#edit-skill-type");
const editSkillLevel = document.querySelector("#edit-skill-level");
const editWorkUnits = document.querySelector("#edit-work-units");
const editCastOn = document.querySelector("#edit-cast-on");
const editTotalWorkUnitsInput = document.querySelector(
  "#edit-total-work-units"
);
const editCurrentWorkUnit = document.querySelector("#edit-current-work-unit");
const editNotes = document.querySelector("#edit-notes");
const editReport = document.querySelector("#edit-report");
const editSummary = document.querySelector("#edit-summary");
const backBtn = document.querySelector("#back-btn");
const editDeleteBtn = document.querySelector("#edit-delete-btn");
const statusMessage = document.querySelector("#status-message");
const editProgressStats = document.querySelector("#edit-progress-stats");
const editYarnTrack = document.querySelector("#edit-yarn-track");
const editYarnStrandFill = document.querySelector("#edit-yarn-strand-fill");
const editYarnBallMarker = document.querySelector("#edit-yarn-ball-marker");
const viewProjectsBtn = document.querySelector("#view-projects-btn");
const closeProjectsBtn = document.querySelector("#close-projects-btn");
const projectsListSection = document.querySelector("#projects-list-section");
const projectsList = document.querySelector("#projects-list");
const noProjectsMsg = document.querySelector("#no-projects-msg");

const wips = [];
const savedWips = localStorage.getItem("wips");
if (savedWips) {
  wips.push(...JSON.parse(savedWips));
}
let projectToEdit = null;
submitButton.textContent = "SAVE";

function updateYarnProgress() {
  const total = Math.max(0, Number(totalWorkUnitsInput.value) || 0);
  const current = Math.max(0, Number(currentWorkUnit.value) || 0);
  let completed = 0;
  if (total > 0) {
    if (castOn.checked) {
      completed = current === total ? total : Math.min(current + 1, total - 1);
    } else {
      completed = Math.min(current, total - 1);
    }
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

function updateEditYarnProgress() {
  const total = Math.max(0, Number(editTotalWorkUnitsInput.value) || 0);
  const current = Math.max(0, Number(editCurrentWorkUnit.value) || 0);

  let completed = 0;
  if (total > 0) {
    if (editCastOn.checked) {
      completed = current === total ? total : Math.min(current + 1, total - 1);
    } else {
      completed = Math.min(current, total - 1);
    }
  }

  const rawUnit = editWorkUnits.value.trim();
  const unitLabel = rawUnit
    ? rawUnit.charAt(0).toUpperCase() + rawUnit.slice(1)
    : "Units";

  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  const ballScale = Math.max(0.55, 1 - (percent / 100) * 0.45);
  const rotationDeg = percent * 5.4;

  editProgressStats.textContent = `${completed} / ${total} ${unitLabel} (${percent}%)`;
  editYarnTrack.setAttribute("aria-valuenow", percent);
  editYarnStrandFill.style.width = `${percent}%`;
  editYarnBallMarker.style.left = `${percent}%`;
  editYarnBallMarker.style.transform = `translate(-50%, -50%) rotate(${rotationDeg}deg) scale(${ballScale})`;
}

editTotalWorkUnitsInput.addEventListener("input", updateEditYarnProgress);
editCurrentWorkUnit.addEventListener("input", updateEditYarnProgress);
editWorkUnits.addEventListener("change", updateEditYarnProgress);
editCastOn.addEventListener("change", updateEditYarnProgress);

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
      ? currentWork === totalWorkUnits
        ? totalWorkUnits
        : Math.min(currentWork + 1, totalWorkUnits - 1)
      : Math.min(currentWork, totalWorkUnits - 1);
    const remainingWorkUnits = totalWorkUnits - completedWorkUnits;
    const percentageComplete = (completedWorkUnits / totalWorkUnits) * 100;

    reportList.innerHTML = `
  <li>Completed: ${completedWorkUnits} ${workunits}</li>
  <li>Remaining: ${remainingWorkUnits} ${workunits}</li>
  <li>Progress: ${percentageComplete.toFixed(1)}%</li>
`;
    if (percentageComplete === 100) {
      statusMessage.textContent =
        "Project saved! Congratulations! You completed your project!";
      launchConfetti();
    } else {
      statusMessage.textContent = "Project saved!";
    }

    summary.textContent = "";
    window.scrollTo({ top: 0, behavior: "smooth" });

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

        editProjectName.value = savedProject.project;
        editSkillType.value = savedProject.skill;
        editSkillLevel.value = savedProject.level;
        editWorkUnits.value = savedProject.workunits;

        editCastOn.checked = savedProject.caston;
        editTotalWorkUnitsInput.value = savedProject.totalWorkUnits;
        editCurrentWorkUnit.value = savedProject.currentWork;
        editNotes.value = savedProject.note;
        const completedWorkUnits = savedProject.caston
          ? savedProject.currentWork === savedProject.totalWorkUnits
            ? savedProject.totalWorkUnits
            : Math.min(
                savedProject.currentWork + 1,
                savedProject.totalWorkUnits - 1
              )
          : Math.min(savedProject.currentWork, savedProject.totalWorkUnits - 1);
        const remainingWorkUnits =
          savedProject.totalWorkUnits - completedWorkUnits;
        const percentageComplete =
          savedProject.totalWorkUnits > 0
            ? (completedWorkUnits / savedProject.totalWorkUnits) * 100
            : 0;

        editReport.innerHTML = `
  <li>Completed: ${completedWorkUnits} ${savedProject.workunits}</li>
  <li>Remaining: ${remainingWorkUnits} ${savedProject.workunits}</li>
  <li>Progress: ${percentageComplete.toFixed(1)}%</li>
`;

        editSummary.textContent = "";
        statusMessage.textContent = "";
        updateEditYarnProgress();
        addForm.hidden = true;
        editView.hidden = false;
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
        exitEditView();
        statusMessage.textContent = "Project deleted!";
        window.scrollTo({ top: 0, behavior: "smooth" });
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
  statusMessage.textContent = "";
  updateYarnProgress();
});

function exitEditView() {
  projectToEdit = null;
  editView.hidden = true;
  addForm.hidden = false;
  addForm.reset();
  projectInformation.hidden = true;
  reportList.innerHTML = "";
  summary.textContent = "";
  editReport.innerHTML = "";
  editSummary.textContent = "";
  statusMessage.textContent = "";
  updateYarnProgress();
}

backBtn.addEventListener("click", function () {
  exitEditView();
});

editView.addEventListener("submit", function (event) {
  event.preventDefault();
  if (!projectToEdit) return;
  const skill = editSkillType.value.trim();
  const level = editSkillLevel.value.trim();
  const workunits = editWorkUnits.value.trim();
  const caston = editCastOn.checked;
  const totalWorkUnits = Number(editTotalWorkUnitsInput.value);
  const currentWork = Number(editCurrentWorkUnit.value);
  const note = editNotes.value.trim();
  if (totalWorkUnits <= 0) {
    alert("Complete Project Details");
    return;
  } else if (currentWork < 0) {
    alert("Current Work Unit cannot be negative");
    return;
  } else if (currentWork > totalWorkUnits) {
    alert("Current Work Unit cannot exceed Total Work Units");
    return;
  }

  const completedWorkUnits = caston
    ? currentWork === totalWorkUnits
      ? totalWorkUnits
      : Math.min(currentWork + 1, totalWorkUnits - 1)
    : Math.min(currentWork, totalWorkUnits - 1);
  const remainingWorkUnits = totalWorkUnits - completedWorkUnits;
  const percentageComplete = (completedWorkUnits / totalWorkUnits) * 100;
  editReport.innerHTML = `
  <li>Completed: ${completedWorkUnits} ${workunits}</li>
  <li>Remaining: ${remainingWorkUnits} ${workunits}</li>
  <li>Progress: ${percentageComplete.toFixed(1)}%</li>
`;

  if (percentageComplete === 100) {
    statusMessage.textContent =
      "Project updated! Congratulations! You completed your project!";
    launchConfetti();
  } else {
    statusMessage.textContent = "Project updated!";
  }
  editSummary.textContent = "";
  updateEditYarnProgress();
  window.scrollTo({ top: 0, behavior: "smooth" });
  projectToEdit.skill = skill;
  projectToEdit.level = level;
  projectToEdit.workunits = workunits;
  projectToEdit.caston = caston;
  projectToEdit.totalWorkUnits = totalWorkUnits;
  projectToEdit.currentWork = currentWork;
  projectToEdit.note = note;
  localStorage.setItem("wips", JSON.stringify(wips));
});

editDeleteBtn.addEventListener("click", function () {
  if (!projectToEdit) return;
  if (confirm("Are you sure you want to delete this project?")) {
    const index = wips.indexOf(projectToEdit);
    if (index > -1) {
      wips.splice(index, 1);
    }
    localStorage.setItem("wips", JSON.stringify(wips));
    exitEditView();
    statusMessage.textContent = "Project deleted!";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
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

function addProjectItem(savedProject) {
  const item = document.createElement("li");
  item.textContent = `${savedProject.project} (${savedProject.currentWork} / ${savedProject.totalWorkUnits} ${savedProject.workunits})`;

  item.addEventListener("click", function () {
    projectInput.value = savedProject.project;
    projectInformation.hidden = true;
    projectsListSection.hidden = true;
  });

  projectsList.append(item);
}

function showProjects() {
  projectsList.innerHTML = "";
  noProjectsMsg.hidden = wips.length > 0;

  for (const savedProject of wips) {
    addProjectItem(savedProject);
  }

  projectsListSection.hidden = false;
}

viewProjectsBtn.addEventListener("click", showProjects);
closeProjectsBtn.addEventListener("click", function () {
  projectsListSection.hidden = true;
});


