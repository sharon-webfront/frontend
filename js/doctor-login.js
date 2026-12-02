/* =====================================
   MediKiosk - Doctor Portal Login
   Backend Connected (Port 5000)
===================================== */

const API_URL = "http://127.0.0.1:5000/api";

const doctorLoginForm = document.getElementById("doctorLoginForm");
const doctorLoginMessage = document.getElementById("doctorLoginMessage");
const doctorLoginSubmit = document.getElementById("doctorLoginSubmit");

doctorLoginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    doctorLoginMessage.textContent = "";

    const username = document.getElementById("doctorUsername").value.trim();
    const password = document.getElementById("doctorPassword").value;

    doctorLoginSubmit.disabled = true;
    doctorLoginSubmit.textContent = "Signing in...";

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || data.message || "Invalid credentials.");
        }

        if (data.role !== "doctor") {
            throw new Error("Access denied: This account does not have doctor privileges.");
        }

        sessionStorage.setItem("medikiosk_token", data.token);
        sessionStorage.setItem("medikiosk_role", data.role);
        sessionStorage.setItem("medikiosk_user_id", String(data.user_id || ""));
        sessionStorage.setItem("medikiosk_username", username);

        window.location.href = "doctor.html";
    } catch (error) {
        doctorLoginMessage.style.color = "#A33A2B";
        doctorLoginMessage.textContent = error.message;
    } finally {
        doctorLoginSubmit.disabled = false;
        doctorLoginSubmit.textContent = "Sign in to Doctor Dashboard";
    }
});