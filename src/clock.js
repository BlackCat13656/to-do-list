export const clock = () => {
  // const timeDisplay = document.querySelector(".date-and-time");
  const timeDisplay = document.querySelector(".time");
  const dateDisplay = document.querySelector(".date");

  function updateTime() {
    const now = new Date();
    const dateText = now.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    const time = now.toLocaleTimeString();

    // timeDisplay.textContent = `${dateText}  ${time}`;
    timeDisplay.textContent = time;
    dateDisplay.textContent = dateText;
  }

  updateTime();
  setInterval(updateTime, 1000);
};
