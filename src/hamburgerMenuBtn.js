export const hamburgerMenuBtn = () => {
  const menuBtn = document.querySelector(".menu-btn");

  const descriptionWrapper = document.querySelector("#description-wrapper");

  const todosWrapper = document.querySelector("#todos-wrapper");

  if (!menuBtn || !descriptionWrapper || !todosWrapper) return;

  menuBtn.addEventListener("click", () => {
    descriptionWrapper.classList.toggle("hidden");
    todosWrapper.classList.toggle("hidden");
  });
};
