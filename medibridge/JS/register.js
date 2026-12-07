// =========================================
// MEDIBRIDGE
// PATIENT REGISTRATION
// =========================================


// 1. SELECT HTML ELEMENTS

const registerForm = document.getElementById("patient-register-form");

const fullName = document.getElementById("full-name");

const email = document.getElementById("register-email");

const phone = document.getElementById("phone-number");

const password = document.getElementById("register-password");

const confirmPassword = document.getElementById("confirm-password");

const passwordToggle = document.getElementById("password-toggle");

const agreeTerms = document.getElementById("agree-terms");

const registerMessage = document.getElementById("register-message");


// 2. SHOW AND HIDE PASSWORD

passwordToggle.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        passwordToggle.textContent = "Hide";

    } else {

        password.type = "password";

        passwordToggle.textContent = "Show";

    }

});


// 3. DISPLAY FORM MESSAGES

function showMessage(message, type) {

    registerMessage.textContent = message;

    registerMessage.className = "register-message " + type;

}


// 4. HANDLE FORM SUBMISSION

registerForm.addEventListener("submit", function (event) {

    // Prevent the page from refreshing

    event.preventDefault();


    // 5. CHECK THAT THE PASSWORD HAS AT LEAST 8 CHARACTERS

    if (password.value.length < 8) {

        showMessage(
            "Your password must contain at least 8 characters.",
            "error"
        );

        password.focus();

        return;

    }


    // 6. CHECK THAT BOTH PASSWORDS MATCH

    if (password.value !== confirmPassword.value) {

        showMessage(
            "Your passwords do not match. Please try again.",
            "error"
        );

        confirmPassword.focus();

        return;

    }


    // 7. CHECK TERMS AND CONDITIONS

    if (!agreeTerms.checked) {

        showMessage(
            "Please agree to the Terms of Service and Privacy Policy.",
            "error"
        );

        agreeTerms.focus();

        return;

    }


    // 8. SHOW DEMO SUCCESS MESSAGE

    showMessage(
        "Your registration form has been completed successfully. This is a frontend demonstration. Your account has not been created and your details have not been saved.",
        "success"
    );


    // 9. RESET THE FORM

    registerForm.reset();


    // 10. RESET PASSWORD VISIBILITY BUTTON

    password.type = "password";

    passwordToggle.textContent = "Show";

});