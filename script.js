// WIPS stands for Work in Progress, One Stitch at a Time.
// WIPS helps fiber artists track their crochet and knit projects.
// Project information includes project name, skill type, and skill level.
// Work Unit identifies whether the pattern uses rows or rounds.
// The user enters Cast-On, total work units, and current work unit.
// Notes allow the user to record reminders about the project.
// JavaScript calculates completed work units, remaining work units,
// and percentage of progress.
// The results are displayed to the user.

const wips = [];
const savedWips = localStorage.getItem("wips");
if (savedWips) {
  wips.push(...JSON.parse(savedWips));
}
const projectInput = document.querySelector("#project");

const skillType = document.querySelector("#skill-type");

const skillLevel= document.querySelector("#skill-level");

const workUnits=document.querySelector("#work-units");

const castOn=document.querySelector("#cast-on");

const totalworkUnits=document.querySelector("#total-work-units");

const currentworkUnit=document.querySelector("#current-work-unit");

const notes=document.querySelector("#notes");

const addForm = document.querySelector("#add-form");
 
 addForm.addEventListener("submit", function (event) { 
 event.preventDefault();
const project =  projectInput.value.trim();
   if (project === "") {alert("Enter Project Name"); return;
} 
   else {
const skill = skillType.value.trim();
const level = skillLevel.value.trim();
const workunits = workUnits.value.trim();
const caston = castOn.checked;
const totalworkunits = Number(totalworkUnits.value);
const currentwork = Number(currentworkUnit.value);
const note = notes.value.trim();
     const projectData = {
  project,
  skill,
  level,
  workunits,
  caston,
  totalworkunits,
  currentwork,
  note
};
  wips.push(projectData); 
     localStorage.setItem("wips", JSON.stringify(wips));
 }
   
});
