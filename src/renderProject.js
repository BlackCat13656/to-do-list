import { updateProject, addTodo, updateTodo, deleteTodo } from "./project.js";

import { hamburgerMenuBtn } from "./hamburgerMenuBtn.js";

export const renderProject = (data) => {
  const aside = document.querySelector(".todos-area");

  aside.innerHTML = "";

  const form = document.createElement("form");

  const titleWrapper = document.createElement("div");
  const descriptionWrapper = document.createElement("div");
  const todosWrapper = document.createElement("div");

  const titleLabel = document.createElement("label");
  const titleInput = document.createElement("input");

  const hamburgerBtn = document.createElement("button");

  const descriptionLabel = document.createElement("label");
  const descriptionInput = document.createElement("textarea");

  const libraryBtn = document.createElement("button");
  const addTodoBtn = document.createElement("button");

  const todosHeading = document.createElement("div");

  // Form attributes
  form.classList.add("todo-form");

  // Project title
  titleWrapper.id = "title-wrapper";

  titleLabel.textContent = "Project Name";
  titleLabel.htmlFor = "title-name";

  titleInput.id = "title-name";
  titleInput.type = "text";
  titleInput.value = data.name;

  // Hamburger button
  hamburgerBtn.type = "button";
  hamburgerBtn.classList.add("menu-btn");
  hamburgerBtn.innerHTML = `<i class="fa-solid fa-bars"></i>`;

  // Project description
  descriptionWrapper.id = "description-wrapper";

  descriptionLabel.textContent = "Description";
  descriptionLabel.htmlFor = "description-label";

  descriptionInput.id = "description-label";
  descriptionInput.value = data.description || "";
  descriptionInput.rows = 3;

  // Todos wrapper
  todosWrapper.id = "todos-wrapper";

  // Project library button
  libraryBtn.type = "button";
  libraryBtn.classList.add("projects-btn");
  libraryBtn.textContent = "Project Library";

  // Add todo button
  addTodoBtn.type = "button";
  addTodoBtn.id = "add-todo-btn";
  addTodoBtn.textContent = "+ Add Todo";

  todosHeading.classList.add("todos-heading");
  todosHeading.innerHTML = "<h2>My Todos</h2>";

  todosHeading.appendChild(addTodoBtn);

  // Append project elements
  aside.appendChild(libraryBtn);
  aside.appendChild(form);

  form.append(titleWrapper, descriptionWrapper, todosWrapper);

  titleWrapper.append(titleLabel, titleInput, hamburgerBtn);

  descriptionWrapper.append(descriptionLabel, descriptionInput);

  todosWrapper.appendChild(todosHeading);

  // Save project title
  titleInput.addEventListener("change", () => {
    updateProject(data.id, {
      name: titleInput.value,
    });
  });

  // Save project description
  descriptionInput.addEventListener("change", () => {
    updateProject(data.id, {
      description: descriptionInput.value,
    });
  });

  // Render todos
  const renderTodos = () => {
    // Remove previous todo elements
    todosWrapper.querySelectorAll(".todo-item").forEach((item) => {
      item.remove();
    });

    data.todos.forEach((todo) => {
      const todoItem = document.createElement("div");

      todoItem.classList.add("todo-item");
      todoItem.dataset.id = todo.id;

      todoItem.classList.add(`priority-${todo.priority}`);

      if (todo.completed) {
        todoItem.classList.add("completed");
      }

      // Todo title
      const todoTitle = document.createElement("div");
      const todoTitleLabel = document.createElement("label");
      const todoTitleInput = document.createElement("input");

      todoTitle.classList.add("todo-title");

      todoTitleLabel.textContent = "Title";
      todoTitleInput.type = "text";
      todoTitleInput.placeholder = "...";
      todoTitleInput.value = todo.title;

      // Todo description
      const todoDescription = document.createElement("div");
      const todoDescriptionLabel = document.createElement("label");
      const todoDescriptionInput = document.createElement("textarea");

      todoDescription.classList.add("todo-description");

      todoDescriptionLabel.textContent = "Description";
      todoDescriptionInput.placeholder = "...";
      todoDescriptionInput.value = todo.description;
      todoDescriptionInput.rows = 2;

      // Due date
      const todoDueDate = document.createElement("div");
      const todoDueDateLabel = document.createElement("label");
      const todoDueDateInput = document.createElement("input");

      todoDueDate.classList.add("todo-due-date");

      todoDueDateLabel.textContent = "Due Date";
      todoDueDateInput.type = "date";
      todoDueDateInput.value = todo.dueDate;

      // Priority
      const todoPriority = document.createElement("div");
      const todoPriorityLabel = document.createElement("label");
      const todoPriorityInput = document.createElement("select");

      todoPriority.classList.add("todo-priority");

      todoPriorityLabel.textContent = "Priority";

      ["low", "medium", "high"].forEach((level) => {
        const option = document.createElement("option");

        option.value = level;
        option.textContent = level;

        todoPriorityInput.appendChild(option);
      });

      todoPriorityInput.value = todo.priority;

      // Completed checkbox
      const completedWrapper = document.createElement("div");
      const completedLabel = document.createElement("label");
      const completedInput = document.createElement("input");

      completedWrapper.classList.add("todo-completed");

      completedInput.type = "checkbox";
      completedInput.checked = todo.completed;

      completedLabel.textContent = "Completed";

      completedLabel.prepend(completedInput);

      // Delete button
      const deleteBtn = document.createElement("button");

      deleteBtn.type = "button";
      deleteBtn.classList.add("delete-todo-btn");
      deleteBtn.textContent = "Delete Todo";

      // Append todo elements
      todoTitle.append(todoTitleLabel, todoTitleInput);

      todoDescription.append(todoDescriptionLabel, todoDescriptionInput);

      todoDueDate.append(todoDueDateLabel, todoDueDateInput);

      todoPriority.append(todoPriorityLabel, todoPriorityInput);

      completedWrapper.append(completedLabel);

      todoItem.append(
        completedWrapper,
        todoTitle,
        todoDescription,
        todoDueDate,
        todoPriority,
        deleteBtn,
      );

      // Update todo fields
      todoTitleInput.addEventListener("change", () => {
        updateTodo(data.id, todo.id, {
          title: todoTitleInput.value,
        });
      });

      todoDescriptionInput.addEventListener("change", () => {
        updateTodo(data.id, todo.id, {
          description: todoDescriptionInput.value,
        });
      });

      todoDueDateInput.addEventListener("change", () => {
        updateTodo(data.id, todo.id, {
          dueDate: todoDueDateInput.value,
        });
      });

      todoPriorityInput.addEventListener("change", () => {
        updateTodo(data.id, todo.id, {
          priority: todoPriorityInput.value,
        });

        todoItem.classList.remove(
          "priority-low",
          "priority-medium",
          "priority-high",
        );

        todoItem.classList.add(`priority-${todoPriorityInput.value}`);
      });

      // Update completed status
      completedInput.addEventListener("change", () => {
        updateTodo(data.id, todo.id, {
          completed: completedInput.checked,
        });

        todoItem.classList.toggle("completed", completedInput.checked);
      });

      // Delete todo
      deleteBtn.addEventListener("click", () => {
        deleteTodo(data.id, todo.id);

        renderProject(data);
      });

      todosWrapper.appendChild(todoItem);
    });
  };

  renderTodos();

  // Add new todo
  addTodoBtn.addEventListener("click", () => {
    addTodo(data.id);

    renderProject(data);
  });

  // Initialize hamburger button
  hamburgerMenuBtn();
};
