const CORRECT_PASSWORD = "August";

const unlockBtn = document.getElementById("unlockBtn");
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");
const passwordScreen = document.getElementById("passwordScreen");
const mainContent = document.getElementById("mainContent");
const heartBtn = document.getElementById("heartBtn");
const hiddenMessage = document.getElementById("hiddenMessage");
const revealCards = document.querySelectorAll(".reveal");

function unlockWebsite() {
  const enteredPassword = passwordInput.value.trim();

  if (enteredPassword.toLowerCase() === CORRECT_PASSWORD.toLowerCase()) {
    passwordScreen.classList.remove("active");
    passwordScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");
    passwordError.textContent = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
    startRevealObserver();
  } else {
    passwordError.textContent = "That password is not right, darling 🤍";
  }
}

unlockBtn.addEventListener("click", unlockWebsite);

passwordInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    unlockWebsite();
  }
});

heartBtn.addEventListener("click", function () {
  hiddenMessage.classList.toggle("show");
});

function startRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealCards.forEach((card) => {
    observer.observe(card);
  });
}