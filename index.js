const drumButtons = document.querySelectorAll(".drum");

/* ---------------- Multi-Touch + Click ---------------- */
drumButtons.forEach((button) => {
  const key = button.innerHTML.toLowerCase();

  // Pointer events support mouse + touch + pen
  button.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    makeSound(key);
    buttonAnimation(key);
  });
});

/* ---------------- Keyboard Support ---------------- */
document.addEventListener("keydown", (event) => {
  makeSound(event.key.toLowerCase());
  buttonAnimation(event.key.toLowerCase());
});

/* ---------------- Sound Logic ---------------- */
function makeSound(key) {
  let sound;

  switch (key) {
    case "w":
      sound = "sounds/tom-1.mp3";
      break;
    case "a":
      sound = "sounds/tom-2.mp3";
      break;
    case "s":
      sound = "sounds/tom-3.mp3";
      break;
    case "d":
      sound = "sounds/tom-4.mp3";
      break;
    case "j":
      sound = "sounds/snare.mp3";
      break;
    case "k":
      sound = "sounds/crash.mp3";
      break;
    case "l":
      sound = "sounds/kick-bass.mp3";
      break;
    default:
      return;
  }

  const audio = new Audio(sound);
  audio.currentTime = 0;
  audio.play();
}

/* ---------------- Animation ---------------- */
function buttonAnimation(key) {
  const activeButton = document.querySelector("." + key);
  if (!activeButton) return;

  activeButton.classList.add("pressed");
  setTimeout(() => {
    activeButton.classList.remove("pressed");
  }, 100);
}