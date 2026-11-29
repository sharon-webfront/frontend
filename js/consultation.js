
/* =====================================
   MediKiosk - Patient Consultation
   English + Kannada Translation
===================================== */


// =====================================
// 1. PAGE TRANSLATIONS
// =====================================

const translations = {

    en: {
        pageTitle: "MediKiosk | Consultation",
        portal: "Patient Care Portal",
        help: "Help",

        pageEyebrow: "PATIENT CONSULTATION",
        pageHeading: "Let's understand your health.",
        pageDescription: "Complete your details and share your health concerns.",
        dashboard: "← Dashboard",

        progress: ["Patient details", "Consultation", "Review"],

        step1: "STEP 01",
        detailsHeading: "Basic patient information",
        detailsDescription: "Please provide a few details before beginning your consultation.",

        fullName: "Full name",
        namePlaceholder: "Enter your full name",
        dob: "Date of birth",
        day: "Day",
        month: "Month",
        year: "Year",
        age: "Calculated age",
        selectDob: "Select your date of birth",
        invalidDob: "Select a valid date of birth",
        years: "years",
        months: "months",

        gender: "Gender",
        selectGender: "Select gender",
        female: "Female",
        male: "Male",
        other: "Other",
        preferNot: "Prefer not to say",

        preferredLanguage: "Preferred consultation language",

        informationNote: "Your information will be used to prepare your patient case sheet. Saving will be connected to the team backend during integration.",

        continue: "Continue to consultation →",

        step2: "STEP 02",
        feelingHeading: "Tell us how you're feeling",
        feelingDescription: "Answer the questions during your guided consultation.",

        conversation: "Consultation conversation",
        interview: "AI-guided patient interview",
        consultationAppear: "Your consultation will appear here",
        pipelineNote: "The actual questions from the team's AI pipeline will appear in this space after integration.",

        answerPlaceholder: "Your text response will be entered here after the interview is connected...",
        speak: "🎙 Speak",
        send: "Send response",

        voiceNote: "Text submission and voice recording will be activated when the team's backend and voice services are connected.",

        discussionHeading: "What may be discussed?",
        discussionItems: [
            "Your main health concern",
            "How long you have experienced it",
            "Pain intensity",
            "Allergies and medications",
            "Other relevant medical history"
        ],

        aiQuestionNote: "The AI pipeline determines which questions to ask.",

        informationHeading: "Your information",
        privacyNote: "Your responses are intended for your medical case sheet and doctor review.",

        backDetails: "← Back to patient details",
        continueReview: "Continue to review →",
        step3: "STEP 03",
        reviewHeading: "Review your case information",
        reviewDescription: "Review the information gathered during your consultation.",

        patientInformation: "Patient information",
        basicDetails: "Basic details provided by the patient",

        patientName: "Patient name",
        reviewAge: "Age",
        reviewGender: "Gender",
        reviewLanguage: "Language",

        transcript: "Consultation transcript",
        transcriptDescription: "Actual conversation transcript from the interview",
        transcriptEmpty: "The transcript will appear here after the voice and consultation services are integrated.",

        extracted: "Extracted medical information",
        extractedDescription: "Information processed by the team's AI pipeline",
        extractedEmpty: "The extracted case information will appear here after integration. No sample medical information is displayed.",

        reviewNote: "Case review and submission will be enabled after the actual interview and case-sheet API flow is connected.",

        backInterview: "← Back to consultation",

        helpHeading: "Need help?",
        helpDescription: "Start by entering your basic details. The consultation section will guide you through the next steps once connected.",

        validation: "Please complete all patient details and select a valid date of birth."
    },


    kn: {
        pageTitle: "MediKiosk | ಸಮಾಲೋಚನೆ",
        portal: "ರೋಗಿಗಳ ಆರೈಕೆ ಪೋರ್ಟಲ್",
        help: "ಸಹಾಯ",

        pageEyebrow: "ರೋಗಿ ಸಮಾಲೋಚನೆ",
        pageHeading: "ನಿಮ್ಮ ಆರೋಗ್ಯವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳೋಣ.",
        pageDescription: "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ ಮತ್ತು ನಿಮ್ಮ ಆರೋಗ್ಯದ ಸಮಸ್ಯೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.",
        dashboard: "← ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",

        progress: ["ರೋಗಿಯ ವಿವರಗಳು", "ಸಮಾಲೋಚನೆ", "ಪರಿಶೀಲನೆ"],

        step1: "ಹಂತ 01",
        detailsHeading: "ರೋಗಿಯ ಮೂಲ ಮಾಹಿತಿ",
        detailsDescription: "ಸಮಾಲೋಚನೆಯನ್ನು ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ಕೆಲವು ವಿವರಗಳನ್ನು ನೀಡಿ.",

        fullName: "ಪೂರ್ಣ ಹೆಸರು",
        namePlaceholder: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
        dob: "ಜನ್ಮ ದಿನಾಂಕ",
        day: "ದಿನ",
        month: "ತಿಂಗಳು",
        year: "ವರ್ಷ",
        age: "ಲೆಕ್ಕ ಹಾಕಿದ ವಯಸ್ಸು",
        selectDob: "ನಿಮ್ಮ ಜನ್ಮ ದಿನಾಂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        invalidDob: "ಸರಿಯಾದ ಜನ್ಮ ದಿನಾಂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        years: "ವರ್ಷಗಳು",
        months: "ತಿಂಗಳುಗಳು",

        gender: "ಲಿಂಗ",
        selectGender: "ಲಿಂಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        female: "ಮಹಿಳೆ",
        male: "ಪುರುಷ",
        other: "ಇತರೆ",
        preferNot: "ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ",

        preferredLanguage: "ಸಮಾಲೋಚನೆಗೆ ಆದ್ಯತೆಯ ಭಾಷೆ",

        informationNote: "ನಿಮ್ಮ ರೋಗಿಯ ಕೇಸ್ ಶೀಟ್ ತಯಾರಿಸಲು ಈ ಮಾಹಿತಿಯನ್ನು ಬಳಸಲಾಗುತ್ತದೆ. ತಂಡದ ಬ್ಯಾಕೆಂಡ್ ಸಂಪರ್ಕಿಸುವಾಗ ಮಾಹಿತಿಯನ್ನು ಉಳಿಸುವ ವ್ಯವಸ್ಥೆಯನ್ನು ಸೇರಿಸಲಾಗುತ್ತದೆ.",

        continue: "ಸಮಾಲೋಚನೆಗೆ ಮುಂದುವರಿಯಿರಿ →",

        step2: "ಹಂತ 02",
        feelingHeading: "ನಿಮಗೆ ಹೇಗನಿಸುತ್ತಿದೆ ಎಂದು ತಿಳಿಸಿ",
        feelingDescription: "ನಿಮ್ಮ ಮಾರ್ಗದರ್ಶಿತ ಸಮಾಲೋಚನೆಯ ಸಮಯದಲ್ಲಿ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ.",

        conversation: "ಸಮಾಲೋಚನೆಯ ಸಂಭಾಷಣೆ",
        interview: "AI ಮಾರ್ಗದರ್ಶಿತ ರೋಗಿ ಸಂದರ್ಶನ",
        consultationAppear: "ನಿಮ್ಮ ಸಮಾಲೋಚನೆ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ",
        pipelineNote: "ತಂಡದ AI ವ್ಯವಸ್ಥೆಯಿಂದ ಬರುವ ನಿಜವಾದ ಪ್ರಶ್ನೆಗಳು ಏಕೀಕರಣದ ನಂತರ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",

        answerPlaceholder: "ಸಂದರ್ಶನ ಸಂಪರ್ಕಿಸಿದ ನಂತರ ನಿಮ್ಮ ಪಠ್ಯ ಉತ್ತರವನ್ನು ಇಲ್ಲಿ ನಮೂದಿಸಬಹುದು...",
        speak: "🎙 ಮಾತನಾಡಿ",
        send: "ಉತ್ತರ ಕಳುಹಿಸಿ",

        voiceNote: "ತಂಡದ ಬ್ಯಾಕೆಂಡ್ ಮತ್ತು ಧ್ವನಿ ಸೇವೆಗಳನ್ನು ಸಂಪರ್ಕಿಸಿದ ನಂತರ ಪಠ್ಯ ಸಲ್ಲಿಕೆ ಮತ್ತು ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್ ಸಕ್ರಿಯಗೊಳ್ಳುತ್ತವೆ.",

        discussionHeading: "ಯಾವ ವಿಷಯಗಳನ್ನು ಚರ್ಚಿಸಬಹುದು?",
        discussionItems: [
            "ನಿಮ್ಮ ಮುಖ್ಯ ಆರೋಗ್ಯ ಸಮಸ್ಯೆ",
            "ಈ ಸಮಸ್ಯೆ ಎಷ್ಟು ಸಮಯದಿಂದ ಇದೆ",
            "ನೋವಿನ ತೀವ್ರತೆ",
            "ಅಲರ್ಜಿಗಳು ಮತ್ತು ಔಷಧಿಗಳು",
            "ಇತರ ಸಂಬಂಧಿತ ವೈದ್ಯಕೀಯ ಇತಿಹಾಸ"
        ],

        aiQuestionNote: "ಯಾವ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಬೇಕು ಎಂಬುದನ್ನು AI ವ್ಯವಸ್ಥೆ ನಿರ್ಧರಿಸುತ್ತದೆ.",

        informationHeading: "ನಿಮ್ಮ ಮಾಹಿತಿ",
        privacyNote: "ನಿಮ್ಮ ಉತ್ತರಗಳನ್ನು ವೈದ್ಯಕೀಯ ಕೇಸ್ ಶೀಟ್ ಮತ್ತು ವೈದ್ಯರ ಪರಿಶೀಲನೆಗಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ.",

        backDetails: "← ರೋಗಿಯ ವಿವರಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
        continueReview: "ಪರಿಶೀಲನೆಗೆ ಮುಂದುವರಿಯಿರಿ →",
        step3: "ಹಂತ 03",
        reviewHeading: "ನಿಮ್ಮ ಕೇಸ್ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ",
        reviewDescription: "ನಿಮ್ಮ ಸಮಾಲೋಚನೆಯ ಸಮಯದಲ್ಲಿ ಸಂಗ್ರಹಿಸಿದ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",

        patientInformation: "ರೋಗಿಯ ಮಾಹಿತಿ",
        basicDetails: "ರೋಗಿಯು ನೀಡಿದ ಮೂಲ ವಿವರಗಳು",

        patientName: "ರೋಗಿಯ ಹೆಸರು",
        reviewAge: "ವಯಸ್ಸು",
        reviewGender: "ಲಿಂಗ",
        reviewLanguage: "ಭಾಷೆ",

        transcript: "ಸಮಾಲೋಚನೆಯ ಸಂಭಾಷಣೆ ದಾಖಲೆ",
        transcriptDescription: "ಸಂದರ್ಶನದ ನಿಜವಾದ ಸಂಭಾಷಣೆ ದಾಖಲೆ",
        transcriptEmpty: "ಧ್ವನಿ ಮತ್ತು ಸಮಾಲೋಚನೆ ಸೇವೆಗಳನ್ನು ಸಂಪರ್ಕಿಸಿದ ನಂತರ ಸಂಭಾಷಣೆ ದಾಖಲೆ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",

        extracted: "ಹೊರತೆಗೆಯಲಾದ ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ",
        extractedDescription: "ತಂಡದ AI ವ್ಯವಸ್ಥೆಯಿಂದ ಸಂಸ್ಕರಿಸಲಾದ ಮಾಹಿತಿ",
        extractedEmpty: "ಏಕೀಕರಣದ ನಂತರ ಹೊರತೆಗೆಯಲಾದ ಕೇಸ್ ಮಾಹಿತಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ. ಯಾವುದೇ ಮಾದರಿ ವೈದ್ಯಕೀಯ ಮಾಹಿತಿಯನ್ನು ಪ್ರದರ್ಶಿಸಲಾಗುವುದಿಲ್ಲ.",

        reviewNote: "ನಿಜವಾದ ಸಂದರ್ಶನ ಮತ್ತು ಕೇಸ್ ಶೀಟ್ API ಸಂಪರ್ಕಿಸಿದ ನಂತರ ಕೇಸ್ ಪರಿಶೀಲನೆ ಮತ್ತು ಸಲ್ಲಿಕೆ ಸಕ್ರಿಯಗೊಳ್ಳುತ್ತವೆ.",

        backInterview: "← ಸಮಾಲೋಚನೆಗೆ ಹಿಂತಿರುಗಿ",

        helpHeading: "ಸಹಾಯ ಬೇಕೇ?",
        helpDescription: "ಮೊದಲು ನಿಮ್ಮ ಮೂಲ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ. ಸಂಪರ್ಕಿಸಿದ ನಂತರ ಸಮಾಲೋಚನೆ ವಿಭಾಗವು ಮುಂದಿನ ಹಂತಗಳಲ್ಲಿ ನಿಮಗೆ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ.",

        validation: "ದಯವಿಟ್ಟು ಎಲ್ಲಾ ರೋಗಿಯ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ ಮತ್ತು ಸರಿಯಾದ ಜನ್ಮ ದಿನಾಂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ."
    }

};


// =====================================
// 2. PAGE ELEMENTS
// =====================================

const dobDay = document.getElementById("dobDay");
const dobMonth = document.getElementById("dobMonth");
const dobYear = document.getElementById("dobYear");

const calculatedAge = document.getElementById("calculatedAge");

const detailsForm = document.getElementById("patientDetailsForm");

const detailsStage = document.getElementById("detailsStage");
const interviewStage = document.getElementById("interviewStage");
const reviewStage = document.getElementById("reviewStage");

const progress1 = document.getElementById("progress1");
const progress2 = document.getElementById("progress2");
const progress3 = document.getElementById("progress3");

const helpBtn = document.getElementById("helpBtn");
const helpPanel = document.getElementById("helpPanel");
const closeHelpBtn = document.getElementById("closeHelpBtn");

const languageButtons = document.querySelectorAll(".language-btn");

const patientLanguageSelect =
    document.getElementById("patientLanguage");

const genderSelect =
    document.getElementById("patientGender");

let patientDetails = {};


// =====================================
// 3. LANGUAGE SETTINGS
// =====================================

let currentLanguage =
    sessionStorage.getItem("medikiosk_language") || "en";

if (!translations[currentLanguage]) {
    currentLanguage = "en";
}

patientLanguageSelect.value = currentLanguage;


// =====================================
// 4. DATE OF BIRTH DROPDOWNS
// =====================================

const monthNames = {

    en: [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ],

    kn: [
        "ಜನವರಿ", "ಫೆಬ್ರವರಿ", "ಮಾರ್ಚ್", "ಏಪ್ರಿಲ್",
        "ಮೇ", "ಜೂನ್", "ಜುಲೈ", "ಆಗಸ್ಟ್",
        "ಸೆಪ್ಟೆಂಬರ್", "ಅಕ್ಟೋಬರ್", "ನವೆಂಬರ್", "ಡಿಸೆಂಬರ್"
    ]

};


// Populate days.

for (let day = 1; day <= 31; day++) {

    const option = document.createElement("option");

    option.value = day;
    option.textContent = day;

    dobDay.appendChild(option);

}


// Populate years.

const currentYear = new Date().getFullYear();

for (let year = currentYear; year >= 1900; year--) {

    const option = document.createElement("option");

    option.value = year;
    option.textContent = year;

    dobYear.appendChild(option);

}


// =====================================
// 5. UPDATE GENDER OPTIONS
// =====================================

function updateGenderOptions() {

    const text = translations[currentLanguage];

    const previousValue = genderSelect.value;

    const genderOptions = [
        { value: "", label: text.selectGender },
        { value: "Female", label: text.female },
        { value: "Male", label: text.male },
        { value: "Other", label: text.other },
        { value: "Prefer not to say", label: text.preferNot }
    ];

    genderSelect.innerHTML = "";

    genderOptions.forEach(function (item) {

        const option = document.createElement("option");

        option.value = item.value;
        option.textContent = item.label;

        genderSelect.appendChild(option);

    });

    genderSelect.value = previousValue;

}


// =====================================
// 6. UPDATE DATE DROPDOWNS
// =====================================

function updateDateDropdowns() {

    const text = translations[currentLanguage];

    const selectedMonth = dobMonth.value;

    dobDay.options[0].textContent = text.day;
    dobYear.options[0].textContent = text.year;

    dobMonth.innerHTML = "";

    const defaultOption = document.createElement("option");

    defaultOption.value = "";
    defaultOption.textContent = text.month;

    dobMonth.appendChild(defaultOption);

    monthNames[currentLanguage].forEach(function (month, index) {

        const option = document.createElement("option");

        option.value = index + 1;
        option.textContent = month;

        dobMonth.appendChild(option);

    });

    dobMonth.value = selectedMonth;

}


// =====================================
// 7. TRANSLATION HELPER
// =====================================

function setText(selector, value) {

    const element = document.querySelector(selector);

    if (element) {
        element.textContent = value;
    }

}


// =====================================
// 8. TRANSLATE PAGE CONTENT
// =====================================

function translatePage() {

    const text = translations[currentLanguage];

    document.documentElement.lang = currentLanguage;

    document.title = text.pageTitle;


    // Header

    setText(".brand span", text.portal);
    setText("#helpBtn", text.help);


    // Page heading

    setText(".page-heading .eyebrow", text.pageEyebrow);
    setText(".page-heading h1", text.pageHeading);
    setText(".heading-description", text.pageDescription);
    setText(".back-link", text.dashboard);


    // Progress steps

    document.querySelectorAll(".progress-step p")
        .forEach(function (element, index) {

            element.textContent = text.progress[index];

        });


    // Step 1

    setText("#detailsStage .eyebrow", text.step1);
    setText("#detailsStage h2", text.detailsHeading);

    setText(
        "#detailsStage .section-heading p:not(.eyebrow)",
        text.detailsDescription
    );

    const labels = document.querySelectorAll("#detailsStage label");

    labels[0].textContent = text.fullName;
    labels[1].textContent = text.dob;
    labels[2].textContent = text.age;
    labels[3].textContent = text.gender;
    labels[4].textContent = text.preferredLanguage;

    document.getElementById("patientName").placeholder =
        text.namePlaceholder;

    setText(".form-note p", text.informationNote);
    setText("#detailsStage .primary-btn", text.continue);


    // Step 2

    setText("#interviewStage .eyebrow", text.step2);
    setText("#interviewStage .section-heading h2", text.feelingHeading);

    setText(
        "#interviewStage .section-heading p:not(.eyebrow)",
        text.feelingDescription
    );

    setText(".conversation-header h3", text.conversation);
    setText(".conversation-header p", text.interview);

    setText(".empty-conversation h3", text.consultationAppear);
    setText(".empty-conversation p", text.pipelineNote);

    document.getElementById("patientAnswer").placeholder =
        text.answerPlaceholder;

    setText(".voice-btn", text.speak);
    setText(".send-btn", text.send);

    setText(".answer-area .integration-note", text.voiceNote);

    setText(".sidebar-card h3", text.discussionHeading);

    document.querySelectorAll(".sidebar-card ul li")
        .forEach(function (element, index) {

            element.textContent = text.discussionItems[index];

        });

    setText(".sidebar-note", text.aiQuestionNote);

    setText(".privacy-card h3", text.informationHeading);
    setText(".privacy-card p", text.privacyNote);

    setText("#backToDetailsBtn", text.backDetails);
    setText("#goToReviewBtn", text.continueReview);


    // Step 3

    setText("#reviewStage .eyebrow", text.step3);
    setText("#reviewStage .section-heading h2", text.reviewHeading);

    setText(
        "#reviewStage .section-heading p:not(.eyebrow)",
        text.reviewDescription
    );

    const reviewHeadings =
        document.querySelectorAll("#reviewStage .review-header");

    reviewHeadings[0].querySelector("h3").textContent =
        text.patientInformation;

    reviewHeadings[0].querySelector("p").textContent =
        text.basicDetails;

    reviewHeadings[1].querySelector("h3").textContent =
        text.transcript;

    reviewHeadings[1].querySelector("p").textContent =
        text.transcriptDescription;

    reviewHeadings[2].querySelector("h3").textContent =
        text.extracted;

    reviewHeadings[2].querySelector("p").textContent =
        text.extractedDescription;


    const reviewLabels =
        document.querySelectorAll(".review-field span");

    reviewLabels[0].textContent = text.patientName;
    reviewLabels[1].textContent = text.reviewAge;
    reviewLabels[2].textContent = text.reviewGender;
    reviewLabels[3].textContent = text.reviewLanguage;


    const emptyReview =
        document.querySelectorAll(".review-empty");

    emptyReview[0].textContent = text.transcriptEmpty;
    emptyReview[1].textContent = text.extractedEmpty;

    setText(".review-note", text.reviewNote);
    setText("#backToInterviewBtn", text.backInterview);


    // Help panel

    setText(".help-panel h3", text.helpHeading);
    setText(".help-panel p", text.helpDescription);


    // Dropdown translations

    updateDateDropdowns();
    updateGenderOptions();


    // Highlight selected language

    languageButtons.forEach(function (button) {

        button.classList.toggle(
            "active",
            button.dataset.lang === currentLanguage
        );

    });


    updateCalculatedAge();

}


// =====================================
// 9. CHANGE PAGE LANGUAGE
// =====================================

function changeLanguage(language) {

    if (!translations[language]) {
        return;
    }

    currentLanguage = language;

    sessionStorage.setItem("medikiosk_language", language);

    translatePage();

}


languageButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        changeLanguage(button.dataset.lang);

    });

});


// =====================================
// 10. AGE CALCULATION
// =====================================

function calculateAge(year, month, day) {

    if (!year || !month || !day) {
        return null;
    }

    const today = new Date();

    const birthDate = new Date(year, month - 1, day);

    if (
        birthDate.getFullYear() !== year ||
        birthDate.getMonth() !== month - 1 ||
        birthDate.getDate() !== day ||
        birthDate > today
    ) {
        return null;
    }

    let years = today.getFullYear() - year;

    let ageMonths = today.getMonth() - (month - 1);

    if (today.getDate() < day) {
        ageMonths--;
    }

    if (ageMonths < 0) {
        years--;
        ageMonths += 12;
    }

    return {
        years: years,
        months: ageMonths
    };

}


// =====================================
// 11. UPDATE AGE DISPLAY
// =====================================

function updateCalculatedAge() {

    const year = Number(dobYear.value);
    const month = Number(dobMonth.value);
    const day = Number(dobDay.value);

    const age = calculateAge(year, month, day);

    const text = translations[currentLanguage];

    if (age) {

        calculatedAge.textContent =
            `${age.years} ${text.years}, ${age.months} ${text.months}`;

    } else if (dobDay.value && dobMonth.value && dobYear.value) {

        calculatedAge.textContent = text.invalidDob;

    } else {

        calculatedAge.textContent = text.selectDob;

    }

}


dobDay.addEventListener("change", updateCalculatedAge);
dobMonth.addEventListener("change", updateCalculatedAge);
dobYear.addEventListener("change", updateCalculatedAge);


// =====================================
// 12. GET DATE OF BIRTH
// =====================================

function getSelectedDateOfBirth() {

    if (!dobDay.value || !dobMonth.value || !dobYear.value) {
        return "";
    }

    const day = String(dobDay.value).padStart(2, "0");
    const month = String(dobMonth.value).padStart(2, "0");

    return `${dobYear.value}-${month}-${day}`;

}


// =====================================
// 13. STAGE NAVIGATION
// =====================================

function showStage(stageNumber) {

    detailsStage.classList.remove("active");
    interviewStage.classList.remove("active");
    reviewStage.classList.remove("active");

    progress1.classList.remove("active", "completed");
    progress2.classList.remove("active", "completed");
    progress3.classList.remove("active", "completed");


    if (stageNumber === 1) {

        detailsStage.classList.add("active");
        progress1.classList.add("active");

    }

    if (stageNumber === 2) {

        interviewStage.classList.add("active");

        progress1.classList.add("completed");
        progress2.classList.add("active");

    }

    if (stageNumber === 3) {

        reviewStage.classList.add("active");

        progress1.classList.add("completed");
        progress2.classList.add("completed");
        progress3.classList.add("active");

        showPatientReview();

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =====================================
// 14. COLLECT PATIENT DETAILS
// =====================================

detailsForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const year = Number(dobYear.value);
    const month = Number(dobMonth.value);
    const day = Number(dobDay.value);

    const age = calculateAge(year, month, day);

    patientDetails = {

        name: document.getElementById("patientName").value.trim(),

        dateOfBirth: getSelectedDateOfBirth(),

        age: age,

        gender: genderSelect.value,

        language: patientLanguageSelect.value

    };


    if (
        !patientDetails.name ||
        !patientDetails.dateOfBirth ||
        age === null ||
        !patientDetails.gender ||
        !patientDetails.language
    ) {

        alert(translations[currentLanguage].validation);

        return;

    }

    showStage(2);

});


// =====================================
// 15. PATIENT REVIEW
// =====================================

function showPatientReview() {

    const text = translations[currentLanguage];

    document.getElementById("reviewName").textContent =
        patientDetails.name || "—";

    document.getElementById("reviewAge").textContent =
        patientDetails.age
            ? `${patientDetails.age.years} ${text.years}, ${patientDetails.age.months} ${text.months}`
            : "—";

    document.getElementById("reviewGender").textContent =
        patientDetails.gender === "Female"
            ? text.female
            : patientDetails.gender === "Male"
                ? text.male
                : patientDetails.gender === "Other"
                    ? text.other
                    : patientDetails.gender === "Prefer not to say"
                        ? text.preferNot
                        : "—";

    document.getElementById("reviewLanguage").textContent =
        patientDetails.language === "kn"
            ? "ಕನ್ನಡ"
            : "English";

}


// =====================================
// 16. NAVIGATION BUTTONS
// =====================================

document.getElementById("goToReviewBtn")
    .addEventListener("click", function () {

        showStage(3);

    });


document.getElementById("backToDetailsBtn")
    .addEventListener("click", function () {

        showStage(1);

    });


document.getElementById("backToInterviewBtn")
    .addEventListener("click", function () {

        showStage(2);

    });


// =====================================
// 17. HELP PANEL
// =====================================

helpBtn.addEventListener("click", function () {

    helpPanel.classList.remove("hidden");

});


closeHelpBtn.addEventListener("click", function () {

    helpPanel.classList.add("hidden");

});


// =====================================
// 18. INITIAL PAGE SETUP
// =====================================

translatePage();
