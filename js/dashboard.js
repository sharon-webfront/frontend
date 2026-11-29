
/* =====================================
   MediKiosk - Patient Dashboard
   Language Switching + Navigation
===================================== */


// =====================================
// 1. GET PAGE ELEMENTS
// =====================================

const pageRoot = document.getElementById("pageRoot");

const languageButtons =
    document.querySelectorAll(".language-btn");

const startConsultationBtn =
    document.getElementById("startConsultationBtn");

const helpBtn =
    document.getElementById("helpBtn");

const helpPanel =
    document.getElementById("helpPanel");

const closeHelpBtn =
    document.getElementById("closeHelpBtn");


// =====================================
// 2. TRANSLATION TEXT
// =====================================

const translations = {

    en: {

        brandSubtitle: "Patient Portal",

        patientDashboard: "PATIENT DASHBOARD",

        welcomeHeading: "Welcome to MediKiosk.",

        welcomeDescription:
            "Your health story matters. Start a consultation whenever you're ready.",

        startHere: "START HERE",

        consultationHeading:
            "Ready to talk about your health?",

        consultationDescription:
            "Share your symptoms and health concerns through a guided patient consultation.",

        startConsultation: "Start Consultation",

        guidedTitle: "Guided Conversation",

        guidedDescription:
            "Share your health concerns through a structured consultation process.",

        caseSheetTitle: "Doctor-ready Case Sheet",

        caseSheetDescription:
            "Your consultation information can be organised into a case sheet for doctor review.",

        yourHistory: "YOUR HISTORY",

        previousCases: "Previous Cases",

        noCasesTitle:
            "Your case history will appear here.",

        noCasesDescription:
            "Previous consultation records will be displayed here once they are available.",

        help: "Help",

        helpTitle: "How to use MediKiosk",

        helpDescription:
            "Start a consultation to share your health concerns. Your responses will help prepare information for your doctor.",

        helpPrevious:
            "Your previous case sheets will appear in the Previous Cases section.",

        footer: "MediKiosk · Patient Care Portal"

    },


    kn: {

        brandSubtitle: "ರೋಗಿ ಪೋರ್ಟಲ್",

        patientDashboard: "ರೋಗಿಯ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",

        welcomeHeading: "MediKiosk ಗೆ ಸ್ವಾಗತ.",

        welcomeDescription:
            "ನಿಮ್ಮ ಆರೋಗ್ಯದ ಕಥೆ ಮುಖ್ಯ. ನೀವು ಸಿದ್ಧರಾದಾಗ ಸಮಾಲೋಚನೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ.",

        startHere: "ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭಿಸಿ",

        consultationHeading:
            "ನಿಮ್ಮ ಆರೋಗ್ಯದ ಬಗ್ಗೆ ಮಾತನಾಡಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",

        consultationDescription:
            "ಮಾರ್ಗದರ್ಶಿತ ರೋಗಿ ಸಮಾಲೋಚನೆಯ ಮೂಲಕ ನಿಮ್ಮ ಲಕ್ಷಣಗಳು ಮತ್ತು ಆರೋಗ್ಯದ ಕಾಳಜಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.",

        startConsultation: "ಸಮಾಲೋಚನೆ ಪ್ರಾರಂಭಿಸಿ",

        guidedTitle: "ಮಾರ್ಗದರ್ಶಿತ ಸಂಭಾಷಣೆ",

        guidedDescription:
            "ಕ್ರಮಬದ್ಧ ಸಮಾಲೋಚನೆ ಪ್ರಕ್ರಿಯೆಯ ಮೂಲಕ ನಿಮ್ಮ ಆರೋಗ್ಯದ ಕಾಳಜಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.",

        caseSheetTitle: "ವೈದ್ಯರಿಗೆ ಕೇಸ್ ಶೀಟ್",

        caseSheetDescription:
            "ವೈದ್ಯರ ಪರಿಶೀಲನೆಗಾಗಿ ನಿಮ್ಮ ಸಮಾಲೋಚನೆಯ ಮಾಹಿತಿಯನ್ನು ಕೇಸ್ ಶೀಟ್ ಆಗಿ ಸಿದ್ಧಪಡಿಸಬಹುದು.",

        yourHistory: "ನಿಮ್ಮ ಹಿಂದಿನ ದಾಖಲೆಗಳು",

        previousCases: "ಹಿಂದಿನ ಪ್ರಕರಣಗಳು",

        noCasesTitle:
            "ನಿಮ್ಮ ಪ್ರಕರಣಗಳ ಇತಿಹಾಸ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",

        noCasesDescription:
            "ಹಿಂದಿನ ಸಮಾಲೋಚನೆಯ ದಾಖಲೆಗಳು ಲಭ್ಯವಾದಾಗ ಇಲ್ಲಿ ತೋರಿಸಲಾಗುತ್ತದೆ.",

        help: "ಸಹಾಯ",

        helpTitle: "MediKiosk ಬಳಸುವುದು ಹೇಗೆ",

        helpDescription:
            "ನಿಮ್ಮ ಆರೋಗ್ಯದ ಕಾಳಜಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಸಮಾಲೋಚನೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ. ನಿಮ್ಮ ಉತ್ತರಗಳು ವೈದ್ಯರಿಗೆ ಮಾಹಿತಿಯನ್ನು ಸಿದ್ಧಪಡಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ.",

        helpPrevious:
            "ನಿಮ್ಮ ಹಿಂದಿನ ಕೇಸ್ ಶೀಟ್‌ಗಳು ಹಿಂದಿನ ಪ್ರಕರಣಗಳ ವಿಭಾಗದಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",

        footer: "MediKiosk · ರೋಗಿ ಆರೈಕೆ ಪೋರ್ಟಲ್"

    }

};


// =====================================
// 3. CURRENT LANGUAGE
// =====================================

let currentLanguage = "en";


// =====================================
// 4. CHANGE PAGE LANGUAGE
// =====================================

function changeLanguage(language) {

    if (!translations[language]) {
        return;
    }

    currentLanguage = language;

    const text = translations[language];

    // Update HTML language
    pageRoot.lang = language;

    // Update translated elements
    document.querySelectorAll("[data-translate]")
        .forEach(function (element) {

            const key = element.dataset.translate;

            if (text[key]) {
                element.textContent = text[key];
            }

        });


    // Update brand subtitle
    document.getElementById("brandSubtitle").textContent =
        text.brandSubtitle;


    // Highlight selected language
    languageButtons.forEach(function (button) {

        button.classList.toggle(
            "active",
            button.dataset.lang === language
        );

    });


    // Remember selected language
    sessionStorage.setItem(
        "medikiosk_language",
        language
    );

}


// =====================================
// 5. LANGUAGE BUTTON EVENTS
// =====================================

languageButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedLanguage = button.dataset.lang;

        changeLanguage(selectedLanguage);

    });

});


// =====================================
// 6. START CONSULTATION NAVIGATION
// =====================================

startConsultationBtn.addEventListener("click", function () {

    window.location.href = "consultation.html";

});


// =====================================
// 7. OPEN HELP PANEL
// =====================================

helpBtn.addEventListener("click", function () {

    helpPanel.classList.toggle("hidden");

    const isOpen = !helpPanel.classList.contains("hidden");

    helpBtn.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// =====================================
// 8. CLOSE HELP PANEL
// =====================================

closeHelpBtn.addEventListener("click", function () {

    helpPanel.classList.add("hidden");

    helpBtn.setAttribute(
        "aria-expanded",
        "false"
    );

});


// =====================================
// 9. INITIAL PAGE SETUP
// =====================================

const savedLanguage =
    sessionStorage.getItem("medikiosk_language") || "en";

changeLanguage(savedLanguage);
