
/* =========================================
   MEDIBRIDGE
   PROFESSIONAL REGISTRATION PAGE
========================================= */


/* =========================================
   1. GET FORM ELEMENTS
========================================= */

const registrationForm = document.getElementById(
    "professional-registration-form"
);

const registrationMessage = document.getElementById(
    "registration-message"
);

const qualificationDocument = document.getElementById(
    "qualification-document"
);

const licenseDocument = document.getElementById(
    "license-document"
);

const declarationCheckbox = document.getElementById(
    "declaration"
);


/* =========================================
   2. ALLOWED DOCUMENT FORMATS
========================================= */

const allowedFileTypes = [
    "application/pdf",
    "image/jpeg",
    "image/png"
];

const maximumFileSize = 5 * 1024 * 1024;


/* =========================================
   3. DISPLAY FORM MESSAGES
========================================= */

function displayRegistrationMessage(message, type) {

    registrationMessage.textContent = message;

    registrationMessage.className = "registration-message " + type;

    registrationMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* =========================================
   4. VALIDATE SELECTED DOCUMENTS
========================================= */

function validateDocument(fileInput, documentName) {

    const file = fileInput.files[0];

    // No file is allowed because the document fields are optional.

    if (!file) {
        return true;
    }


    // Check the document format.

    if (!allowedFileTypes.includes(file.type)) {

        displayRegistrationMessage(
            documentName +
            " must be a PDF, JPG or PNG file.",
            "error"
        );

        return false;

    }


    // Check the document size.

    if (file.size > maximumFileSize) {

        displayRegistrationMessage(
            documentName +
            " must not exceed 5MB.",
            "error"
        );

        return false;

    }


    return true;

}


/* =========================================
   5. HANDLE FORM SUBMISSION
========================================= */

registrationForm.addEventListener("submit", function(event) {

    // Prevent the browser from submitting the form.

    event.preventDefault();


    // Clear previous messages.

    registrationMessage.textContent = "";

    registrationMessage.className = "registration-message";


    /* =========================================
       6. CHECK REQUIRED FORM FIELDS
    ========================================= */

    if (!registrationForm.checkValidity()) {

        registrationForm.reportValidity();

        return;

    }


    /* =========================================
       7. CHECK CARE TYPE SELECTION
    ========================================= */

    const selectedCareTypes = document.querySelectorAll(
        'input[name="careType"]:checked'
    );

    if (selectedCareTypes.length === 0) {

        displayRegistrationMessage(
            "Please select at least one type of healthcare service you offer.",
            "error"
        );

        return;

    }


    /* =========================================
       8. CHECK QUALIFICATION DOCUMENT
    ========================================= */

    const qualificationIsValid = validateDocument(
        qualificationDocument,
        "Professional qualification document"
    );

    if (!qualificationIsValid) {
        return;
    }


    /* =========================================
       9. CHECK LICENSE DOCUMENT
    ========================================= */

    const licenseIsValid = validateDocument(
        licenseDocument,
        "Professional license document"
    );

    if (!licenseIsValid) {
        return;
    }


    /* =========================================
       10. CHECK DECLARATION
    ========================================= */

    if (!declarationCheckbox.checked) {

        displayRegistrationMessage(
            "Please confirm that the information provided is accurate.",
            "error"
        );

        return;

    }


    /* =========================================
       11. FRONTEND DEMONSTRATION MESSAGE
    ========================================= */

    displayRegistrationMessage(
        "Your form passed the frontend validation demonstration. However, no application has been submitted or saved because MediBridge is not yet connected to a backend service.",
        "success"
    );


    /* =========================================
       12. RESET FORM AFTER DEMONSTRATION
    ========================================= */

    registrationForm.reset();

});
