export const renderProject = (data) => {
  //creation of the form
  const aside = document.querySelector(".todos-area");
  const form = document.createElement("form");
  const titleWrapper = document.createElement("div");
  const descriptionWrapper = document.createElement("div");
  const titleLabel = document.createElement("label");
  const titleInput = document.createElement("input");
  const descriptionLabel = document.createElement("label");
  const descriptionInput = document.createElement("input");
  const todosWrapper = document.createElement("div");

  // const todosList = data.todos;
  // todosList.forEach((item) => {
  //   const todo = document.createElement("div");
  //   todo.innerHTML =
  //   for (const key in item) console.log(key);
  // });

  // set attributes, text-contents, innerHTML's
  form.classList.add("todo-form");
  titleLabel.setAttribute("for", "title-name");
  titleInput.setAttribute("id", "title-name");
  descriptionLabel.setAttribute("for", "description-label");
  descriptionInput.setAttribute("id", "description-label");
  titleLabel.textContent = "Project Name:";
  titleInput.value = data.name;
  descriptionLabel.textContent = "Description:";
  descriptionInput.value = data.description;

  // append of nodes
  aside.appendChild(form);
  form.appendChild(titleWrapper);
  form.appendChild(descriptionWrapper);
  form.appendChild(todosWrapper);
  titleWrapper.appendChild(titleLabel);
  titleWrapper.appendChild(titleInput);
  descriptionWrapper.appendChild(descriptionLabel);
  descriptionWrapper.appendChild(descriptionInput);
};
