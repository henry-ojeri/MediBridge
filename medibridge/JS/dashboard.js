
// =========================================
// MEDIBRIDGE
// PATIENT DASHBOARD JAVASCRIPT
// =========================================


// 1. SELECT DASHBOARD NAVIGATION LINKS

const dashboardLinks = document.querySelectorAll(
    ".dashboard-navigation a"
);


// 2. HANDLE DASHBOARD NAVIGATION

dashboardLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        // Remove active class from all links

        dashboardLinks.forEach(function (navLink) {
            navLink.classList.remove("active");
        });

        // Add active class to the clicked link

        link.classList.add("active");

    });

});


// 3. HANDLE DEMO LOGOUT

const logoutButton = document.querySelector(".logout-button");

if (logoutButton) {

    logoutButton.addEventListener("click", function (event) {

        event.preventDefault();

        // Get the currently selected language

        const selectedLanguage =
            localStorage.getItem("mediBridgeLanguage") || "en";

        // Get the logout confirmation in that language

        const confirmation =
            mediBridgeTranslations[selectedLanguage]?.dashboardLogoutConfirm ||
            mediBridgeTranslations.en.dashboardLogoutConfirm;

        const confirmLogout = window.confirm(confirmation);

        if (confirmLogout) {
            window.location.href = "login.html";
        }

    });

}
