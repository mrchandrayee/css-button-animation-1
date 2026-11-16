// Button effects are CSS-driven.
// On touch devices, tapping a button briefly focuses its hover treatment.
const demos = document.querySelectorAll(".demo");

demos.forEach((demo) => {
  demo.addEventListener("click", () => {
    demo.focus();
  });
});
