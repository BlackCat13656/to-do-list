export const projectLibrary = () => {
  const projectsBtn = document.querySelector(".projects-btn");

  projectsBtn.addEventListener("click", (event) => {
    event.preventDefault();
    console.log("Clicked Projects Button");
  });
};
