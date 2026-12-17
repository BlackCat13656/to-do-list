export const createProject = (data) => {
  const { name, todos, description } = data;

  const todoList = Array.from({ length: Number(todos) }, () => ({
    title: "",
    description: "",
    dueDate: "",
    priority: "",
  }));

  return {
    name,
    todos: todoList,
    description,
  };
};
