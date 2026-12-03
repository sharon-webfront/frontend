/* =====================================
   MediKiosk - Patient Consultation
   Multi-Turn AI + Member 2 Voice + Case Sheet Submit
===================================== */

const authToken = sessionStorage.getItem("medikiosk_token");
const userRole = sessionStorage.getItem("medikiosk_role");

if (!authToken || userRole !== "patient") {
    window.location.replace(
        userRole === "doctor" ? "doctor.html" : "patient.html"
    );
}

const API_BASE_URL = "http://127.0.0.1:5000/api";

let interviewId = null;
let patientDetails = JSON.parse(sessionStorage.getItem("medikiosk_patient_details") || "{}");
let previousAIContext = null;
let latestAIResponse = null;
let aiBusy = false;
let conversationHistory = [];
let activeStage = 1;

const translations = {
    en: {
        pageTitle: "MediKiosk | Consultation",
        portal: "Patient Care Portal",
        help: "Help",
        pageEyebrow: "PATIENT CONSULTATION",
        pageHeading: "Let's understand your health.",
        pageDescription: "Complete your basic details and have a guided conversation with our AI assistant.",
        dashboard: "← Dashboard",
        progress: ["Patient details", "Consultation", "Review"],
        step1: "STEP 01",
        detailsHeading: "Basic patient information",
        detailsDescription: "Enter your basic profile details first. In the next step, our AI assistant will ask you about your symptoms step by step.",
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
        informationNote: "In the next step, the AI assistant will ask follow-up questions about your symptoms, duration, pain level, allergies, and current medications.",
        continue: "Start AI consultation →",
        step2: "STEP 02",
        feelingHeading: "Tell us how you're feeling",
        feelingDescription: "Answer each follow-up question by typing or using the microphone button.",
        conversation: "Consultation conversation",
        interview: "AI-guided patient interview",
        openingQuestion: "Hello! What is your main health concern or symptom today, and how long have you been experiencing it?",
        answerPlaceholder: "Describe your symptoms or answer the AI's question...",
        speak: "🎙 Speak",
        stopRecording: "⏹ Stop",
        send: "Send response",
        voiceNote: "Your answers are saved to your consultation session and reviewed by a doctor.",
        discussionHeading: "What the AI will ask",
        discussionItems: [
            "Your main health concern",
            "How long you have experienced it",
            "Pain or symptom severity",
            "Known allergies",
            "Current medications"
        ],
        aiQuestionNote: "The AI pipeline asks follow-up questions until your clinical intake is complete.",
        informationHeading: "Your information",
        privacyNote: "Your responses are structured into a medical case sheet for doctor review.",
        backDetails: "← Back to patient details",
        continueReview: "Continue to review →",
        step3: "STEP 03",
        reviewHeading: "Review your case information",
        reviewDescription: "Review the information gathered during your consultation before submitting to a doctor.",
        patientInformation: "Patient information",
        basicDetails: "Basic details provided by the patient",
        patientName: "Patient name",
        reviewAge: "Age",
        reviewGender: "Gender",
        reviewLanguage: "Language",
        transcript: "Consultation transcript",
        transcriptDescription: "Actual conversation transcript from the interview",
        transcriptEmpty: "No transcript recorded yet.",
        extracted: "Extracted medical information",
        extractedDescription: "Structured clinical intake fields (missing/uncertain items flagged)",
        extractedEmpty: "No extracted medical information available yet.",
        reviewNote: "Confirm your details above and submit your case sheet for doctor review.",
        submitCaseBtn: "Submit case sheet to doctor ✓",
        backInterview: "← Back to consultation",
        helpHeading: "Step-by-step guide",
        helpBadgePrefix: "Step",
        helpBadgeOf: "of",
        helpCompletedTag: "Completed",
        helpCurrentTag: "Current step",
        helpUpcomingTag: "Upcoming",
        helpNextLabel: "What to do next:",
        helpSteps: [
            {
                title: "Basic patient details",
                instruction: "Fill in your full name, date of birth, gender, and preferred language, then click Start AI consultation →."
            },
            {
                title: "Guided AI consultation",
                instruction: "Reply to each follow-up question by typing or clicking 🎙 Speak, then click Continue to review → when finished."
            },
            {
                title: "Review & submit case sheet",
                instruction: "Check your profile, transcript, and extracted medical details, then click Submit case sheet to doctor ✓."
            }
        ],
        helpNextByStage: {
            1: "Enter your name, date of birth, gender, and language, then click 'Start AI consultation →' to move to Step 2.",
            2: "Answer the AI's question in the text box or with '🎙 Speak'. Once you have shared your details, click 'Continue to review →'.",
            3: "Review your details and transcript carefully, then click 'Submit case sheet to doctor ✓' to send it to your doctor."
        },
        validation: "Please complete your full name, date of birth, gender, and preferred language."
    },
    kn: {
        pageTitle: "MediKiosk | ಸಮಾಲೋಚನೆ",
        portal: "ರೋಗಿಗಳ ಆರೈಕೆ ಪೋರ್ಟಲ್",
        help: "ಸಹಾಯ",
        pageEyebrow: "ರೋಗಿ ಸಮಾಲೋಚನೆ",
        pageHeading: "ನಿಮ್ಮ ಆರೋಗ್ಯವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳೋಣ.",
        pageDescription: "ನಿಮ್ಮ ಮೂಲ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ ಮತ್ತು ನಮ್ಮ AI ಸಹಾಯಕರೊಂದಿಗೆ ಮಾತನಾಡಿ.",
        dashboard: "← ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        progress: ["ರೋಗಿಯ ವಿವರಗಳು", "ಸಮಾಲೋಚನೆ", "ಪರಿಶೀಲನೆ"],
        step1: "ಹಂತ 01",
        detailsHeading: "ರೋಗಿಯ ಮೂಲ ಮಾಹಿತಿ",
        detailsDescription: "ಮೊದಲು ನಿಮ್ಮ ಮೂಲ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ. ಮುಂದಿನ ಹಂತದಲ್ಲಿ AI ನಿಮ್ಮ ರೋಗಲಕ್ಷಣಗಳ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳುತ್ತದೆ.",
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
        informationNote: "ಮುಂದಿನ ಹಂತದಲ್ಲಿ AI ಸಹಾಯಕರು ನಿಮ್ಮ ರೋಗಲಕ್ಷಣಗಳು, ಅವಧಿ, ನೋವಿನ ತೀವ್ರತೆ, ಅಲರ್ಜಿಗಳು ಮತ್ತು ಔಷಧಿಗಳ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳುತ್ತಾರೆ.",
        continue: "AI ಸಮಾಲೋಚನೆ ಪ್ರಾರಂಭಿಸಿ →",
        step2: "ಹಂತ 02",
        feelingHeading: "ನಿಮಗೆ ಹೇಗನಿಸುತ್ತಿದೆ ಎಂದು ತಿಳಿಸಿ",
        feelingDescription: "ಟೈಪ್ ಮಾಡುವ ಮೂಲಕ ಅಥವಾ ಮೈಕ್ರೊಫೋನ್ ಬಟನ್ ಬಳಸಿ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ.",
        conversation: "ಸಮಾಲೋಚನೆಯ ಸಂಭಾಷಣೆ",
        interview: "AI ಮಾರ್ಗದರ್ಶಿತ ರೋಗಿ ಸಂದರ್ಶನ",
        openingQuestion: "ನಮಸ್ಕಾರ! ಇಂದು ನಿಮ್ಮ ಮುಖ್ಯ ಆರೋಗ್ಯ ಸಮಸ್ಯೆ ಏನು, ಮತ್ತು ಇದು ಎಷ್ಟು ಸಮಯದಿಂದ ಇದೆ?",
        answerPlaceholder: "ನಿಮ್ಮ ರೋಗಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ ಅಥವಾ AI ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸಿ...",
        speak: "🎙 ಮಾತನಾಡಿ",
        stopRecording: "⏹ ನಿಲ್ಲಿಸಿ",
        send: "ಉತ್ತರ ಕಳುಹಿಸಿ",
        voiceNote: "ನಿಮ್ಮ ಉತ್ತರಗಳನ್ನು ಸಮಾಲೋಚನೆ ದಾಖಲೆಯಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ವೈದ್ಯರು ಪರಿಶೀಲಿಸುತ್ತಾರೆ.",
        discussionHeading: "AI ಕೇಳುವ ವಿಷಯಗಳು",
        discussionItems: [
            "ನಿಮ್ಮ ಮುಖ್ಯ ಆರೋಗ್ಯ ಸಮಸ್ಯೆ",
            "ಈ ಸಮಸ್ಯೆ ಎಷ್ಟು ಸಮಯದಿಂದ ಇದೆ",
            "ನೋವಿನ ತೀವ್ರತೆ",
            "ತಿಳಿದಿರುವ ಅಲರ್ಜಿಗಳು",
            "ಪ್ರಸ್ತುತ ಔಷಧಿಗಳು"
        ],
        aiQuestionNote: "ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ ಪೂರ್ಣಗೊಳ್ಳುವವರೆಗೆ AI ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳುತ್ತದೆ.",
        informationHeading: "ನಿಮ್ಮ ಮಾಹಿತಿ",
        privacyNote: "ನಿಮ್ಮ ಉತ್ತರಗಳನ್ನು ವೈದ್ಯಕೀಯ ಕೇಸ್ ಶೀಟ್‌ಗಾಗಿ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತದೆ.",
        backDetails: "← ರೋಗಿಯ ವಿವರಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
        continueReview: "ಪರಿಶೀಲನೆಗೆ ಮುಂದುವರಿಯಿರಿ →",
        step3: "ಹಂತ 03",
        reviewHeading: "ನಿಮ್ಮ ಕೇಸ್ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ",
        reviewDescription: "ವೈದ್ಯರಿಗೆ ಸಲ್ಲಿಸುವ ಮೊದಲು ಸಂಗ್ರಹಿಸಿದ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
        patientInformation: "ರೋಗಿಯ ಮಾಹಿತಿ",
        basicDetails: "ರೋಗಿಯು ನೀಡಿದ ಮೂಲ ವಿವರಗಳು",
        patientName: "ರೋಗಿಯ ಹೆಸರು",
        reviewAge: "ವಯಸ್ಸು",
        reviewGender: "ಲಿಂಗ",
        reviewLanguage: "ಭಾಷೆ",
        transcript: "ಸಮಾಲೋಚನೆಯ ಸಂಭಾಷಣೆ ದಾಖಲೆ",
        transcriptDescription: "ಸಂದರ್ಶನದ ನಿಜವಾದ ಸಂಭಾಷಣೆ ದಾಖಲೆ",
        transcriptEmpty: "ಇನ್ನೂ ಯಾವುದೇ ಸಂಭಾಷಣೆ ದಾಖಲಾಗಿಲ್ಲ.",
        extracted: "ಹೊರತೆಗೆಯಲಾದ ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ",
        extractedDescription: "ಸಂಸ್ಕರಿಸಲಾದ ವೈದ್ಯಕೀಯ ವಿವರಗಳು",
        extractedEmpty: "ಇನ್ನೂ ಯಾವುದೇ ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.",
        reviewNote: "ಮೇಲಿನ ವಿವರಗಳನ್ನು ದೃಢೀಕರಿಸಿ ಮತ್ತು ವೈದ್ಯರ ಪರಿಶೀಲನೆಗಾಗಿ ಕೇಸ್ ಶೀಟ್ ಸಲ್ಲಿಸಿ.",
        submitCaseBtn: "ವೈದ್ಯರಿಗೆ ಕೇಸ್ ಶೀಟ್ ಸಲ್ಲಿಸಿ ✓",
        backInterview: "← ಸಮಾಲೋಚನೆಗೆ ಹಿಂತಿರುಗಿ",
        helpHeading: "ಹಂತ ಹಂತದ ಮಾರ್ಗದರ್ಶಿ",
        helpBadgePrefix: "ಹಂತ",
        helpBadgeOf: "/",
        helpCompletedTag: "ಪೂರ್ಣಗೊಂಡಿದೆ",
        helpCurrentTag: "ಪ್ರಸ್ತುತ ಹಂತ",
        helpUpcomingTag: "ಮುಂದಿನದು",
        helpNextLabel: "ಮುಂದೆ ಏನು ಮಾಡಬೇಕು:",
        helpSteps: [
            {
                title: "ರೋಗಿಯ ಮೂಲ ವಿವರಗಳು",
                instruction: "ನಿಮ್ಮ ಹೆಸರು, ಜನ್ಮ ದಿನಾಂಕ, ಲಿಂಗ ಮತ್ತು ಭಾಷೆಯನ್ನು ಭರ್ತಿ ಮಾಡಿ, ನಂತರ 'AI ಸಮಾಲೋಚನೆ ಪ್ರಾರಂಭಿಸಿ →' ಒತ್ತಿ."
            },
            {
                title: "ಮಾರ್ಗದರ್ಶಿತ AI ಸಮಾಲೋಚನೆ",
                instruction: "ಪ್ರತಿ ಪ್ರಶ್ನೆಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ '🎙 ಮಾತನಾಡಿ' ಬಳಸಿ ಉತ್ತರಿಸಿ; ಮುಗಿದ ನಂತರ 'ಪರಿಶೀಲನೆಗೆ ಮುಂದುವರಿಯಿರಿ →' ಒತ್ತಿ."
            },
            {
                title: "ಕೇಸ್ ಶೀಟ್ ಪರಿಶೀಲನೆ ಮತ್ತು ಸಲ್ಲಿಕೆ",
                instruction: "ನಿಮ್ಮ ವಿವರಗಳು ಮತ್ತು ಸಂಭಾಷಣೆಯನ್ನು ಪರಿಶೀಲಿಸಿ, ನಂತರ 'ವೈದ್ಯರಿಗೆ ಕೇಸ್ ಶೀಟ್ ಸಲ್ಲಿಸಿ ✓' ಒತ್ತಿ."
            }
        ],
        helpNextByStage: {
            1: "ನಿಮ್ಮ ಹೆಸರು, ಜನ್ಮ ದಿನಾಂಕ, ಲಿಂಗ ಮತ್ತು ಭಾಷೆಯನ್ನು ನಮೂದಿಸಿ, ನಂತರ ಹಂತ 2 ಕ್ಕೆ ಹೋಗಲು 'AI ಸಮಾಲೋಚನೆ ಪ್ರಾರಂಭಿಸಿ →' ಕ್ಲಿಕ್ ಮಾಡಿ.",
            2: "AI ಪ್ರಶ್ನೆಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ '🎙 ಮಾತನಾಡಿ' ಮೂಲಕ ಉತ್ತರಿಸಿ. ವಿವರಗಳನ್ನು ನೀಡಿದ ನಂತರ 'ಪರಿಶೀಲನೆಗೆ ಮುಂದುವರಿಯಿರಿ →' ಕ್ಲಿಕ್ ಮಾಡಿ.",
            3: "ನಿಮ್ಮ ವಿವರಗಳು ಮತ್ತು ದಾಖಲೆಯನ್ನು ಪರಿಶೀಲಿಸಿ, ನಂತರ ವೈದ್ಯರಿಗೆ ಕಳುಹಿಸಲು 'ವೈದ್ಯರಿಗೆ ಕೇಸ್ ಶೀಟ್ ಸಲ್ಲಿಸಿ ✓' ಕ್ಲಿಕ್ ಮಾಡಿ."
        },
        validation: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು, ಜನ್ಮ ದಿನಾಂಕ, ಲಿಂಗ ಮತ್ತು ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ."
    }
};

// PAGE ELEMENTS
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
const helpProgressBadge = document.getElementById("helpProgressBadge");
const helpStepsList = document.getElementById("helpStepsList");
const helpNextLabel = document.getElementById("helpNextLabel");
const helpNextText = document.getElementById("helpNextText");

const languageButtons = document.querySelectorAll(".language-btn");
const patientLanguageSelect = document.getElementById("patientLanguage");
const genderSelect = document.getElementById("patientGender");

const aiConversation = document.getElementById("conversationContent");
const aiAnswer = document.getElementById("patientAnswer");
const aiSend = document.getElementById("sendAnswerBtn");
const voiceBtn = document.getElementById("voiceBtn");
const voiceStatusNote = document.getElementById("voiceStatusNote");
const submitCaseSheetBtn = document.getElementById("submitCaseSheetBtn");

// LANGUAGE SETTINGS
let currentLanguage = sessionStorage.getItem("medikiosk_language") || "en";
if (!translations[currentLanguage]) currentLanguage = "en";
patientLanguageSelect.value = currentLanguage;

const monthNames = {
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    kn: ["ಜನವರಿ", "ಫೆಬ್ರವರಿ", "ಮಾರ್ಚ್", "ಏಪ್ರಿಲ್", "ಮೇ", "ಜೂನ್", "ಜುಲೈ", "ಆಗಸ್ಟ್", "ಸೆಪ್ಟೆಂಬರ್", "ಅಕ್ಟೋಬರ್", "ನವೆಂಬರ್", "ಡಿಸೆಂಬರ್"]
};

for (let day = 1; day <= 31; day++) {
    const option = document.createElement("option");
    option.value = day;
    option.textContent = day;
    dobDay.appendChild(option);
}

const currentYear = new Date().getFullYear();
for (let year = currentYear; year >= 1900; year--) {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    dobYear.appendChild(option);
}

function renderHelpGuide() {
    const text = translations[currentLanguage];
    const totalSteps = text.helpSteps.length;
    helpProgressBadge.textContent = `${text.helpBadgePrefix} ${activeStage} ${text.helpBadgeOf} ${totalSteps}`;

    helpStepsList.innerHTML = "";
    text.helpSteps.forEach((step, idx) => {
        const stepNumber = idx + 1;
        const isDone = stepNumber < activeStage;
        const isCurrent = stepNumber === activeStage;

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
    helpNextText.textContent = text.helpNextByStage[activeStage] || text.helpNextByStage[1];
}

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
    genderOptions.forEach(item => {
        const option = document.createElement("option");
        option.value = item.value;
        option.textContent = item.label;
        genderSelect.appendChild(option);
    });
    genderSelect.value = previousValue;
}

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

    monthNames[currentLanguage].forEach((month, index) => {
        const option = document.createElement("option");
        option.value = index + 1;
        option.textContent = month;
        dobMonth.appendChild(option);
    });
    dobMonth.value = selectedMonth;
}

function setText(selector, value) {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
}

function translatePage() {
    const text = translations[currentLanguage];
    document.documentElement.lang = currentLanguage;
    document.title = text.pageTitle;

    setText(".brand span", text.portal);
    setText("#helpBtn .help-label", text.help);
    helpBtn.setAttribute("aria-label", text.help);
    setText(".page-heading .eyebrow", text.pageEyebrow);
    setText(".page-heading h1", text.pageHeading);
    setText(".heading-description", text.pageDescription);
    setText(".back-link", text.dashboard);

    document.querySelectorAll(".progress-step p").forEach((element, index) => {
        element.textContent = text.progress[index];
    });

    setText("#detailsStage .eyebrow", text.step1);
    setText("#detailsStage h2", text.detailsHeading);
    setText("#detailsStage .section-heading p:not(.eyebrow)", text.detailsDescription);

    const labels = document.querySelectorAll("#detailsStage label");
    labels[0].textContent = text.fullName;
    labels[1].textContent = text.dob;
    labels[2].textContent = text.age;
    labels[3].textContent = text.gender;
    labels[4].textContent = text.preferredLanguage;

    document.getElementById("patientName").placeholder = text.namePlaceholder;
    setText(".form-note p", text.informationNote);
    setText("#detailsStage .primary-btn", text.continue);

    setText("#interviewStage .eyebrow", text.step2);
    setText("#interviewStage .section-heading h2", text.feelingHeading);
    setText("#interviewStage .section-heading p:not(.eyebrow)", text.feelingDescription);
    setText(".conversation-header h3", text.conversation);
    setText(".conversation-header p", text.interview);

    aiAnswer.placeholder = text.answerPlaceholder;
    if (!isRecordingAudio) setText("#voiceBtn", text.speak);
    setText("#sendAnswerBtn", text.send);
    setText("#voiceStatusNote", text.voiceNote);

    setText(".sidebar-card h3", text.discussionHeading);
    document.querySelectorAll(".sidebar-card ul li").forEach((element, index) => {
        element.textContent = text.discussionItems[index];
    });
    setText(".sidebar-note", text.aiQuestionNote);
    setText(".privacy-card h3", text.informationHeading);
    setText(".privacy-card p", text.privacyNote);

    setText("#backToDetailsBtn", text.backDetails);
    setText("#goToReviewBtn", text.continueReview);

    setText("#reviewStage .eyebrow", text.step3);
    setText("#reviewStage .section-heading h2", text.reviewHeading);
    setText("#reviewStage .section-heading p:not(.eyebrow)", text.reviewDescription);

    const reviewHeadings = document.querySelectorAll("#reviewStage .review-header");
    reviewHeadings[0].querySelector("h3").textContent = text.patientInformation;
    reviewHeadings[0].querySelector("p").textContent = text.basicDetails;
    reviewHeadings[1].querySelector("h3").textContent = text.transcript;
    reviewHeadings[1].querySelector("p").textContent = text.transcriptDescription;
    reviewHeadings[2].querySelector("h3").textContent = text.extracted;
    reviewHeadings[2].querySelector("p").textContent = text.extractedDescription;

    const reviewLabels = document.querySelectorAll(".review-field span");
    reviewLabels[0].textContent = text.patientName;
    reviewLabels[1].textContent = text.reviewAge;
    reviewLabels[2].textContent = text.reviewGender;
    reviewLabels[3].textContent = text.reviewLanguage;

    setText("#submitStatusNote", text.reviewNote);
    setText("#submitCaseSheetBtn", text.submitCaseBtn);
    setText("#backToInterviewBtn", text.backInterview);

    setText("#helpPanelTitle", text.helpHeading);

    updateDateDropdowns();
    updateGenderOptions();

    languageButtons.forEach(button => {
        button.classList.toggle("active", button.dataset.lang === currentLanguage);
    });

    updateCalculatedAge();
    renderHelpGuide();
}

function changeLanguage(language) {
    if (!translations[language]) return;
    currentLanguage = language;
    sessionStorage.setItem("medikiosk_language", language);
    translatePage();
}

languageButtons.forEach(button => {
    button.addEventListener("click", () => changeLanguage(button.dataset.lang));
});

function calculateAge(year, month, day) {
    if (!year || !month || !day) return null;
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
    if (today.getDate() < day) ageMonths--;
    if (ageMonths < 0) {
        years--;
        ageMonths += 12;
    }
    return { years, months: ageMonths };
}

function updateCalculatedAge() {
    const year = Number(dobYear.value);
    const month = Number(dobMonth.value);
    const day = Number(dobDay.value);
    const age = calculateAge(year, month, day);
    const text = translations[currentLanguage];

    if (age) {
        calculatedAge.textContent = `${age.years} ${text.years}, ${age.months} ${text.months}`;
    } else if (dobDay.value && dobMonth.value && dobYear.value) {
        calculatedAge.textContent = text.invalidDob;
    } else {
        calculatedAge.textContent = text.selectDob;
    }
}

dobDay.addEventListener("change", updateCalculatedAge);
dobMonth.addEventListener("change", updateCalculatedAge);
dobYear.addEventListener("change", updateCalculatedAge);

function getSelectedDateOfBirth() {
    if (!dobDay.value || !dobMonth.value || !dobYear.value) return "";
    const day = String(dobDay.value).padStart(2, "0");
    const month = String(dobMonth.value).padStart(2, "0");
    return `${dobYear.value}-${month}-${day}`;
}

function showStage(stageNumber) {
    activeStage = stageNumber;

    detailsStage.classList.remove("active");
    interviewStage.classList.remove("active");
    reviewStage.classList.remove("active");

    progress1.classList.remove("active", "completed");
    progress2.classList.remove("active", "completed");
    progress3.classList.remove("active", "completed");

    if (stageNumber === 1) {
        detailsStage.classList.add("active");
        progress1.classList.add("active");
    } else if (stageNumber === 2) {
        interviewStage.classList.add("active");
        progress1.classList.add("completed");
        progress2.classList.add("active");
    } else if (stageNumber === 3) {
        reviewStage.classList.add("active");
        progress1.classList.add("completed");
        progress2.classList.add("completed");
        progress3.classList.add("active");
        showPatientReview();
    }

    renderHelpGuide();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// =====================================
// MEMBER 2 TEXT-TO-SPEECH (/api/voice/speak + Browser Fallback)
// =====================================

async function speakTextOutLoud(textToSpeak, btnEl) {
    if (!textToSpeak) return;
    const langCode = (patientDetails.language || currentLanguage) === "kn" ? "kn-IN" : "en-IN";
    if (btnEl) {
        btnEl.disabled = true;
        btnEl.textContent = "🔊 Playing...";
    }

    try {
        const res = await fetch(`${API_BASE_URL}/voice/speak`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${authToken}`
            },
            body: JSON.stringify({ text: textToSpeak, language: langCode })
        });

        const data = await res.json();
        if (!res.ok || !data.audio) {
            throw new Error("Sarvam TTS unavailable, using browser voice.");
        }

        const audio = new Audio(`data:audio/wav;base64,${data.audio}`);
        audio.onended = () => {
            if (btnEl) {
                btnEl.disabled = false;
                btnEl.textContent = "🔊 Listen";
            }
        };
        await audio.play();
    } catch (_) {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(textToSpeak);
            utter.lang = langCode;
            utter.onend = () => {
                if (btnEl) {
                    btnEl.disabled = false;
                    btnEl.textContent = "🔊 Listen";
                }
            };
            window.speechSynthesis.speak(utter);
        } else if (btnEl) {
            btnEl.disabled = false;
            btnEl.textContent = "🔊 Listen";
        }
    }
}

// =====================================
// CONVERSATION & BACKEND + AI PIPELINE
// =====================================

function addMessageBubble(message, sender) {
    aiConversation.style.display = "flex";
    aiConversation.style.flexDirection = "column";
    aiConversation.style.gap = "12px";
    aiConversation.style.alignItems = "stretch";

    const bubble = document.createElement("div");
    bubble.className = sender === "patient" ? "patient-message" : "ai-message";
    bubble.style.padding = "13px 16px";
    bubble.style.borderRadius = "12px";
    bubble.style.fontSize = "14px";
    bubble.style.lineHeight = "1.6";
    bubble.style.maxWidth = "85%";

    const msgText = document.createElement("div");
    msgText.textContent = message;
    bubble.appendChild(msgText);

    if (sender === "patient") {
        bubble.style.alignSelf = "flex-end";
        bubble.style.background = "#E2D2A3";
        bubble.style.color = "#221614";
        bubble.style.border = "1px solid rgba(239, 177, 29, 0.55)";
        bubble.style.borderRight = "4px solid #E43D12";
        bubble.style.fontWeight = "500";
    } else {
        bubble.style.alignSelf = "flex-start";
        bubble.style.background = "#E5CACA";
        bubble.style.color = "#221614";
        bubble.style.border = "1px solid rgba(214, 83, 109, 0.35)";

        const listenBtn = document.createElement("button");
        listenBtn.type = "button";
        listenBtn.textContent = "🔊 Listen";
        listenBtn.style.marginTop = "8px";
        listenBtn.style.padding = "5px 12px";
        listenBtn.style.fontSize = "12px";
        listenBtn.style.fontWeight = "700";
        listenBtn.style.borderRadius = "999px";
        listenBtn.style.border = "1px solid rgba(34, 22, 20, 0.2)";
        listenBtn.style.background = "#E3DDD0";
        listenBtn.style.color = "#221614";
        listenBtn.style.cursor = "pointer";
        listenBtn.addEventListener("click", () => speakTextOutLoud(message, listenBtn));
        bubble.appendChild(listenBtn);
    }

    aiConversation.appendChild(bubble);
    aiConversation.scrollTop = aiConversation.scrollHeight;
    conversationHistory.push({ sender, content: message });
}

async function ensureInterviewSession() {
    if (interviewId) return interviewId;

    const res = await fetch(`${API_BASE_URL}/interviews`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({ language: patientDetails.language || "en" })
    });

    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.error || "Could not create consultation session.");
    }

    interviewId = data.interview_id || data.id;
    sessionStorage.setItem("medikiosk_interview_id", String(interviewId));
    return interviewId;
}

async function processWithAI(patientText, alreadyLoggedInDB = false) {
    if (aiBusy) return;
    aiBusy = true;
    aiSend.disabled = true;
    aiAnswer.disabled = true;

    try {
        const activeInterviewId = await ensureInterviewSession();

        if (!alreadyLoggedInDB) {
            const saveRes = await fetch(`${API_BASE_URL}/interviews/${activeInterviewId}/answers`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${authToken}`
                },
                body: JSON.stringify({ content: patientText })
            });

            if (!saveRes.ok) {
                const errData = await saveRes.json().catch(() => ({}));
                throw new Error(errData.error || "Could not save your answer.");
            }
        }

        const demographicsPrefix = !previousAIContext && patientDetails.age
            ? `[Patient: ${patientDetails.age.years}yo ${patientDetails.gender}] `
            : "";

        const aiRes = await fetch(`${API_BASE_URL}/intake/process`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${authToken}`
            },
            body: JSON.stringify({
                patient_text: `${demographicsPrefix}${patientText}`,
                previous_context: previousAIContext,
                language: patientDetails.language || "en",
                prefer_affordable: true
            })
        });

        const data = await aiRes.json();
        if (!aiRes.ok) {
            throw new Error(data.error || `AI service returned HTTP ${aiRes.status}`);
        }

        latestAIResponse = data;
        const clinical = data.clinical_intake || {};
        previousAIContext = clinical.raw_transcript || `${demographicsPrefix}${patientText}`;
        aiAnswer.value = "";

        const state = data.interactive_state || {};
        const complete = state.is_complete === true;
        const nextPrompt = state.next_prompt || data.next_prompt;

        if (nextPrompt && !complete) {
            addMessageBubble(nextPrompt, "assistant");
        } else if (complete) {
            addMessageBubble(
                "Thank you — I now have all the key clinical details needed for your case sheet. You can share anything else if you'd like, or click 'Continue to review' below.",
                "assistant"
            );
        } else {
            addMessageBubble(
                "Thank you for sharing those details. Please tell me if you have any other symptoms, allergies, or medications, or click 'Continue to review'.",
                "assistant"
            );
        }
    } catch (error) {
        console.error("Consultation error:", error);
        addMessageBubble(`Notice: ${error.message}`, "assistant");
    } finally {
        aiBusy = false;
        aiSend.disabled = false;
        aiAnswer.disabled = false;
        aiAnswer.focus();
    }
}

async function sendTextTurn(patientText) {
    addMessageBubble(patientText, "patient");
    await processWithAI(patientText, false);
}

// STEP 1 FORM SUBMIT -> SAVE BASIC PROFILE & OPEN AI GREETING IN STEP 2
detailsForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const year = Number(dobYear.value);
    const month = Number(dobMonth.value);
    const day = Number(dobDay.value);
    const age = calculateAge(year, month, day);

    patientDetails = {
        name: document.getElementById("patientName").value.trim(),
        dateOfBirth: getSelectedDateOfBirth(),
        age,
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

    sessionStorage.setItem("medikiosk_patient_details", JSON.stringify(patientDetails));
    sessionStorage.removeItem("medikiosk_interview_id");
    interviewId = null;
    previousAIContext = null;
    latestAIResponse = null;
    conversationHistory = [];
    aiConversation.innerHTML = "";

    showStage(2);

    try {
        await ensureInterviewSession();
    } catch (err) {
        console.error(err);
    }

    const activeLang = patientDetails.language || currentLanguage;
    const greeting = translations[activeLang]?.openingQuestion || translations.en.openingQuestion;
    addMessageBubble(greeting, "assistant");
    aiAnswer.focus();
});

// SEND BUTTON & ENTER KEY
aiSend.addEventListener("click", (event) => {
    event.preventDefault();
    const text = aiAnswer.value.trim();
    if (!text) return;
    sendTextTurn(text);
});

aiAnswer.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        const text = aiAnswer.value.trim();
        if (!text) return;
        sendTextTurn(text);
    }
});

// =====================================
// MEMBER 2 VOICE RECORDING (MediaRecorder -> /api/interviews/<id>/audio + Browser Fallback)
// =====================================

let mediaRecorder = null;
let audioChunks = [];
let isRecordingAudio = false;

function startBrowserSpeechFallback() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        alert("Microphone recording is unavailable. Please type your response in the box.");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = (patientDetails.language || currentLanguage) === "kn" ? "kn-IN" : "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    voiceBtn.textContent = "🎙 Listening...";
    voiceBtn.disabled = true;

    recognition.onresult = (event) => {
        const spoken = event.results[0][0].transcript;
        aiAnswer.value = aiAnswer.value ? `${aiAnswer.value} ${spoken}` : spoken;
        aiAnswer.focus();
    };

    recognition.onerror = () => {
        alert("Could not capture voice input. Please try again or type your answer.");
    };

    recognition.onend = () => {
        voiceBtn.textContent = translations[currentLanguage].speak;
        voiceBtn.disabled = false;
    };

    recognition.start();
}

if (voiceBtn) {
    voiceBtn.addEventListener("click", async () => {
        if (isRecordingAudio && mediaRecorder) {
            mediaRecorder.stop();
            return;
        }

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
            startBrowserSpeechFallback();
            return;
        }

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            audioChunks = [];
            mediaRecorder = new MediaRecorder(stream);

            mediaRecorder.ondataavailable = (e) => {
                if (e.data && e.data.size > 0) audioChunks.push(e.data);
            };

            mediaRecorder.onstop = async () => {
                isRecordingAudio = false;
                voiceBtn.textContent = translations[currentLanguage].speak;
                voiceBtn.disabled = true;
                stream.getTracks().forEach(track => track.stop());

                const audioBlob = new Blob(audioChunks, { type: "audio/webm" });
                if (audioBlob.size === 0) {
                    voiceBtn.disabled = false;
                    return;
                }

                voiceStatusNote.textContent = "Transcribing audio...";

                try {
                    const activeInterviewId = await ensureInterviewSession();
                    const formData = new FormData();
                    formData.append("audio", audioBlob, "recording.webm");

                    const uploadRes = await fetch(`${API_BASE_URL}/interviews/${activeInterviewId}/audio`, {
                        method: "POST",
                        headers: {
                            "Authorization": `Bearer ${authToken}`
                        },
                        body: formData
                    });

                    const uploadData = await uploadRes.json();
                    if (!uploadRes.ok || !uploadData.transcription) {
                        throw new Error(uploadData.error || "Sarvam transcription unavailable.");
                    }

                    voiceStatusNote.textContent = translations[currentLanguage].voiceNote;
                    voiceBtn.disabled = false;

                    addMessageBubble(uploadData.transcription, "patient");
                    await processWithAI(uploadData.transcription, true);
                } catch (_) {
                    voiceStatusNote.textContent = "Server transcription not configured yet — switching to browser voice input...";
                    voiceBtn.disabled = false;
                    startBrowserSpeechFallback();
                }
            };

            mediaRecorder.start();
            isRecordingAudio = true;
            voiceBtn.textContent = translations[currentLanguage].stopRecording;
            voiceStatusNote.textContent = "Recording... Click Stop when finished speaking.";
        } catch (_) {
            startBrowserSpeechFallback();
        }
    });
}

// =====================================
// STEP 3: STRUCTURED REVIEW & CASE SHEET SUBMISSION
// =====================================

function formatSchemaField(fieldObj, fallbackValue) {
    if (!fieldObj || typeof fieldObj !== "object") {
        return fallbackValue || "Not reported [Missing]";
    }
    const val = fieldObj.value || fallbackValue;
    const flags = [];
    if (fieldObj.is_missing && !val) flags.push("Missing");
    if (fieldObj.is_uncertain) flags.push("Uncertain");
    const badge = flags.length ? ` [${flags.join(", ")}]` : "";
    return `${val || "Not reported"}${badge}`;
}

function buildFinalSummaryText() {
    const clinical = (latestAIResponse && latestAIResponse.clinical_intake) || {};
    const symptomsList = Array.isArray(clinical.symptoms) && clinical.symptoms.length
        ? clinical.symptoms.map(s => typeof s === "string" ? s : s.name).join(", ")
        : "None additional";
    const negatedList = Array.isArray(clinical.negated_symptoms) && clinical.negated_symptoms.length
        ? clinical.negated_symptoms.join(", ")
        : "None";
    const dept = clinical.suggested_department || "General Medicine";

    return `Department: ${dept} | Positive symptoms: ${symptomsList} | Negated symptoms: ${negatedList}`;
}

function showPatientReview() {
    const text = translations[currentLanguage];
    patientDetails = JSON.parse(sessionStorage.getItem("medikiosk_patient_details") || "{}");

    document.getElementById("reviewName").textContent = patientDetails.name || "—";
    document.getElementById("reviewAge").textContent = patientDetails.age
        ? `${patientDetails.age.years} ${text.years}, ${patientDetails.age.months} ${text.months}`
        : "—";
    document.getElementById("reviewGender").textContent =
        patientDetails.gender === "Female" ? text.female
            : patientDetails.gender === "Male" ? text.male
                : patientDetails.gender === "Other" ? text.other
                    : patientDetails.gender === "Prefer not to say" ? text.preferNot : "—";
    document.getElementById("reviewLanguage").textContent =
        patientDetails.language === "kn" ? "ಕನ್ನಡ" : "English";

    const transcriptEl = document.getElementById("reviewTranscript");
    if (conversationHistory.length > 0) {
        transcriptEl.textContent = conversationHistory
            .map(m => `${m.sender === "patient" ? "Patient" : "MediKiosk AI"}: ${m.content}`)
            .join("\n\n");
        transcriptEl.style.whiteSpace = "pre-wrap";
    } else {
        transcriptEl.textContent = text.transcriptEmpty;
    }

    const extractedEl = document.getElementById("reviewExtractedInfo");
    const clinical = (latestAIResponse && latestAIResponse.clinical_intake) || {};

    const rows = [
        ["Chief Complaint", formatSchemaField(clinical.chief_complaint, null)],
        ["Onset & Duration", formatSchemaField(clinical.onset_and_duration, null)],
        ["Severity / Pain", formatSchemaField(clinical.severity, null)],
        ["Allergies", formatSchemaField(clinical.allergies, null)],
        ["Current Medications", formatSchemaField(clinical.current_medications, null)],
        ["Past History", formatSchemaField(clinical.past_history, null)],
        ["Suggested Department", clinical.suggested_department || "General Medicine"]
    ];

    if (Array.isArray(clinical.symptoms) && clinical.symptoms.length > 0) {
        rows.push([
            "Reported Symptoms",
            clinical.symptoms.map(s => typeof s === "string" ? s : s.name).join(", ")
        ]);
    }

    if (Array.isArray(clinical.negated_symptoms) && clinical.negated_symptoms.length > 0) {
        rows.push(["Negated Symptoms", clinical.negated_symptoms.join(", ")]);
    }

    extractedEl.innerHTML = rows
        .map(([label, val]) => `<div style="margin-bottom:8px;"><strong>${label}:</strong> ${val}</div>`)
        .join("");
}

// NAVIGATION & CASE SHEET SUBMISSION
document.getElementById("goToReviewBtn").addEventListener("click", () => {
    showStage(3);
});

document.getElementById("backToDetailsBtn").addEventListener("click", () => {
    showStage(1);
});

document.getElementById("backToInterviewBtn").addEventListener("click", () => {
    showStage(2);
});

submitCaseSheetBtn.addEventListener("click", async () => {
    try {
        submitCaseSheetBtn.disabled = true;
        submitCaseSheetBtn.textContent = "Submitting case sheet...";

        const activeInterviewId = await ensureInterviewSession();
        const clinical = (latestAIResponse && latestAIResponse.clinical_intake) || {};

        const firstPatientTurn = conversationHistory.find(m => m.sender === "patient")?.content;

        const finalComplaint =
            (clinical.chief_complaint && clinical.chief_complaint.value) ||
            firstPatientTurn ||
            "Unspecified";
        const finalDuration =
            (clinical.onset_and_duration && clinical.onset_and_duration.value) ||
            "Not reported";
        const finalAllergies =
            (clinical.allergies && clinical.allergies.value) ||
            "None reported";
        const finalMedications =
            (clinical.current_medications && clinical.current_medications.value) ||
            "None reported";
        const finalPain =
            (clinical.severity && clinical.severity.value) ||
            "Not reported";

        const aiSummaryText = buildFinalSummaryText();
        const transcriptLines = conversationHistory
            .map(m => `${m.sender === "patient" ? "Patient" : "AI"}: ${m.content}`)
            .join("\n");

        const structuredTranscript =
            `[PATIENT_META] Name: ${patientDetails.name} | Age: ${patientDetails.age ? patientDetails.age.years : "N/A"} | Gender: ${patientDetails.gender} | Pain: ${finalPain}\n` +
            `[AI_SUMMARY] ${aiSummaryText}\n\n` +
            `[TRANSCRIPT]\n${transcriptLines}`;

        const response = await fetch(`${API_BASE_URL}/case-sheets`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${authToken}`
            },
            body: JSON.stringify({
                interview_id: activeInterviewId,
                patient_name: patientDetails.name,
                age: patientDetails.age ? patientDetails.age.years : null,
                gender: patientDetails.gender,
                pain_assessment: finalPain,
                ai_summary: aiSummaryText,
                chief_complaint: finalComplaint,
                duration: finalDuration,
                allergies: finalAllergies,
                current_medications: finalMedications,
                raw_transcript: structuredTranscript
            })
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || "Failed to submit case sheet.");
        }

        alert("Your case sheet has been submitted for doctor review!");
        window.location.href = "dashboard.html";
    } catch (error) {
        console.error("Submit case sheet error:", error);
        alert(error.message);
        submitCaseSheetBtn.disabled = false;
        submitCaseSheetBtn.textContent = translations[currentLanguage].submitCaseBtn;
    }
});

// COMPACT IN-PAGE HELP POP-UP CONTROLS
function setHelpOpen(open) {
    helpPanel.classList.toggle("hidden", !open);
    helpBtn.setAttribute("aria-expanded", String(open));
    if (open) {
        renderHelpGuide();
    }
}

helpBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isCurrentlyOpen = !helpPanel.classList.contains("hidden");
    setHelpOpen(!isCurrentlyOpen);
});

closeHelpBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    setHelpOpen(false);
});

document.addEventListener("click", (event) => {
    if (helpPanel.classList.contains("hidden")) return;
    if (!helpPanel.contains(event.target) && !helpBtn.contains(event.target)) {
        setHelpOpen(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !helpPanel.classList.contains("hidden")) {
        setHelpOpen(false);
    }
});

translatePage();