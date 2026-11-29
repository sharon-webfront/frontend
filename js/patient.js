
/* =====================================
   MediKiosk - Patient Account Functions
   Language Switching + Form Tabs
===================================== */

// 1. GET PAGE ELEMENTS

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const formHeading = document.getElementById("formHeading");
const formDescription = document.getElementById("formDescription");

const languageButtons = document.querySelectorAll(".language-btn");
const pageRoot = document.getElementById("pageRoot");

const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");


// 2. TRANSLATIONS

const translations = {

    en: {
        visualHeading: "Your health matters.",
        visualDescription:
            "A simpler way to share your health story and keep your doctor informed.",

        welcomeHeading: "Welcome back",
        welcomeDescription:
            "Sign in to continue to your patient account.",

        registerHeading: "Create your account",
        registerDescription:
            "Register to get started with MediKiosk.",

        login: "Login",
        register: "Register",
        username: "Username",
        password: "Password",

        enterUsername: "Enter your username",
        enterPassword: "Enter your password",
        chooseUsername: "Choose a username",
        createPassword: "Create a password",

        createAccount: "Create Account",

        footer:
            "Your health information deserves care and privacy.",

        loginNotice:
            "Patient login will be enabled during backend integration.",

        registerNotice:
            "Patient registration will be enabled during backend integration."
    },

    kn: {
        visualHeading: "ನಿಮ್ಮ ಆರೋಗ್ಯ ಮುಖ್ಯ.",
        visualDescription:
            "ನಿಮ್ಮ ಆರೋಗ್ಯದ ವಿವರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಮತ್ತು ನಿಮ್ಮ ವೈದ್ಯರಿಗೆ ತಿಳಿಸಲು ಸುಲಭವಾದ ವಿಧಾನ.",

        welcomeHeading: "ಮತ್ತೆ ಸ್ವಾಗತ",
        welcomeDescription:
            "ನಿಮ್ಮ ರೋಗಿಯ ಖಾತೆಯನ್ನು ಮುಂದುವರಿಸಲು ಲಾಗಿನ್ ಮಾಡಿ.",

        registerHeading: "ನಿಮ್ಮ ಖಾತೆಯನ್ನು ರಚಿಸಿ",
        registerDescription:
            "MediKiosk ಪ್ರಾರಂಭಿಸಲು ನೋಂದಾಯಿಸಿ.",

        login: "ಲಾಗಿನ್",
        register: "ನೋಂದಣಿ",
        username: "ಬಳಕೆದಾರ ಹೆಸರು",
        password: "ಪಾಸ್‌ವರ್ಡ್",

        enterUsername: "ನಿಮ್ಮ ಬಳಕೆದಾರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
        enterPassword: "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
        chooseUsername: "ಬಳಕೆದಾರ ಹೆಸರನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        createPassword: "ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ",

        createAccount: "ಖಾತೆ ರಚಿಸಿ",

        footer:
            "ನಿಮ್ಮ ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು ಕಾಳಜಿ ಮತ್ತು ಗೌಪ್ಯತೆಯಿಂದ ನೋಡಿಕೊಳ್ಳಲಾಗುತ್ತದೆ.",

        loginNotice:
            "ಬ್ಯಾಕೆಂಡ್ ಸಂಪರ್ಕಿಸಿದ ನಂತರ ರೋಗಿಯ ಲಾಗಿನ್ ಸಕ್ರಿಯಗೊಳ್ಳುತ್ತದೆ.",

        registerNotice:
            "ಬ್ಯಾಕೆಂಡ್ ಸಂಪರ್ಕಿಸಿದ ನಂತರ ರೋಗಿಯ ನೋಂದಣಿ ಸಕ್ರಿಯಗೊಳ್ಳುತ್ತದೆ."
    }

};


// 3. CURRENT PAGE STATE

let currentLanguage = "en";
let currentForm = "login";


// 4. UPDATE FORM HEADING

function updateFormHeading() {

    const text = translations[currentLanguage];

    if (currentForm === "login") {
        formHeading.textContent = text.welcomeHeading;
        formDescription.textContent = text.welcomeDescription;
    } else {
        formHeading.textContent = text.registerHeading;
        formDescription.textContent = text.registerDescription;
    }

}


// 5. CHANGE PAGE LANGUAGE

function changeLanguage(language) {

    if (!translations[language]) {
        return;
    }

    currentLanguage = language;

    const text = translations[language];

    pageRoot.lang = language;

    document.getElementById("visualHeading").textContent =
        text.visualHeading;

    document.getElementById("visualDescription").textContent =
        text.visualDescription;

    document.querySelectorAll("[data-translate]").forEach(function (element) {

        const key = element.dataset.translate;

        if (text[key]) {
            element.textContent = text[key];
        }

    });

    document.querySelectorAll("[data-placeholder]").forEach(function (element) {

        const key = element.dataset.placeholder;

        if (text[key]) {
            element.placeholder = text[key];
        }

    });

    updateFormHeading();

    document.getElementById("accountFooter").textContent =
        text.footer;

    // Update existing temporary messages too
    if (loginMessage.textContent) {
        loginMessage.textContent = text.loginNotice;
    }

    if (registerMessage.textContent) {
        registerMessage.textContent = text.registerNotice;
    }

    languageButtons.forEach(function (button) {

        button.classList.toggle(
            "active",
            button.dataset.lang === language
        );

    });

    sessionStorage.setItem("medikiosk_language", language);

}


// 6. SWITCH TO LOGIN

loginTab.addEventListener("click", function () {

    currentForm = "login";

    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    loginMessage.textContent = "";

    updateFormHeading();

});


// 7. SWITCH TO REGISTRATION

registerTab.addEventListener("click", function () {

    currentForm = "register";

    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    registerMessage.textContent = "";

    updateFormHeading();

});


// 8. LANGUAGE BUTTON EVENTS

languageButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        changeLanguage(button.dataset.lang);

    });

});


// 9. TEMPORARY FORM SUBMISSION HANDLING
// Actual authentication will be connected with Member 1's backend.

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    loginMessage.textContent =
        translations[currentLanguage].loginNotice;

});

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    registerMessage.textContent =
        translations[currentLanguage].registerNotice;

});


// 10. INITIAL PAGE SETUP

const savedLanguage =
    sessionStorage.getItem("medikiosk_language") || "en";

changeLanguage(savedLanguage);

