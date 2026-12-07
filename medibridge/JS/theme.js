
/* =========================================
   MEDIBRIDGE
   LIGHT AND DARK MODE
========================================= */


// 1. SELECT THE THEME BUTTON

const themeToggle = document.querySelector(".theme-toggle");


// 2. GET THE SAVED THEME

const savedTheme = localStorage.getItem("medibridge-theme");


// 3. APPLY THE SAVED THEME

if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
}


// 4. UPDATE THE BUTTON APPEARANCE

function updateThemeButton() {

    const currentTheme = document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
        themeToggle.innerHTML = "<span>☀</span>";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeToggle.innerHTML = "<span>☾</span>";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }

}


// 5. INITIALISE THE BUTTON

if (themeToggle) {
    updateThemeButton();


// 6. LISTEN FOR BUTTON CLICKS

    themeToggle.addEventListener("click", function () {

        const currentTheme = document.documentElement.getAttribute("data-theme");

        if (currentTheme === "dark") {

            document.documentElement.removeAttribute("data-theme");

            localStorage.setItem("medibridge-theme", "light");

        } else {

            document.documentElement.setAttribute("data-theme", "dark");

            localStorage.setItem("medibridge-theme", "dark");

        }

        updateThemeButton();

    });

}
