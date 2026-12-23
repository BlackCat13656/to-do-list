export const hamburgerMenuBtn = () => {
  const menuBtn = document.querySelector(".menu-btn");

  menuBtn.addEventListener("click", () => {
    const descriptionWrapper = document.querySelector("#description-wrapper");
    const todosWrapper = document.querySelector("#todos-wrapper");

    descriptionWrapper.classList.toggle("hidden");
    todosWrapper.classList.toggle("hidden");
  });
};
