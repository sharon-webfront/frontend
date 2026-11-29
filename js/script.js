
/* =================================
   MediKiosk - Patient Welcome Page
================================= */

// =================================
// 1. GET PAGE ELEMENTS
// =================================

const continueBtn = document.getElementById("continueBtn");

const languageButtons =
    document.querySelectorAll(".language-btn");

const pageRoot = document.getElementById("pageRoot");


// =================================
// 2. ENGLISH AND KANNADA TRANSLATIONS
// =================================

const translations = {

    en: {
        portalName: "Patient Care Portal",

        heading: "Your health story starts here.",

        description:
            "Share how you feel, and let MediKiosk help organize your health information for your doctor.",

        continue: "Continue as Patient"
    },

    kn: {
        portalName: "ರೋಗಿಗಳ ಆರೈಕೆ ಪೋರ್ಟಲ್",

        heading: "ನಿಮ್ಮ ಆರೋಗ್ಯದ ಕಥೆ ಇಲ್ಲಿ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.",

        description:
            "ನಿಮಗೆ ಹೇಗೆ ಅನಿಸುತ್ತಿದೆ ಎಂಬುದನ್ನು ಹಂಚಿಕೊಳ್ಳಿ. ನಿಮ್ಮ ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು ವೈದ್ಯರಿಗೆ ತಿಳಿಸಲು MediKiosk ಸಹಾಯ ಮಾಡುತ್ತದೆ.",

        continue: "ರೋಗಿಯಾಗಿ ಮುಂದುವರಿಯಿರಿ"
    }

};


// =================================
// 3. CHANGE PAGE LANGUAGE
// =================================

function changeWelcomeLanguage(language) {

    const text = translations[language];

    if (!text) {
        return;
    }

    pageRoot.lang = language;

    document.getElementById("portalName").textContent =
        text.portalName;

    document.getElementById("welcomeHeading").textContent =
        text.heading;

    document.getElementById("welcomeDescription").textContent =
        text.description;

    continueBtn.textContent = text.continue;


    // Highlight selected language

    languageButtons.forEach(function (button) {

        button.classList.toggle(
            "active",
            button.dataset.lang === language
        );

    });


    // Save language preference

    sessionStorage.setItem(
        "medikiosk_language",
        language
    );

}


// =================================
// 4. LANGUAGE BUTTON EVENTS
// =================================

languageButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        changeWelcomeLanguage(button.dataset.lang);

    });

});


// =================================
// 5. CONTINUE TO PATIENT LOGIN
// =================================

if (continueBtn) {

    continueBtn.addEventListener("click", function () {

        window.location.href = "patient.html";

    });

}


// =================================
// 6. INITIAL PAGE LANGUAGE
// =================================

const savedLanguage =
    sessionStorage.getItem("medikiosk_language") || "en";

changeWelcomeLanguage(savedLanguage);
