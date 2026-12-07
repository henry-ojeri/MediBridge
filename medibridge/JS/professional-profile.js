
/* =========================================
   MEDIBRIDGE
   PROFESSIONAL PROFILE PAGE
========================================= */

(function () {

    /* =========================================
       1. PROFESSIONAL DEMO DATA
    ========================================= */

    const professionals = {

        daniel: {
            name: "Dr. Daniel Okafor",
            specialty: "profileDanielSpecialty",
            image: "images/docexam.jpg",
            rating: "4.9",
            location: "Lagos, Nigeria",
            fee: "₦12,000",

            services: [
                "profileOnlineConsultations",
                "profileHomeVisits",
                "profileGeneralHealthcare"
            ],

            description: "profileDanielDescription",

            serviceDetails: [
                "profileGeneralHealthConsultations",
                "profileBasicHealthAssessments",
                "profileHomeHealthcareVisits",
                "profileGeneralMedicalGuidance"
            ],

            availability: [
                "profileAvailableToday",
                "profileAvailableThisWeek"
            ]
        },

        amaka: {
            name: "Amaka Nwosu",
            specialty: "profileRegisteredNurse",
            image: "images/nurse.jpg",
            rating: "4.8",
            location: "Ikeja, Lagos",
            fee: "₦8,000",

            services: [
                "profileHomeVisits",
                "profileNursingCare"
            ],

            description: "profileAmakaDescription",

            serviceDetails: [
                "profileHomeNursingCare",
                "profileBasicPatientMonitoring",
                "profileRoutineCareSupport",
                "profileGeneralNursingAssistance"
            ],

            availability: [
                "profileAvailableThisWeek"
            ]
        },

        esther: {
            name: "Dr. Esther Obi",
            specialty: "profilePaediatrician",
            image: "images/femaledoc.jpg",
            rating: "4.9",
            location: "Yaba, Lagos",
            fee: "₦15,000",

            services: [
                "profileOnlineConsultations",
                "profileHomeVisits",
                "profileChildHealthcare"
            ],

            description: "profileEstherDescription",

            serviceDetails: [
                "profileGeneralPaediatricConsultations",
                "profileChildHealthAssessments",
                "profileChildhoodWellnessGuidance",
                "profileHomeHealthcareVisits"
            ],

            availability: [
                "profileAvailableToday",
                "profileAvailableThisWeek"
            ]
        },

        michael: {
            name: "Dr. Michael Eze",
            specialty: "profileCardiologist",
            image: "images/doctor.jpg",
            rating: "4.7",
            location: "Victoria Island, Lagos",
            fee: "₦20,000",

            services: [
                "profileOnlineConsultations",
                "profileCardiovascularCare"
            ],

            description: "profileMichaelDescription",

            serviceDetails: [
                "profileCardiovascularConsultations",
                "profileHeartHealthGuidance",
                "profileCardiovascularRiskDiscussions",
                "profileFollowUpGuidance"
            ],

            availability: [
                "profileAvailableThisWeek"
            ]
        },

        grace: {
            name: "Grace Adeyemi",
            specialty: "profileHomeHealthcareNurse",
            image: "images/professional.jpg",
            rating: "4.8",
            location: "Surulere, Lagos",
            fee: "₦9,000",

            services: [
                "profileHomeVisits",
                "profileNursingCare",
                "profilePatientSupport"
            ],

            description: "profileGraceDescription",

            serviceDetails: [
                "profileHomeNursingAssistance",
                "profileBasicPatientMonitoring",
                "profileRoutinePatientSupport",
                "profileGeneralNursingCare"
            ],

            availability: [
                "profileAvailableToday",
                "profileAvailableThisWeek"
            ]
        }

    };


    /* =========================================
       2. GET PROFILE ELEMENTS
    ========================================= */

    const profileName = document.getElementById("profile-name");
    const profileSpecialty = document.getElementById("profile-specialty");
    const profileImage = document.getElementById("profile-image");

    const profileRating = document.getElementById("profile-rating");
    const profileLocation = document.getElementById("profile-location");

    const profileServices = document.getElementById("profile-services");
    const profileDescription = document.getElementById("profile-description");

    const profileServicesList = document.getElementById("profile-services-list");
    const profileAvailability = document.getElementById("profile-availability");

    const profileFee = document.getElementById("profile-fee");


    /* =========================================
       3. GET PROFESSIONAL ID FROM URL
    ========================================= */

    const urlParameters = new URLSearchParams(window.location.search);

    const professionalId = urlParameters.get("id");


    /* =========================================
       4. GET TRANSLATION TEXT
    ========================================= */

    function getProfileTranslation(key, language) {

        if (typeof mediBridgeTranslations === "undefined") {
            return key;
        }

        const translations =
            mediBridgeTranslations[language] || mediBridgeTranslations.en;

        return translations[key] ||
            mediBridgeTranslations.en[key] ||
            key;

    }


    /* =========================================
       5. DISPLAY PROFILE INFORMATION
    ========================================= */

    function displayProfessionalProfile(language) {

        const professional = professionals[professionalId];


        // CHECK WHETHER PROFILE EXISTS

        if (!professional) {

            profileName.textContent =
                getProfileTranslation("profileNotFoundTitle", language);

            profileSpecialty.textContent =
                getProfileTranslation("profileNotFoundDescription", language);

            profileImage.style.display = "none";

            profileRating.textContent = "";
            profileLocation.textContent = "";

            profileServices.innerHTML = "";

            profileDescription.textContent =
                getProfileTranslation("profileNotFoundBody", language);

            profileServicesList.innerHTML = "";

            profileAvailability.textContent =
                getProfileTranslation("profileNoAvailability", language);

            profileFee.textContent =
                getProfileTranslation("profileUnavailable", language);

            return;

        }


        /* ========================================
           6. DISPLAY BASIC INFORMATION
        ======================================== */

        profileImage.style.display = "block";

        profileName.textContent = professional.name;

        profileSpecialty.textContent =
            getProfileTranslation(professional.specialty, language);

        profileImage.src = professional.image;

        profileImage.alt = professional.name;

        profileRating.textContent =
            "★ " + professional.rating + " (" +
            getProfileTranslation("profileDemoRating", language) + ")";

        profileLocation.textContent = professional.location;

        profileDescription.textContent =
            getProfileTranslation(professional.description, language);

        profileFee.textContent = professional.fee;


        /* ========================================
           7. DISPLAY PROFESSIONAL SERVICES
        ======================================== */

        profileServices.innerHTML = "";

        professional.services.forEach(function (service) {

            const serviceTag = document.createElement("span");

            serviceTag.textContent =
                getProfileTranslation(service, language);

            profileServices.appendChild(serviceTag);

        });


        /* ========================================
           8. DISPLAY SERVICE DETAILS
        ======================================== */

        profileServicesList.innerHTML = "";

        professional.serviceDetails.forEach(function (service) {

            const listItem = document.createElement("li");

            listItem.textContent =
                getProfileTranslation(service, language);

            profileServicesList.appendChild(listItem);

        });


        /* ========================================
           9. DISPLAY AVAILABILITY
        ======================================== */

        profileAvailability.innerHTML = "";

        professional.availability.forEach(function (day) {

            const availabilityItem = document.createElement("p");

            availabilityItem.textContent =
                getProfileTranslation(day, language);

            profileAvailability.appendChild(availabilityItem);

        });

    }


    /* =========================================
       10. LOAD SELECTED PROFILE
    ========================================= */

    const profileLanguageSwitcher =
        document.getElementById("language-switcher");

    const savedLanguage =
        localStorage.getItem("mediBridgeLanguage") || "en";

    displayProfessionalProfile(savedLanguage);


    /* =========================================
       11. UPDATE PROFILE WHEN LANGUAGE CHANGES
    ========================================= */

    if (profileLanguageSwitcher) {

        profileLanguageSwitcher.value = savedLanguage;

        profileLanguageSwitcher.addEventListener("change", function () {

            displayProfessionalProfile(profileLanguageSwitcher.value);

        });

    }


    /* =========================================
       12. UPDATE PAGE TITLE
    ========================================= */

    if (professionals[professionalId]) {

        document.title =
            professionals[professionalId].name + " | MediBridge";

    } else {

        document.title = "Professional Not Found | MediBridge";

    }

})();
