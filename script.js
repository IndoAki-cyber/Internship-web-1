const themeSwitch = document.getElementById("themeSwitch");
const switchArrow = document.getElementById("switchArrow");
const switchLabel = document.getElementById("switchLabel");
const profilePicture = document.getElementById("profilePicture");

function updateThemeControls(isDark) {
  switchArrow.textContent = isDark ? "←" : "→";
  switchLabel.textContent = isDark ? "Light Mode" : "Dark Mode";

  themeSwitch.setAttribute("aria-pressed", String(isDark));
  themeSwitch.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
}

function changeProfilePicture(isDark) {
  const nextImage = isDark ? "profile-dark.jpg" : "profile-light.jpg";

  profilePicture.classList.add("changing");

  window.setTimeout(() => {
    profilePicture.src = nextImage;

    // Restore the picture after the new file has loaded.
    profilePicture.onload = () => {
      profilePicture.classList.remove("changing");
    };

    profilePicture.onerror = () => {
      profilePicture.classList.remove("changing");
    };
  }, 160);
}

function setTheme(isDark, save = true) {
  // CSS crossfades the two blurred background images behind the card.
  document.body.classList.toggle("dark-theme", isDark);
  document.body.classList.toggle("light-theme", !isDark);

  changeProfilePicture(isDark);
  updateThemeControls(isDark);

  if (save) {
    localStorage.setItem(
      "durwank-profile-theme",
      isDark ? "dark" : "light"
    );
  }
}

themeSwitch.addEventListener("click", () => {
  const isCurrentlyDark = document.body.classList.contains("dark-theme");
  setTheme(!isCurrentlyDark);
});

// Restore the last selected theme. Light mode is the default.
const savedTheme = localStorage.getItem("durwank-profile-theme");
setTheme(savedTheme === "dark", false);
