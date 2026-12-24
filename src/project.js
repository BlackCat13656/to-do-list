const STORAGE_KEY = "taskTrackerProjects";

let projects = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Save projects
const saveProjects = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
};

// Create project
export const createProject = (data) => {
  const { name, todos, description } = data;

  const todoList = Array.from({ length: Number(todos) }, () => ({
    id: crypto.randomUUID(),
    title: "",
    description: "",
    dueDate: "",
    priority: "low",
    completed: false,
  }));

  const dataObj = {
    name,
    id: crypto.randomUUID(),
    todos: todoList,
    description,
  };

  projects.push(dataObj);

  saveProjects();

  return dataObj;
};

// Get all projects
export const getProjects = () => {
  return projects;
};

// Get one project
export const getProject = (id) => {
  return projects.find((project) => project.id === id);
};

// Update project
export const updateProject = (id, data) => {
  const project = getProject(id);

  if (!project) return;

  Object.assign(project, data);

  saveProjects();
};

// Add todo
export const addTodo = (projectId) => {
  const project = getProject(projectId);

  if (!project) return;

  const todo = {
    id: crypto.randomUUID(),
    title: "",
    description: "",
    dueDate: "",
    priority: "low",
    completed: false,
  };

  project.todos.push(todo);

  saveProjects();

  return todo;
};

// Update todo
export const updateTodo = (projectId, todoId, data) => {
  const project = getProject(projectId);

  if (!project) return;

  const todo = project.todos.find((item) => item.id === todoId);

  if (!todo) return;

  Object.assign(todo, data);

  saveProjects();
};

// Delete todo
export const deleteTodo = (projectId, todoId) => {
  const project = getProject(projectId);

  if (!project) return;

  project.todos = project.todos.filter((item) => item.id !== todoId);

  saveProjects();
};

// Delete project
export const deleteProject = (id) => {
  projects = projects.filter((project) => project.id !== id);

  saveProjects();
};
