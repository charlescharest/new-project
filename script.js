const button = document.querySelector("#actionButton");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  message.textContent = "You're ready to start building!";
});
