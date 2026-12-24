import { createProject } from "./project.js";
import { renderProject } from "./renderProject.js";

export const projectForm = () => {
  const main = document.querySelector("main");
  const landingPage = document.querySelector(".landing-page");
  const aside = document.querySelector(".todos-area");

  // Listen for Create Project button
  main.addEventListener("click", (event) => {
    if (!event.target.closest(".new-project-btn")) return;

    event.preventDefault();

    landingPage.classList.remove("active");
    landingPage.classList.add("hidden");

    aside.innerHTML = "";

    // Create form dynamically
    const form = document.createElement("form");

    form.classList.add("project-form");

    form.innerHTML = `
      <label for="project">Name of Project</label>

      <input
        type="text"
        id="project"
        name="name"
        placeholder="Shopping List..."
        required
      />

      <label for="todos">Number of todos to start?</label>

      <select name="todos" id="todos">
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>

      <label for="description">Add a description</label>

      <textarea
        name="description"
        id="description"
        placeholder="..."
        rows="6"
      ></textarea>

      <button type="submit">Submit</button>

      <button type="button" class="cancel-btn">
        Cancel
      </button>
    `;

    aside.appendChild(form);
  });

  // Handle form submission
  main.addEventListener("submit", (event) => {
    if (!event.target.matches(".project-form")) return;

    event.preventDefault();

    const formData = new FormData(event.target);

    const data = Object.fromEntries(formData.entries());

    if (!data.name.trim()) {
      alert("Please enter a project name.");
      return;
    }

    const projectData = createProject(data);

    renderProject(projectData);
  });

  // Cancel project creation
  main.addEventListener("click", (event) => {
    if (!event.target.closest(".cancel-btn")) return;

    aside.innerHTML = "";

    landingPage.classList.remove("hidden");
    landingPage.classList.add("active");
  });
};
