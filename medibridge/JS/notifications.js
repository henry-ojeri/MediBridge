
// =========================================
// MEDIBRIDGE
// NOTIFICATIONS JAVASCRIPT
// =========================================


// 1. SELECT HTML ELEMENTS

const notificationList = document.getElementById("notification-list");

const filterTabs = document.querySelectorAll(".notification-tab");

const markAllReadButton = document.getElementById("mark-all-read");

const clearNotificationsButton = document.getElementById("clear-notifications");

const totalNotifications = document.getElementById("total-notifications");

const unreadNotifications = document.getElementById("unread-notifications");

const emptyNotifications = document.getElementById("empty-notifications");


// 2. STORE THE CURRENT FILTER

let currentFilter = "all";


// 3. GET THE SELECTED LANGUAGE

function getNotificationTranslation(key) {

    const selectedLanguage =
        localStorage.getItem("mediBridgeLanguage") || "en";

    const translations =
        mediBridgeTranslations[selectedLanguage] ||
        mediBridgeTranslations.en;

    return translations[key] || mediBridgeTranslations.en[key] || key;

}


// 4. UPDATE NOTIFICATION COUNTERS

function updateNotificationCounts() {

    const remainingNotifications =
        notificationList.querySelectorAll(".notification-item");

    const unreadItems =
        notificationList.querySelectorAll(
            '.notification-item[data-status="unread"]'
        );

    totalNotifications.textContent = remainingNotifications.length;

    unreadNotifications.textContent = unreadItems.length;

}


// 5. FILTER NOTIFICATIONS

function filterNotifications(filter) {

    currentFilter = filter;

    const items =
        notificationList.querySelectorAll(".notification-item");

    items.forEach(function (item) {

        const status = item.dataset.status;

        if (filter === "all") {

            item.style.display = "flex";

        } else if (filter === status) {

            item.style.display = "flex";

        } else {

            item.style.display = "none";

        }

    });

    updateEmptyState();

}


// 6. UPDATE EMPTY STATE

function updateEmptyState() {

    const items =
        notificationList.querySelectorAll(".notification-item");

    let visibleCount = 0;

    items.forEach(function (item) {

        if (item.style.display !== "none") {

            visibleCount++;

        }

    });

    if (visibleCount === 0) {

        emptyNotifications.hidden = false;

    } else {

        emptyNotifications.hidden = true;

    }

}


// 7. MARK ONE NOTIFICATION AS READ

function markNotificationAsRead(notification) {

    notification.dataset.status = "read";

    notification.classList.remove("unread");

    notification.classList.add("read");

    const unreadIndicator =
        notification.querySelector(".unread-indicator");

    if (unreadIndicator) {

        unreadIndicator.remove();

    }

    const markReadButton =
        notification.querySelector(".mark-read-button");

    if (markReadButton) {

        markReadButton.remove();

    }

    updateNotificationCounts();

    filterNotifications(currentFilter);

}


// 8. HANDLE INDIVIDUAL MARK AS READ BUTTONS

notificationList.addEventListener("click", function (event) {

    const button = event.target.closest(".mark-read-button");

    if (!button) {

        return;

    }

    const notification =
        button.closest(".notification-item");

    if (notification) {

        markNotificationAsRead(notification);

    }

});


// 9. HANDLE NOTIFICATION FILTER BUTTONS

filterTabs.forEach(function (tab) {

    tab.addEventListener("click", function () {

        filterTabs.forEach(function (filterTab) {

            filterTab.classList.remove("active");

        });

        tab.classList.add("active");

        filterNotifications(tab.dataset.filter);

    });

});


// 10. MARK ALL NOTIFICATIONS AS READ

markAllReadButton.addEventListener("click", function () {

    const unreadItems =
        notificationList.querySelectorAll(
            '.notification-item[data-status="unread"]'
        );

    unreadItems.forEach(function (notification) {

        markNotificationAsRead(notification);

    });

    updateNotificationCounts();

    filterNotifications(currentFilter);

});


// 11. CLEAR ALL NOTIFICATIONS

clearNotificationsButton.addEventListener("click", function () {

    const confirmClear = window.confirm(
        getNotificationTranslation("notificationsClearConfirmation")
    );

    if (!confirmClear) {

        return;

    }

    const items =
        notificationList.querySelectorAll(".notification-item");

    items.forEach(function (item) {

        item.remove();

    });

    updateNotificationCounts();

    updateEmptyState();

});


// 12. SET INITIAL NOTIFICATION COUNTS

updateNotificationCounts();

filterNotifications("all");
