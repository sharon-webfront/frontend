/* =====================================
   MediKiosk - Patient Login & Register
   Backend Connected (Port 5000)
===================================== */

const API_URL = "http://127.0.0.1:5000/api";

const patientTranslations = {
    en: {
        pageTitle: "MediKiosk | Patient Portal",
        visualHeading: "Your health journey begins here.",
        visualDescription: "Sign in or create your patient account to prepare your medical details before your consultation.",
        loginTitle: "Welcome back",
        loginSubtitle: "Sign in to continue to your patient dashboard.",
        registerTitle: "Create an account",
        registerSubtitle: "Register as a patient to start your consultation.",
        loginTab: "Log in",
        registerTab: "Register",
        username: "Username",
        password: "Password",
        confirmPassword: "Confirm password",
        loginUserPlaceholder: "Enter your username",
        loginPassPlaceholder: "Enter your password",
        regUserPlaceholder: "Choose a username",
        regPassPlaceholder: "Create a password",
        confirmPassPlaceholder: "Re-enter your password",
        loginBtn: "Log in",
        loggingIn: "Logging in...",
        registerBtn: "Create patient account",
        creatingAccount: "Creating account...",
        passwordMismatch: "Passwords do not match.",
        notPatientAccount: "This account is registered as a doctor. Please use the Doctor Portal link below.",
        registerSuccess: "Account created! Please log in with your new credentials."
    },
    kn: {
        pageTitle: "MediKiosk | ರೋಗಿಗಳ ಪೋರ್ಟಲ್",
        visualHeading: "ನಿಮ್ಮ ಆರೋಗ್ಯ ಪ್ರಯಾಣ ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.",
        visualDescription: "ಸಮಾಲೋಚನೆಗೆ ಮೊದಲು ನಿಮ್ಮ ವೈದ್ಯಕೀಯ ವಿವರಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ ಅಥವಾ ಖಾತೆಯನ್ನು ರಚಿಸಿ.",
        loginTitle: "ಮತ್ತೆ ಸುಸ್ವಾಗತ",
        loginSubtitle: "ನಿಮ್ಮ ರೋಗಿಗಳ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಮುಂದುವರಿಯಲು ಸೈನ್ ಇನ್ ಮಾಡಿ.",
        registerTitle: "ಖಾತೆಯನ್ನು ರಚಿಸಿ",
        registerSubtitle: "ಸಮಾಲೋಚನೆ ಪ್ರಾರಂಭಿಸಲು ರೋಗಿಯಾಗಿ ನೋಂದಾಯಿಸಿ.",
        loginTab: "ಲಾಗಿನ್",
        registerTab: "ನೋಂದಣಿ",
        username: "ಬಳಕೆದಾರ ಹೆಸರು",
        password: "ಪಾಸ್‌ವರ್ಡ್",
        confirmPassword: "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
        loginUserPlaceholder: "ನಿಮ್ಮ ಬಳಕೆದಾರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
        loginPassPlaceholder: "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
        regUserPlaceholder: "ಬಳಕೆದಾರ ಹೆಸರನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        regPassPlaceholder: "ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ",
        confirmPassPlaceholder: "ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತೆ ನಮೂದಿಸಿ",
        loginBtn: "ಲಾಗಿನ್",
        loggingIn: "ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ...",
        registerBtn: "ರೋಗಿ ಖಾತೆ ರಚಿಸಿ",
        creatingAccount: "ಖಾತೆ ರಚಿಸಲಾಗುತ್ತಿದೆ...",
        passwordMismatch: "ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.",
        notPatientAccount: "ಈ ಖಾತೆಯು ವೈದ್ಯರ ಖಾತೆಯಾಗಿದೆ. ಕೆಳಗಿನ ವೈದ್ಯರ ಪೋರ್ಟಲ್ ಬಳಸಿ.",
        registerSuccess: "ಖಾತೆ ರಚಿಸಲಾಗಿದೆ! ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ."
    }
};

let currentLang = sessionStorage.getItem("medikiosk_language") || "en";
if (!patientTranslations[currentLang]) currentLang = "en";

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");
const loginSubmit = document.getElementById("loginSubmit");
const registerSubmit = document.getElementById("registerSubmit");

let activeMode = "login";

function applyTranslations() {
    const t = patientTranslations[currentLang];
    document.documentElement.lang = currentLang;
    document.title = t.pageTitle;

    document.getElementById("visualHeading").textContent = t.visualHeading;
    document.getElementById("visualDescription").textContent = t.visualDescription;
    loginTab.textContent = t.loginTab;
    registerTab.textContent = t.registerTab;

    document.getElementById("loginUsernameLabel").textContent = t.username;
    document.getElementById("loginPasswordLabel").textContent = t.password;
    document.getElementById("loginUsername").placeholder = t.loginUserPlaceholder;
    document.getElementById("loginPassword").placeholder = t.loginPassPlaceholder;
    loginSubmit.textContent = t.loginBtn;

    document.getElementById("registerUsernameLabel").textContent = t.username;
    document.getElementById("registerPasswordLabel").textContent = t.password;
    document.getElementById("confirmPasswordLabel").textContent = t.confirmPassword;
    document.getElementById("registerUsername").placeholder = t.regUserPlaceholder;
    document.getElementById("registerPassword").placeholder = t.regPassPlaceholder;
    document.getElementById("confirmPassword").placeholder = t.confirmPassPlaceholder;
    registerSubmit.textContent = t.registerBtn;

    if (activeMode === "login") {
        document.getElementById("accountTitle").textContent = t.loginTitle;
        document.getElementById("accountSubtitle").textContent = t.loginSubtitle;
    } else {
        document.getElementById("accountTitle").textContent = t.registerTitle;
        document.getElementById("accountSubtitle").textContent = t.registerSubtitle;
    }

    document.querySelectorAll(".language-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });
}

document.querySelectorAll(".language-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        currentLang = btn.dataset.lang;
        sessionStorage.setItem("medikiosk_language", currentLang);
        applyTranslations();
    });
});

loginTab.addEventListener("click", () => {
    activeMode = "login";
    loginTab.classList.add("active");
    registerTab.classList.remove("active");
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    loginMessage.textContent = "";
    applyTranslations();
});

registerTab.addEventListener("click", () => {
    activeMode = "register";
    registerTab.classList.add("active");
    loginTab.classList.remove("active");
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    registerMessage.textContent = "";
    applyTranslations();
});

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const t = patientTranslations[currentLang];
    loginMessage.textContent = "";

    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;

    loginSubmit.disabled = true;
    loginSubmit.textContent = t.loggingIn;

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || data.message || "Login failed.");
        }

        if (data.role !== "patient") {
            throw new Error(t.notPatientAccount);
        }

        sessionStorage.setItem("medikiosk_token", data.token);
        sessionStorage.setItem("medikiosk_role", data.role);
        sessionStorage.setItem("medikiosk_user_id", String(data.user_id || ""));
        sessionStorage.setItem("medikiosk_username", username);

        window.location.href = "dashboard.html";
    } catch (error) {
        loginMessage.style.color = "#E43D12";
        loginMessage.textContent = error.message;
    } finally {
        loginSubmit.disabled = false;
        loginSubmit.textContent = t.loginBtn;
    }
});

registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const t = patientTranslations[currentLang];
    registerMessage.textContent = "";

    const username = document.getElementById("registerUsername").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirm = document.getElementById("confirmPassword").value;

    if (password !== confirm) {
        registerMessage.style.color = "#E43D12";
        registerMessage.textContent = t.passwordMismatch;
        return;
    }

    registerSubmit.disabled = true;
    registerSubmit.textContent = t.creatingAccount;

    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password, role: "patient" })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || data.message || "Registration failed.");
        }

        registerForm.reset();
        loginTab.click();
        loginMessage.style.color = "#2D6A4F";
        loginMessage.textContent = t.registerSuccess;
        document.getElementById("loginUsername").value = username;
    } catch (error) {
        registerMessage.style.color = "#E43D12";
        registerMessage.textContent = error.message;
    } finally {
        registerSubmit.disabled = false;
        registerSubmit.textContent = t.registerBtn;
    }
});

applyTranslations();