function moveSlightly(elm) {
  const moveRange = 80; // 🔹 short distance (px)

  const currentX = elm.offsetLeft;
  const currentY = elm.offsetTop;

  const randomX = currentX + (Math.random() * moveRange * 2 - moveRange);
  const randomY = currentY + (Math.random() * moveRange * 2 - moveRange);

  const maxX = window.innerWidth - elm.offsetWidth;
  const maxY = window.innerHeight - elm.offsetHeight;

  elm.style.position = "fixed";
  elm.style.left = Math.max(0, Math.min(randomX, maxX)) + "px";
  elm.style.top = Math.max(0, Math.min(randomY, maxY)) + "px";

  // small shake
  elm.classList.add("shake");
  setTimeout(() => elm.classList.remove("shake"), 200);
}

const btn = document.querySelector("#move-random");

/* Desktop */
btn.addEventListener("mouseover", () => {
  moveSlightly(btn);
});

/* Mobile */
btn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveSlightly(btn);
});

/* Safety */
btn.addEventListener("click", (e) => {
  e.preventDefault();
  moveSlightly(btn);
});
