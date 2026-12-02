/* =====================================
   MediKiosk - Patient Welcome Script
===================================== */

const welcomeCopy = {
    en: {
        title: "MediKiosk | Patient Portal",
        portalName: "Patient Care Portal",
        heading: "Your health story starts here.",
        description: "Share how you feel, and let MediKiosk help organize your health information for your doctor.",
        continueBtn: "Continue as Patient"
    },
    kn: {
        title: "MediKiosk | ರೋಗಿಗಳ ಪೋರ್ಟಲ್",
        portalName: "ರೋಗಿ ಆರೈಕೆ ಪೋರ್ಟಲ್",
        heading: "ನಿಮ್ಮ ಆರೋಗ್ಯ ಕಥೆ ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.",
        description: "ನಿಮಗೆ ಹೇಗನಿಸುತ್ತಿದೆ ಎಂಬುದನ್ನು ಹಂಚಿಕೊಳ್ಳಿ; ನಿಮ್ಮ ವೈದ್ಯರಿಗಾಗಿ ಆರೋಗ್ಯ ವಿವರಗಳನ್ನು ವ್ಯವಸ್ಥಿತವಾಗಿ ಸಿದ್ಧಪಡಿಸಲು MediKiosk ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
        continueBtn: "ರೋಗಿಯಾಗಿ ಮುಂದುವರಿಯಿರಿ"
    }
};

const pageRoot = document.getElementById("pageRoot");
const portalNameEl = document.getElementById("portalName");
const welcomeHeadingEl = document.getElementById("welcomeHeading");
const welcomeDescriptionEl = document.getElementById("welcomeDescription");
const continueBtnEl = document.getElementById("continueBtn");
const langButtons = document.querySelectorAll(".language-btn");

let activeLang = sessionStorage.getItem("medikiosk_language") || "en";
if (!welcomeCopy[activeLang]) activeLang = "en";

function applyWelcomeLanguage(lang) {
    const data = welcomeCopy[lang] || welcomeCopy.en;
    activeLang = welcomeCopy[lang] ? lang : "en";
    sessionStorage.setItem("medikiosk_language", activeLang);

    if (pageRoot) pageRoot.setAttribute("lang", activeLang);
    document.title = data.title;
    if (portalNameEl) portalNameEl.textContent = data.portalName;
    if (welcomeHeadingEl) welcomeHeadingEl.textContent = data.heading;
    if (welcomeDescriptionEl) welcomeDescriptionEl.textContent = data.description;
    if (continueBtnEl) continueBtnEl.textContent = data.continueBtn;

    langButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lang === activeLang);
    });
}

langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        applyWelcomeLanguage(btn.dataset.lang);
    });
});

if (continueBtnEl) {
    continueBtnEl.addEventListener("click", () => {
        window.location.href = "patient.html";
    });
}

applyWelcomeLanguage(activeLang);