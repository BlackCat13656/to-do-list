import { createProject } from "./project.js";
import { renderProject } from "./renderProject.js";
import { hamburgerMenuBtn } from "./hamburgerMenuBtn.js";

export const projectForm = () => {
  const newProjectBtn = document.querySelector(".new-project-btn");
  const projectsArea = document.querySelector("main");
  const landingPage = document.querySelector(".landing-page");

  newProjectBtn.addEventListener("click", (event) => {
    event.preventDefault();
    landingPage.classList.remove("active");
    landingPage.classList.add("hidden");

    // creates form dynamically
    const form = document.createElement("form");
    form.classList.add("project-form");
    form.innerHTML = `<label for="project">Name of Project</label>
    <input
      type="text"
      id="project"
      name="name"
      placeholder="Shopping List..."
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
      cols="25"
    ></textarea>

    <button type="submit">Submit</button>`;

    projectsArea.prepend(form);

    // gets form data at submit
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      // gets form data
      const formData = new FormData(event.target);

      // converts data to an object
      const data = Object.fromEntries(formData.entries());

      // Project data with the number amouunt of todos
      const projectData = createProject(data);

      renderProject(projectData);
      hamburgerMenuBtn();

      // event.target.reset();

      form.innerHTML = `<button type="button" class="projects-btn">Projects</button>`;
    });
  });
};
