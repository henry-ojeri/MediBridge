
/* =========================================
   MEDIBRIDGE
   PROFESSIONAL DIRECTORY JAVASCRIPT
========================================= */


/* =========================================
   1. SELECT HTML ELEMENTS
========================================= */

const searchForm = document.querySelector(".professional-search");

const searchInput = document.querySelector("#professional-search");

const professionSelect = document.querySelector("#profession");

const locationInput = document.querySelector("#location");

const sortSelect = document.querySelector("#sort-professionals");

const professionalList = document.querySelector(".professionals-list");

const professionalCards = Array.from(
    document.querySelectorAll(".directory-card")
);

const resultsCount = document.querySelector(".results-count");

const resultsText = document.querySelector(".results-toolbar strong");

const clearFiltersButton =
    document.querySelector(".clear-filters") ||
    document.querySelector(".filter-heading a");


/* =========================================
   2. SELECT FILTER CHECKBOXES
========================================= */

const careTypeFilters = document.querySelectorAll(
    'input[name="care-type"]'
);

const availabilityFilters = document.querySelectorAll(
    'input[name="availability"]'
);

const specialtyFilters = document.querySelectorAll(
    'input[name="specialty"]'
);

const feeFilters = document.querySelectorAll(
    'input[name="fee"]'
);


/* =========================================
   3. CREATE NO-RESULTS MESSAGE
========================================= */

const noResultsMessage = document.createElement("p");

noResultsMessage.className = "no-results-message";

noResultsMessage.textContent =
    "No healthcare professionals match your search. Try changing your search or filters.";

noResultsMessage.style.display = "none";

professionalList.after(noResultsMessage);


/* =========================================
   4. GET PROFESSIONAL FEE
========================================= */

function getProfessionalFee(card) {

    const feeElement = card.querySelector(".professional-fee strong");

    if (!feeElement) {
        return 0;
    }

    const fee = feeElement.textContent.replace(/[^\d]/g, "");

    return Number(fee);
}


/* =========================================
   5. GET PROFESSIONAL RATING
========================================= */

function getProfessionalRating(card) {

    const ratingElement = card.querySelector(".professional-meta span");

    if (!ratingElement) {
        return 0;
    }

    const rating = ratingElement.textContent.match(/\d+(\.\d+)?/);

    return rating ? Number(rating[0]) : 0;
}


/* =========================================
   6. GET SELECTED CHECKBOX VALUES
========================================= */

function getSelectedValues(filters) {

    return Array.from(filters)
        .filter(function (checkbox) {
            return checkbox.checked;
        })
        .map(function (checkbox) {
            return checkbox.value;
        });

}


/* =========================================
   7. CHECK PROFESSION
========================================= */

function matchesProfession(card, selectedProfession) {

    if (!selectedProfession) {
        return true;
    }

    const specialty = card.querySelector(
        ".professional-specialty"
    );

    if (!specialty) {
        return false;
    }

    const specialtyText = specialty.textContent.toLowerCase();

    if (selectedProfession === "doctor") {
        return (
            specialtyText.includes("general practitioner") ||
            specialtyText.includes("doctor")
        );
    }

    if (selectedProfession === "nurse") {
        return specialtyText.includes("nurse");
    }

    if (selectedProfession === "specialist") {
        return (
            specialtyText.includes("paediatrician") ||
            specialtyText.includes("cardiologist")
        );
    }

    if (selectedProfession === "therapist") {
        return specialtyText.includes("therapist");
    }

    return true;
}


/* =========================================
   8. CHECK CARE TYPE
========================================= */

function matchesCareType(card, selectedCareTypes) {

    if (selectedCareTypes.length === 0) {
        return true;
    }

    const services = card.querySelector(".professional-services");

    if (!services) {
        return false;
    }

    const servicesText = services.textContent.toLowerCase();

    return selectedCareTypes.some(function (type) {

        if (type === "online") {
            return servicesText.includes("online");
        }

        if (type === "home") {
            return servicesText.includes("home");
        }

        if (type === "both") {
            return (
                servicesText.includes("online") &&
                servicesText.includes("home")
            );
        }

        return false;

    });
}


/* =========================================
   9. CHECK AVAILABILITY
========================================= */

function matchesAvailability(card, selectedAvailability) {

    if (selectedAvailability.length === 0) {
        return true;
    }

    const availability = card.dataset.availability || "";

    const availableDays = availability.split(/\s+/);

    return selectedAvailability.some(function (day) {
        return availableDays.includes(day);
    });

}


/* =========================================
   10. CHECK SPECIALTY
========================================= */

function matchesSpecialty(card, selectedSpecialties) {

    if (selectedSpecialties.length === 0) {
        return true;
    }

    const specialty = card.querySelector(
        ".professional-specialty"
    );

    if (!specialty) {
        return false;
    }

    const specialtyText = specialty.textContent.toLowerCase();

    return selectedSpecialties.some(function (type) {

        if (type === "general") {
            return specialtyText.includes("general practitioner");
        }

        if (type === "paediatrics") {
            return specialtyText.includes("paediatrician");
        }

        if (type === "nursing") {
            return specialtyText.includes("nurse");
        }

        if (type === "cardiology") {
            return specialtyText.includes("cardiologist");
        }

        return false;

    });

}


/* =========================================
   11. CHECK FEE
========================================= */

function matchesFee(card, selectedFees) {

    if (selectedFees.length === 0) {
        return true;
    }

    const fee = getProfessionalFee(card);

    return selectedFees.some(function (category) {

        if (category === "low") {
            return fee < 10000;
        }

        if (category === "medium") {
            return fee >= 10000 && fee < 15000;
        }

        if (category === "high") {
            return fee >= 15000;
        }

        return false;

    });

}


/* =========================================
   12. SORT PROFESSIONALS
========================================= */

function sortProfessionals() {

    const sortValue = sortSelect.value;

    const sortedCards = [...professionalCards];

    if (sortValue === "rating") {

        sortedCards.sort(function (a, b) {
            return getProfessionalRating(b) -
                getProfessionalRating(a);
        });

    }

    else if (sortValue === "price-low") {

        sortedCards.sort(function (a, b) {
            return getProfessionalFee(a) -
                getProfessionalFee(b);
        });

    }

    else if (sortValue === "price-high") {

        sortedCards.sort(function (a, b) {
            return getProfessionalFee(b) -
                getProfessionalFee(a);
        });

    }

    /* Recommended keeps the original HTML order. */

    sortedCards.forEach(function (card) {
        professionalList.appendChild(card);
    });

}


/* =========================================
   13. FILTER PROFESSIONALS
========================================= */

function filterProfessionals() {

    const keyword = searchInput.value.trim().toLowerCase();

    const selectedProfession = professionSelect.value;

    const location = locationInput.value.trim().toLowerCase();

    const selectedCareTypes = getSelectedValues(careTypeFilters);

    const selectedAvailability = getSelectedValues(
        availabilityFilters
    );

    const selectedSpecialties = getSelectedValues(
        specialtyFilters
    );

    const selectedFees = getSelectedValues(feeFilters);


    let visibleCount = 0;


    professionalCards.forEach(function (card) {

        const cardText = card.textContent.toLowerCase();

        const matchesKeyword = cardText.includes(keyword);

        const matchesLocation = cardText.includes(location);

        const professionMatch = matchesProfession(
            card,
            selectedProfession
        );

        const careTypeMatch = matchesCareType(
            card,
            selectedCareTypes
        );

        const availabilityMatch = matchesAvailability(
            card,
            selectedAvailability
        );

        const specialtyMatch = matchesSpecialty(
            card,
            selectedSpecialties
        );

        const feeMatch = matchesFee(
            card,
            selectedFees
        );


        const shouldDisplay =
            matchesKeyword &&
            matchesLocation &&
            professionMatch &&
            careTypeMatch &&
            availabilityMatch &&
            specialtyMatch &&
            feeMatch;


        if (shouldDisplay) {

            card.style.display = "";

            visibleCount++;

        }

        else {

            card.style.display = "none";

        }

    });


    /* Update the results count. */

    if (resultsCount) {
        resultsCount.textContent =
            visibleCount + " demo profiles";
    }

    if (resultsText) {
        resultsText.textContent =
            visibleCount + " professionals";
    }


    /* Show or hide the no-results message. */

    noResultsMessage.style.display =
        visibleCount === 0 ? "block" : "none";


    /* Apply selected sorting. */

    sortProfessionals();

}


/* =========================================
   14. SEARCH FORM
========================================= */

if (searchForm) {

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        filterProfessionals();

    });

}


/* =========================================
   15. LIVE SEARCH
========================================= */

if (searchInput) {

    searchInput.addEventListener("input", function () {

        filterProfessionals();

    });

}


if (locationInput) {

    locationInput.addEventListener("input", function () {

        filterProfessionals();

    });

}


/* =========================================
   16. PROFESSION FILTER
========================================= */

if (professionSelect) {

    professionSelect.addEventListener("change", function () {

        filterProfessionals();

    });

}


/* =========================================
   17. CHECKBOX FILTERS
========================================= */

const allFilters = [
    ...careTypeFilters,
    ...availabilityFilters,
    ...specialtyFilters,
    ...feeFilters
];


allFilters.forEach(function (checkbox) {

    checkbox.addEventListener("change", function () {

        filterProfessionals();

    });

});


/* =========================================
   18. SORTING
========================================= */

if (sortSelect) {

    sortSelect.addEventListener("change", function () {

        sortProfessionals();

    });

}


/* =========================================
   19. CLEAR ALL FILTERS
========================================= */

if (clearFiltersButton) {

    clearFiltersButton.addEventListener("click", function (event) {

        event.preventDefault();


        /* Clear search fields. */

        searchInput.value = "";

        locationInput.value = "";


        /* Reset profession selection. */

        professionSelect.value = "";


        /* Uncheck all filter checkboxes. */

        allFilters.forEach(function (checkbox) {

            checkbox.checked = false;

        });


        /* Reset sorting. */

        sortSelect.value = "recommended";


        /* Refresh the directory. */

        filterProfessionals();

    });

}


/* =========================================
   20. INITIAL DIRECTORY DISPLAY
========================================= */

filterProfessionals();
