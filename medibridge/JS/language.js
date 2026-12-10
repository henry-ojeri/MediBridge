
// ========================================
// MEDIBRIDGE LANGUAGE SYSTEM
// ========================================


// ========================================
// 1. GET LANGUAGE PREFERENCE ELEMENTS
// ========================================

const languageForm = document.getElementById("language-form");
const languageSelect = document.getElementById("preferred-language");
const languageMessage = document.getElementById("language-message");

const languageSwitcher = document.getElementById("language-switcher");


// ========================================
// 2. GET SAVED LANGUAGE
// ========================================

const storedLanguage = localStorage.getItem("mediBridgeLanguage") || "en";

// Use English if the saved language is unavailable
const savedLanguage = mediBridgeTranslations[storedLanguage]
    ? storedLanguage
    : "en";

    // ========================================
// HOW IT WORKS HERO HEADING
// ========================================

function translateHowHeroHeading(translations) {

    const heading = document.querySelector(".how-hero .page-heading h1");

    if (!heading) {
        return;
    }

    const headingTranslations = {
        en: {
            first: "Getting Healthcare Should Be",
            highlight: "Simple"
        },

        ha: {
            first: "Samun Kiwon Lafiya Ya Kamata Ya Zama",
            highlight: "Mai Sauƙi"
        },

        ig: {
            first: "Inweta Nlekọta Ahụike Kwesịrị Ịdị",
            highlight: "Mfe"
        },

        yo: {
            first: "Gbigba Itọju Ilera Yẹ Kí Ó",
            highlight: "Rọrùn"
        },

        fr: {
            first: "Accéder aux soins de santé devrait être",
            highlight: "simple"
        },

        es: {
            first: "Acceder a la atención médica debería ser",
            highlight: "sencillo"
        }
    };

    const selectedHeading = headingTranslations[document.documentElement.lang];

    if (!selectedHeading) {
        return;
    }

    heading.innerHTML = `
        ${selectedHeading.first}
        <span class="highlight-text">${selectedHeading.highlight}</span>
    `;
}


// ========================================
// 3. APPLY TRANSLATIONS
// ========================================

function applyTranslations(language) {

    const translations = mediBridgeTranslations[language];

    // Stop if the selected language is unavailable
    if (!translations) {
        return;
    }

    // Update the HTML language attribute
    document.documentElement.lang = language;

    translateHowHeroHeading(translations);


    // Translate normal HTML text
    const translatableElements = document.querySelectorAll("[data-translate]");

    translatableElements.forEach(function (element) {

        const translationKey = element.dataset.translate;

        if (translations[translationKey] !== undefined) {

            const nestedTranslation = element.querySelector("[data-translate]");

            if (nestedTranslation) {

                // Preserve nested elements such as highlighted spans
                element.childNodes.forEach(function (node) {

                    if (
                        node.nodeType === Node.TEXT_NODE &&
                        node.textContent.trim() !== ""
                    ) {
                        node.textContent = translations[translationKey];
                    }

                });

            } else {

                element.textContent = translations[translationKey];

            }

        }

    });


    // Translate input placeholders
    const placeholderElements = document.querySelectorAll(
        "[data-translate-placeholder]"
    );

    placeholderElements.forEach(function (element) {

        const translationKey = element.dataset.translatePlaceholder;

        if (translations[translationKey] !== undefined) {
            element.placeholder = translations[translationKey];
        }

    });

}


// ========================================
// 4. LOAD SAVED LANGUAGE
// ========================================

applyTranslations(savedLanguage);


// ========================================
// 5. HEADER LANGUAGE SWITCHER
// ========================================

// This works independently on every page
// that contains the language switcher.

if (languageSwitcher) {

    // Display the currently saved language
    languageSwitcher.value = savedLanguage;

    // Change language when another option is selected
    languageSwitcher.addEventListener("change", function () {

        const selectedLanguage = languageSwitcher.value;

        // Save the selected language
        localStorage.setItem("mediBridgeLanguage", selectedLanguage);

        // Apply translations to the current page
        applyTranslations(selectedLanguage);

        // Keep the preference dropdown in sync if it exists
        if (languageSelect) {
            languageSelect.value = selectedLanguage;
        }

    });

}


// ========================================
// 6. LANGUAGE PREFERENCE FORM
// ========================================

// Only runs on the language preferences page

if (languageForm && languageSelect) {

    // Display the saved language in the dropdown
    languageSelect.value = savedLanguage;


    // Save the selected language
    languageForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const selectedLanguage = languageSelect.value;

        // Save language preference in the browser
        localStorage.setItem("mediBridgeLanguage", selectedLanguage);

        // Apply selected translations
        applyTranslations(selectedLanguage);

        // Keep the header switcher in sync if it exists
        if (languageSwitcher) {
            languageSwitcher.value = selectedLanguage;
        }

        // Display success message
        if (languageMessage) {

            const translations = mediBridgeTranslations[selectedLanguage];

            languageMessage.textContent = translations.languageSaved;

            languageMessage.className = "language-message success";

        }

    });

}
