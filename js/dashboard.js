/* =====================================
   MediKiosk - Patient Dashboard
   Language Switching + Navigation
   Patient Case History - M1 Backend
===================================== */


// =====================================
// 0. REQUIRE PATIENT LOGIN
// =====================================

if (!sessionStorage.getItem("medikiosk_token")) {
    window.location.replace("patient.html");
}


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

const helpProgressBadge =
    document.getElementById("helpProgressBadge");

const helpStepsList =
    document.getElementById("helpStepsList");

const helpNextLabel =
    document.getElementById("helpNextLabel");

const helpNextText =
    document.getElementById("helpNextText");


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

        helpBadgePrefix: "Step",

        helpBadgeOf: "of",

        helpCompletedTag: "Completed",

        helpCurrentTag: "Current step",

        helpUpcomingTag: "Upcoming",

        helpNextLabel: "What to do next:",

        helpSteps: [
            {
                title: "Select your language",
                instruction: "Use the top-right switcher to view the portal in English or ಕನ್ನಡ."
            },
            {
                title: "Start a consultation",
                instruction: "Click Start Consultation to enter your basic details, answer AI questions, and submit your case sheet."
            },
            {
                title: "Track your case history",
                instruction: "View submitted case sheets and doctor verification status below under Previous Cases."
            }
        ],

        helpNextNoCases:
            "Click 'Start Consultation' to begin your guided health intake and create your first case sheet.",

        helpNextWithCases:
            "Review your case sheets under 'Previous Cases' or click 'Start Consultation' to begin a new one.",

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

        helpBadgePrefix: "ಹಂತ",

        helpBadgeOf: "/",

        helpCompletedTag: "ಪೂರ್ಣಗೊಂಡಿದೆ",

        helpCurrentTag: "ಪ್ರಸ್ತುತ ಹಂತ",

        helpUpcomingTag: "ಮುಂದಿನದು",

        helpNextLabel: "ಮುಂದೆ ಏನು ಮಾಡಬೇಕು:",

        helpSteps: [
            {
                title: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
                instruction: "ಪೋರ್ಟಲ್ ಅನ್ನು English ಅಥವಾ ಕನ್ನಡದಲ್ಲಿ ನೋಡಲು ಮೇಲಿನ ಬಲಭಾಗದ ಭಾಷಾ ಬಟನ್ ಬಳಸಿ."
            },
            {
                title: "ಸಮಾಲೋಚನೆ ಪ್ರಾರಂಭಿಸಿ",
                instruction: "ಮೂಲ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ AI ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಲು ಮತ್ತು ಕೇಸ್ ಶೀಟ್ ಸಲ್ಲಿಸಲು 'ಸಮಾಲೋಚನೆ ಪ್ರಾರಂಭಿಸಿ' ಒತ್ತಿ."
            },
            {
                title: "ಪ್ರಕರಣಗಳ ಇತಿಹಾಸ ನೋಡಿ",
                instruction: "ಸಲ್ಲಿಸಿದ ಕೇಸ್ ಶೀಟ್‌ಗಳು ಮತ್ತು ವೈದ್ಯರ ಪರಿಶೀಲನಾ ಸ್ಥಿತಿಯನ್ನು ಕೆಳಗಿನ 'ಹಿಂದಿನ ಪ್ರಕರಣಗಳು' ವಿಭಾಗದಲ್ಲಿ ನೋಡಿ."
            }
        ],

        helpNextNoCases:
            "ನಿಮ್ಮ ಮೊದಲ ಸಮಾಲೋಚನೆ ಮತ್ತು ಕೇಸ್ ಶೀಟ್ ಪ್ರಾರಂಭಿಸಲು 'ಸಮಾಲೋಚನೆ ಪ್ರಾರಂಭಿಸಿ' ಕ್ಲಿಕ್ ಮಾಡಿ.",

        helpNextWithCases:
            "'ಹಿಂದಿನ ಪ್ರಕರಣಗಳು' ವಿಭಾಗದಲ್ಲಿ ನಿಮ್ಮ ದಾಖಲೆಗಳನ್ನು ನೋಡಿ ಅಥವಾ ಹೊಸ ಸಮಾಲೋಚನೆಗಾಗಿ 'ಸಮಾಲೋಚನೆ ಪ್ರಾರಂಭಿಸಿ' ಕ್ಲಿಕ್ ಮಾಡಿ.",

        footer: "MediKiosk · ರೋಗಿ ಆರೈಕೆ ಪೋರ್ಟಲ್"

    }

};


// =====================================
// 3. CURRENT LANGUAGE & DASHBOARD STEP STATE
// =====================================

let currentLanguage = "en";
let hasExistingCases = false;


// =====================================
// 4. RENDER STEP-BY-STEP HELP POP-UP
// =====================================

function renderDashboardHelp() {
    const text = translations[currentLanguage];
    const currentStepNumber = hasExistingCases ? 3 : 2;
    const totalSteps = text.helpSteps.length;

    helpProgressBadge.textContent = `${text.helpBadgePrefix} ${currentStepNumber} ${text.helpBadgeOf} ${totalSteps}`;
    helpStepsList.innerHTML = "";

    text.helpSteps.forEach((step, idx) => {
        const stepNumber = idx + 1;
        const isDone = stepNumber < currentStepNumber;
        const isCurrent = stepNumber === currentStepNumber;

        const li = document.createElement("li");
        li.className = "help-step-item";
        if (isDone) li.classList.add("is-done");
        if (isCurrent) li.classList.add("is-current");

        const marker = document.createElement("div");
        marker.className = "help-step-marker";
        marker.textContent = isDone ? "✓" : String(stepNumber);

        const body = document.createElement("div");
        body.className = "help-step-body";

        const titleEl = document.createElement("strong");
        titleEl.textContent = step.title;

        const instrEl = document.createElement("span");
        instrEl.textContent = step.instruction;

        const tagEl = document.createElement("span");
        tagEl.className = "help-step-tag";
        tagEl.textContent = isDone
            ? `✓ ${text.helpCompletedTag}`
            : isCurrent
                ? `• ${text.helpCurrentTag}`
                : text.helpUpcomingTag;

        body.append(titleEl, instrEl, tagEl);
        li.append(marker, body);
        helpStepsList.appendChild(li);
    });

    helpNextLabel.textContent = text.helpNextLabel;
    helpNextText.textContent = hasExistingCases ? text.helpNextWithCases : text.helpNextNoCases;
}


// =====================================
// 5. CHANGE PAGE LANGUAGE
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

    helpBtn.setAttribute("aria-label", text.help);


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

    renderDashboardHelp();

}


// =====================================
// 6. LANGUAGE BUTTON EVENTS
// =====================================

languageButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedLanguage = button.dataset.lang;

        changeLanguage(selectedLanguage);

    });

});


// =====================================
// 7. START CONSULTATION NAVIGATION
// =====================================

startConsultationBtn.addEventListener("click", function () {

    window.location.href = "consultation.html";

});


// =====================================
// 8. COMPACT IN-PAGE HELP POP-UP CONTROLS
// =====================================

function setHelpOpen(open) {
    helpPanel.classList.toggle("hidden", !open);
    helpBtn.setAttribute("aria-expanded", String(open));
    if (open) {
        renderDashboardHelp();
    }
}

helpBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    const isCurrentlyOpen = !helpPanel.classList.contains("hidden");
    setHelpOpen(!isCurrentlyOpen);
});

closeHelpBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    setHelpOpen(false);
});

document.addEventListener("click", function (event) {
    if (helpPanel.classList.contains("hidden")) return;
    if (!helpPanel.contains(event.target) && !helpBtn.contains(event.target)) {
        setHelpOpen(false);
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !helpPanel.classList.contains("hidden")) {
        setHelpOpen(false);
    }
});


// =====================================
// 9. INITIAL PAGE SETUP
// =====================================

const savedLanguage =
    sessionStorage.getItem("medikiosk_language") || "en";

changeLanguage(savedLanguage);


// =====================================
// 10. LOAD PATIENT CASE HISTORY
// M1 BACKEND CONNECTION
// =====================================

const DASHBOARD_API_URL =
    "http://127.0.0.1:5000/api";


async function loadPatientCaseSheets() {

    const caseList = document.getElementById("caseList");

    const emptyCasesState =
        document.getElementById("emptyCasesState");

    const authToken =
        sessionStorage.getItem("medikiosk_token");

    if (!authToken) {
        window.location.replace("patient.html");
        return;
    }

    try {

        const response = await fetch(
            `${DASHBOARD_API_URL}/patient/case-sheets`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${authToken}`
                }
            }
        );

        const data = await response.json();

        console.log(
            "Patient case sheets:",
            response.status,
            data
        );

        if (!response.ok) {
            throw new Error(
                data.error ||
                data.message ||
                "Unable to load case history."
            );
        }

        caseList.replaceChildren();

        const caseSheets = data.case_sheets || [];
        hasExistingCases = caseSheets.length > 0;
        renderDashboardHelp();

        if (caseSheets.length === 0) {

            emptyCasesState.hidden = false;
            return;

        }

        emptyCasesState.hidden = true;

        caseSheets.forEach(function (sheet) {

            const card = document.createElement("article");

            card.className = "case-card";


            const heading = document.createElement("h3");

            heading.textContent =
                sheet.chief_complaint || "Consultation";


            const patientDetails = document.createElement("p");

            patientDetails.textContent =
                `${sheet.patient_name || "Patient"} · ${sheet.age ?? "Age unavailable"} years · ${sheet.gender || "Gender unavailable"}`;


            const status = document.createElement("p");

            status.textContent =
                `Status: ${sheet.interview_status || "Unavailable"}`;


            const verification = document.createElement("p");

            verification.textContent =
                sheet.is_verified_by_doctor
                    ? "Doctor verified"
                    : "Awaiting doctor verification";


            card.append(
                heading,
                patientDetails,
                status,
                verification
            );

            caseList.appendChild(card);

        });

    } catch (error) {

        console.error(
            "Patient case history error:",
            error
        );

        caseList.textContent =
            currentLanguage === "kn"
                ? "ಪ್ರಕರಣಗಳ ಇತಿಹಾಸವನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
                : "Unable to load your case history. Please refresh the page.";

        emptyCasesState.hidden = true;

    }

}


// Load patient case history when dashboard opens.
loadPatientCaseSheets();