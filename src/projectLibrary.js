import { getProjects, getProject, deleteProject } from "./project.js";

import { renderProject } from "./renderProject.js";

export const projectLibrary = () => {
  const main = document.querySelector("main");
  const aside = document.querySelector(".todos-area");
  const landingPage = document.querySelector(".landing-page");

  main.addEventListener("click", (event) => {
    // Open project library
    if (event.target.closest(".projects-btn")) {
      event.preventDefault();

      landingPage.classList.remove("active");
      landingPage.classList.add("hidden");

      renderLibrary();
    }

    // Open selected project
    const openBtn = event.target.closest(".open-project-btn");

    if (openBtn) {
      const project = getProject(openBtn.dataset.id);

      if (project) {
        renderProject(project);
      }
    }

    // Delete selected project
    const deleteBtn = event.target.closest(".delete-project-btn");

    if (deleteBtn) {
      const confirmed = confirm("Delete this project?");

      if (!confirmed) return;

      deleteProject(deleteBtn.dataset.id);

      renderLibrary();
    }

    // Return to landing page
    if (event.target.closest(".home-btn")) {
      aside.innerHTML = "";

      landingPage.classList.remove("hidden");
      landingPage.classList.add("active");
    }
  });

  // Render project library
  const renderLibrary = () => {
    aside.innerHTML = "";

    const projects = getProjects();

    const libraryWrapper = document.createElement("div");

    libraryWrapper.classList.add("library-wrapper");

    libraryWrapper.innerHTML = `
      <div class="library-header">

        <h2>Project Library</h2>

        <button class="home-btn" type="button">
          Home
        </button>

      </div>

      <div class="project-list"></div>

    `;

    const projectList = libraryWrapper.querySelector(".project-list");

    if (projects.length === 0) {
      projectList.textContent = "No projects created yet.";
    }

    projects.forEach((project) => {
      const projectCard = document.createElement("div");

      projectCard.classList.add("project-card");

      const title = document.createElement("h3");
      title.textContent = project.name;

      const description = document.createElement("p");
      description.textContent = project.description || "No description.";

      const todoCount = document.createElement("p");
      todoCount.textContent = `${project.todos.length} todos`;

      const openBtn = document.createElement("button");
      openBtn.classList.add("open-project-btn");
      openBtn.dataset.id = project.id;
      openBtn.textContent = "Open Project";

      const deleteBtn = document.createElement("button");
      deleteBtn.classList.add("delete-project-btn");
      deleteBtn.dataset.id = project.id;
      deleteBtn.textContent = "Delete Project";

      projectCard.append(title, description, todoCount, openBtn, deleteBtn);

      projectList.appendChild(projectCard);
    });

    aside.appendChild(libraryWrapper);
  };
};
