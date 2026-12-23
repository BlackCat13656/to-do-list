export const renderProject = (data) => {
  //creation of the form
  const aside = document.querySelector(".todos-area");
  const form = document.createElement("form");
  const titleWrapper = document.createElement("div");
  const descriptionWrapper = document.createElement("div");
  const titleLabel = document.createElement("label");
  const titleInput = document.createElement("input");
  const hamburgerBtn = document.createElement("button");
  const descriptionLabel = document.createElement("label");
  const descriptionInput = document.createElement("input");
  const todosWrapper = document.createElement("div");
  const todosList = data.todos;

  //title, description, dueDate, priority
  todosList.forEach((item, index) => {
    const todoItem = document.createElement("div");
    todoItem.setAttribute("id", `todo-${index}`);
    todoItem.classList.add("todo-item");

    //todo title element
    const todoTitle = document.createElement("div");
    const todoTitleLabel = document.createElement("label");
    const todoTitleInput = document.createElement("input");
    todoTitle.classList.add("todo-title");
    todoTitleLabel.textContent = "title";
    todoTitleInput.setAttribute("placeholder", "...");
    todoTitleLabel.setAttribute("for", `todo-title-${index}`);
    todoTitleInput.setAttribute("id", `todo-title-${index}`);
    todoTitleInput.setAttribute("name", "title");
    todoTitle.appendChild(todoTitleLabel);
    todoTitle.appendChild(todoTitleInput);

    // todo description element
    const todoDescription = document.createElement("div");
    const todoDescriptionLabel = document.createElement("label");
    const todoDescriptionInput = document.createElement("input");
    todoDescription.classList.add("todo-description");
    todoDescriptionLabel.textContent = "description";
    todoDescriptionInput.setAttribute("placeholder", "...");
    todoDescriptionLabel.setAttribute("for", `todo-description-${index}`);
    todoDescriptionInput.setAttribute("id", `todo-description-${index}`);
    todoDescriptionInput.setAttribute("name", "description");
    todoDescription.appendChild(todoDescriptionLabel);
    todoDescription.appendChild(todoDescriptionInput);

    // todo due date element
    const todoDueDate = document.createElement("div");
    const todoDueDateLabel = document.createElement("label");
    const todoDueDateInput = document.createElement("input");
    todoDueDate.classList.add("todo-due-date");
    todoDueDateLabel.textContent = "due date";
    todoDueDateLabel.setAttribute("for", `todo-due-date-${index}`);
    todoDueDateInput.setAttribute("id", `todo-due-date-${index}`);
    todoDueDateInput.setAttribute("name", "dueDate");
    todoDueDateInput.setAttribute("type", "date");
    todoDueDate.appendChild(todoDueDateLabel);
    todoDueDate.appendChild(todoDueDateInput);

    // todo priority element
    const todoPriority = document.createElement("div");
    const todoPriorityLabel = document.createElement("label");
    const todoPriorityInput = document.createElement("select");
    todoPriority.classList.add("todo-priority");
    todoPriorityLabel.textContent = "priority";
    todoPriorityLabel.setAttribute("for", `todo-priority-${index}`);
    todoPriorityInput.setAttribute("id", `todo-priority-${index}`);
    todoPriorityInput.setAttribute("name", "priority");
    ["low", "medium", "high"].forEach((level) => {
      const option = document.createElement("option");
      option.value = level;
      option.textContent = level;
      todoPriorityInput.appendChild(option);
    });
    todoPriority.appendChild(todoPriorityLabel);
    todoPriority.appendChild(todoPriorityInput);

    // append todo elements to todoItem div
    todoItem.appendChild(todoTitle);
    todoItem.appendChild(todoDescription);
    todoItem.appendChild(todoDueDate);
    todoItem.appendChild(todoPriority);
    todosWrapper.appendChild(todoItem);
  });

  // set attributes, text-contents, innerHTML's
  form.classList.add("todo-form");
  titleWrapper.setAttribute("id", "title-wrapper");
  hamburgerBtn.innerHTML = `<i class="fa-solid fa-bars"></i>`;
  hamburgerBtn.classList.add("menu-btn");
  hamburgerBtn.setAttribute("type", "button");
  descriptionWrapper.setAttribute("id", "description-wrapper");
  titleLabel.setAttribute("for", "title-name");
  titleInput.setAttribute("id", "title-name");
  descriptionLabel.setAttribute("for", "description-label");
  descriptionInput.setAttribute("id", "description-label");
  titleLabel.textContent = "Project Name";
  titleInput.value = data.name;
  descriptionLabel.textContent = "Description";
  descriptionInput.value = data.description;
  todosWrapper.setAttribute("id", "todos-wrapper");

  // append the form elements
  aside.appendChild(form);
  form.appendChild(titleWrapper);
  form.appendChild(descriptionWrapper);
  form.appendChild(todosWrapper);
  titleWrapper.appendChild(titleLabel);
  titleWrapper.appendChild(titleInput);
  titleWrapper.appendChild(hamburgerBtn);
  descriptionWrapper.appendChild(descriptionLabel);
  descriptionWrapper.appendChild(descriptionInput);
};
