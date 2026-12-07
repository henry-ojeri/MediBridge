// =========================================
// MEDIBRIDGE
// APPOINTMENT BOOKING JAVASCRIPT
// =========================================


// 1. SELECT HTML ELEMENTS

const bookingForm = document.getElementById("booking-form");

const professional = document.getElementById("professional");

const consultationType = document.getElementById("consultation-type");

const appointmentDate = document.getElementById("appointment-date");

const appointmentTime = document.getElementById("appointment-time");

const patientPhone = document.getElementById("patient-phone");

const homeAddress = document.getElementById("home-address");

const homeAddressGroup = document.getElementById("home-address-group");

const appointmentReason = document.getElementById("appointment-reason");

const bookingMessage = document.getElementById("booking-message");


// 2. GET TRANSLATIONS FOR THE SELECTED LANGUAGE

function getBookingTranslation(key) {

    const selectedLanguage =
        localStorage.getItem("mediBridgeLanguage") || "en";

    const languageTranslations =
        mediBridgeTranslations[selectedLanguage] || mediBridgeTranslations.en;

    return languageTranslations[key] || mediBridgeTranslations.en[key] || key;

}


// 3. SET MINIMUM APPOINTMENT DATE

const today = new Date();

const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

appointmentDate.min = localToday;


// 4. SHOW OR HIDE HOME ADDRESS

function updateHomeAddress() {

    if (consultationType.value === "Home Visit") {

        homeAddressGroup.style.display = "block";

        homeAddress.required = true;

    } else {

        homeAddressGroup.style.display = "none";

        homeAddress.required = false;

        homeAddress.value = "";

    }

}

consultationType.addEventListener("change", updateHomeAddress);


// Hide the home address field when the page first loads.

updateHomeAddress();


// 5. DISPLAY BOOKING MESSAGES

function showBookingMessage(message, type) {

    bookingMessage.textContent = message;

    bookingMessage.className = "booking-message " + type;

}


// 6. HANDLE BOOKING FORM SUBMISSION

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // Get the selected form values

    const selectedProfessional =
        professional.options[professional.selectedIndex].textContent.trim();

    const selectedConsultation =
        consultationType.options[consultationType.selectedIndex].textContent.trim();

    const selectedDate = appointmentDate.value;

    const selectedTime = appointmentTime.value;

    const phoneNumber = patientPhone.value.trim();

    const selectedAddress = homeAddress.value.trim();


    // Check for a past appointment date

    if (selectedDate < localToday) {

        showBookingMessage(
            getBookingTranslation("bookingDateError"),
            "error"
        );

        appointmentDate.focus();

        return;

    }


    // Check home visit address

    if (
        consultationType.value === "Home Visit" &&
        selectedAddress === ""
    ) {

        showBookingMessage(
            getBookingTranslation("bookingAddressError"),
            "error"
        );

        homeAddress.focus();

        return;

    }


    // Check phone number

    if (phoneNumber.length < 7) {

        showBookingMessage(
            getBookingTranslation("bookingPhoneError"),
            "error"
        );

        patientPhone.focus();

        return;

    }


    // Display the demo booking confirmation

    showBookingMessage(
        getBookingTranslation("bookingSuccess") + " " +
        getBookingTranslation("bookingProfessionalLabel") + ": " +
        selectedProfessional + ". " +
        getBookingTranslation("bookingConsultationLabel") + ": " +
        selectedConsultation + ". " +
        getBookingTranslation("bookingDateLabel") + ": " +
        selectedDate + ". " +
        getBookingTranslation("bookingTimeLabel") + ": " +
        selectedTime + ". " +
        getBookingTranslation("bookingDemoConfirmation"),
        "success"
    );


    // Reset the form

    bookingForm.reset();

    updateHomeAddress();

});