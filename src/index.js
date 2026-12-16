import "./style.css";
import { newProject } from "./newProject.js";
import { projects } from "./projects.js";
import { clock } from "./clock.js";

// a List is a project that consists of one or many todo items.
// a list can be created with a name and a short description.
// Both of their content can be renamed or adjusted.

// Todos ITEMS minimum characteristics - title, description, dueDate, priority.
// (optional to include notes or a checklist)

// The User Interface should:
// view all the projects
// view all todos in each project with their functionality and color change on priority
// delete a todo

// save data in localStorage

clock();
newProject();
projects();
