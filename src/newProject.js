export const newProject = function () {
  const newProjectBtn = document.querySelector(".new-project-btn");
  const projectsArea = document.querySelector(".landing-page");

  newProjectBtn.addEventListener("click", () => {
    projectsArea.classList.remove("active");
    projectsArea.innerHTML = `<div class="new-projects-area">
  <form class="project-form">
    <label for="project">Name of Project</label>
    <input
      type="text"
      id="project"
      name="project"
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

    <textarea
      name="description"
      id="description"
      placeholder="Add description..."
      rows="6"
      cols="25"
    ></textarea>

    <button type="submit">Submit</button>
  </form>
</div>`;
  });
};
