let input = document.getElementsByTagName("input")[0];
let btn = document.querySelector("button");

btn.addEventListener("click", () => {
  if (btn.innerText === "Show") {
    input.type = "text";
    btn.innerText = "Hide";
  } else if (btn.innerText === "Hide") {
    input.type = "password";
    btn.innerText = "Show";
  }
});
