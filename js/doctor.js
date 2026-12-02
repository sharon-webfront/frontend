/* =====================================
   MediKiosk - Doctor Dashboard
   Connected to Flask Backend (Port 5000)
===================================== */

const API_URL = "http://127.0.0.1:5000/api";

const doctorToken = sessionStorage.getItem("medikiosk_token");

if (!doctorToken || sessionStorage.getItem("medikiosk_role") !== "doctor") {
    window.location.replace("doctor-login.html");
}

// 1. PAGE ELEMENTS
const patientSearch = document.getElementById("patientSearch");
const caseFilter = document.getElementById("caseFilter");
const patientTableBody = document.getElementById("patientTableBody");
const caseCount = document.getElementById("caseCount");

const totalPatients = document.getElementById("totalPatients");
const pendingCases = document.getElementById("pendingCases");
const reviewedCases = document.getElementById("reviewedCases");
const todayCases = document.getElementById("todayCases");

const caseEmptyState = document.getElementById("caseEmptyState");
const caseDetailsContent = document.getElementById("caseDetailsContent");

const detailAvatar = document.getElementById("detailAvatar");
const detailPatientName = document.getElementById("detailPatientName");
const detailPatientMeta = document.getElementById("detailPatientMeta");
const detailComplaint = document.getElementById("detailComplaint");
const detailSummary = document.getElementById("detailSummary");
const detailPain = document.getElementById("detailPain");
const detailMedications = document.getElementById("detailMedications");
const detailAllergies = document.getElementById("detailAllergies");

const approveCaseBtn = document.getElementById("approveCaseBtn");
const downloadPdfBtn = document.getElementById("downloadPdfBtn");
const logoutBtn = document.getElementById("logoutBtn");

// 2. DASHBOARD STATE
let patientCases = [];
let selectedCase = null;

// 3. PARSE CASE SHEET RECORD
function normalizeCaseSheet(raw) {
    const transcript = raw.raw_transcript || "";
    const metaMatch = transcript.match(/\[PATIENT_META\]\s*Name:\s*([^|]+)\|\s*Age:\s*([^|]+)\|\s*Gender:\s*([^|]+)\|\s*Pain:\s*([^\n]+)/);
    const summaryMatch = transcript.match(/\[AI_SUMMARY\]\s*([^\n]+)/);

    const parsedName = metaMatch ? metaMatch[1].trim() : null;
    const parsedAge = metaMatch ? metaMatch[2].trim() : null;
    const parsedGender = metaMatch ? metaMatch[3].trim() : null;
    const parsedPain = metaMatch ? metaMatch[4].trim() : null;
    const parsedSummary = summaryMatch ? summaryMatch[1].trim() : null;

    return {
        ...raw,
        resolved_name: raw.patient_name || parsedName || raw.patient_username || `Patient #${raw.patient_id || raw.id}`,
        resolved_age: raw.age ?? (parsedAge && parsedAge !== "N/A" ? parsedAge : "Age unavailable"),
        resolved_gender: raw.gender || parsedGender || "Gender unavailable",
        resolved_pain: raw.pain_assessment || parsedPain || "Not reported",
        resolved_summary: raw.ai_summary || parsedSummary || (transcript ? transcript.replace(/\[PATIENT_META\][^\n]*\n?/, "").replace(/\[AI_SUMMARY\][^\n]*\n?/, "").trim() : "No summary available.")
    };
}

function formatPatientValue(value) {
    if (value === null || value === undefined || value === "") {
        return "Not provided";
    }
    if (Array.isArray(value)) {
        return value.length ? value.join(", ") : "None recorded";
    }
    if (typeof value === "object") {
        return Object.entries(value)
            .map(([key, item]) => `${key}: ${item}`)
            .join(", ");
    }
    return String(value);
}

// 4. DISPLAY SELECTED CASE
function displayCaseDetails(patient) {
    if (!patient) return;
    selectedCase = patient;

    caseEmptyState.classList.add("hidden");
    caseDetailsContent.classList.remove("hidden");

    detailAvatar.textContent = patient.resolved_name
        ? patient.resolved_name.charAt(0).toUpperCase()
        : "P";

    detailPatientName.textContent = patient.resolved_name;
    detailPatientMeta.textContent =
        `${patient.resolved_age} yrs · ${patient.resolved_gender}${patient.duration ? ` · Duration: ${patient.duration}` : ""}`;

    detailComplaint.textContent = formatPatientValue(patient.chief_complaint);
    detailSummary.textContent = formatPatientValue(patient.resolved_summary);
    detailPain.textContent = formatPatientValue(patient.resolved_pain);
    detailMedications.textContent = formatPatientValue(patient.current_medications);
    detailAllergies.textContent = formatPatientValue(patient.allergies);

    approveCaseBtn.disabled = patient.is_verified_by_doctor === true;
    approveCaseBtn.textContent = patient.is_verified_by_doctor === true
        ? "Already Verified"
        : "Verify Case Sheet";

    downloadPdfBtn.disabled = false;
}

// 5. CLEAR SELECTED CASE
function clearCaseDetails() {
    selectedCase = null;
    caseEmptyState.classList.remove("hidden");
    caseDetailsContent.classList.add("hidden");
    approveCaseBtn.disabled = true;
    downloadPdfBtn.disabled = true;
}

// 6. RENDER PATIENT CASES
function renderPatientCases(cases) {
    patientCases = Array.isArray(cases) ? cases.map(normalizeCaseSheet) : [];
    patientTableBody.innerHTML = "";

    if (patientCases.length === 0) {
        patientTableBody.innerHTML = `
            <tr>
                <td colspan="3" class="empty-state">
                    No patient cases available.
                </td>
            </tr>
        `;
        clearCaseDetails();
        updateOverviewCounts([]);
        caseCount.textContent = "0 cases";
        return;
    }

    patientCases.forEach(function (patient) {
        const row = document.createElement("tr");
        const isReviewed = patient.is_verified_by_doctor === true;

        row.dataset.status = isReviewed ? "reviewed" : "pending";
        row.dataset.caseId = String(patient.id);
        row.style.cursor = "pointer";
        row.tabIndex = 0;
        row.setAttribute("role", "button");
        row.setAttribute("aria-label", `View case for ${patient.resolved_name}`);

        const patientCell = document.createElement("td");
        patientCell.textContent = patient.resolved_name;

        const complaintCell = document.createElement("td");
        complaintCell.textContent = patient.chief_complaint || "Not provided";

        const statusCell = document.createElement("td");
        statusCell.innerHTML = `<span class="status-badge ${isReviewed ? "status-reviewed" : "status-pending"}">${isReviewed ? "Reviewed" : "Pending"}</span>`;

        row.appendChild(patientCell);
        row.appendChild(complaintCell);
        row.appendChild(statusCell);

        function selectPatient() {
            patientTableBody.querySelectorAll("tr").forEach(otherRow => {
                otherRow.classList.remove("selected");
            });
            row.classList.add("selected");
            displayCaseDetails(patient);
        }

        row.addEventListener("click", selectPatient);
        row.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                selectPatient();
            }
        });

        patientTableBody.appendChild(row);
    });

    updateOverviewCounts(patientCases);
    filterPatientRows();
}

// 7. UPDATE OVERVIEW COUNTS
function updateOverviewCounts(cases) {
    const pending = cases.filter(p => p.is_verified_by_doctor !== true);
    const reviewed = cases.filter(p => p.is_verified_by_doctor === true);
    const today = new Date().toDateString();

    const todaysCases = cases.filter(p => {
        if (!p.created_at) return false;
        const createdDate = new Date(p.created_at);
        return !isNaN(createdDate.getTime()) && createdDate.toDateString() === today;
    });

    totalPatients.textContent = cases.length;
    pendingCases.textContent = pending.length;
    reviewedCases.textContent = reviewed.length;
    todayCases.textContent = todaysCases.length;
}

// 8. SEARCH AND FILTER
function filterPatientRows() {
    const searchText = patientSearch.value.toLowerCase().trim();
    const selectedStatus = caseFilter.value;
    const rows = patientTableBody.querySelectorAll("tr");

    let visibleCount = 0;
    let selectedPatientVisible = false;

    rows.forEach(function (row) {
        const rowText = row.textContent.toLowerCase();
        const rowStatus = row.dataset.status || "";
        const matchesSearch = rowText.includes(searchText);
        const matchesStatus = selectedStatus === "all" || rowStatus === selectedStatus;
        const shouldShow = matchesSearch && matchesStatus;

        row.style.display = shouldShow ? "" : "none";

        if (shouldShow) {
            visibleCount++;
            if (selectedCase && row.dataset.caseId === String(selectedCase.id)) {
                selectedPatientVisible = true;
            }
        }
    });

    caseCount.textContent = `${visibleCount} ${visibleCount === 1 ? "case" : "cases"}`;

    if (selectedCase && !selectedPatientVisible) {
        clearCaseDetails();
    }
}

patientSearch.addEventListener("input", filterPatientRows);
caseFilter.addEventListener("change", filterPatientRows);

// 9. VERIFY CASE SHEET
approveCaseBtn.addEventListener("click", async function () {
    if (!selectedCase) {
        alert("Please select a patient first.");
        return;
    }

    if (selectedCase.is_verified_by_doctor === true) {
        alert("This case is already verified.");
        return;
    }

    try {
        approveCaseBtn.disabled = true;
        approveCaseBtn.textContent = "Verifying...";

        const response = await fetch(
            `${API_URL}/case-sheets/${selectedCase.id}/approve`,
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${doctorToken}`
                }
            }
        );

        const resData = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(resData.error || "Case verification failed.");
        }

        alert("Case sheet verified successfully!");
        await loadPatientCases();
        clearCaseDetails();
    } catch (error) {
        console.error("Case verification error:", error);
        alert(error.message);
    } finally {
        approveCaseBtn.textContent = "Verify Case Sheet";
    }
});

// 10. DOWNLOAD PDF
downloadPdfBtn.disabled = true;

downloadPdfBtn.addEventListener("click", async function () {
    if (!selectedCase) {
        alert("Please select a patient first.");
        return;
    }

    try {
        downloadPdfBtn.disabled = true;
        downloadPdfBtn.textContent = "Downloading...";

        const response = await fetch(
            `${API_URL}/case-sheets/${selectedCase.id}/pdf`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${doctorToken}`
                }
            }
        );

        if (!response.ok) {
            throw new Error("Unable to download the case sheet PDF.");
        }

        const pdfBlob = await response.blob();
        const downloadUrl = URL.createObjectURL(pdfBlob);

        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download = `case-sheet-${selectedCase.id}.pdf`;

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(downloadUrl);
    } catch (error) {
        console.error("PDF download error:", error);
        alert(error.message);
    } finally {
        downloadPdfBtn.disabled = false;
        downloadPdfBtn.textContent = "Download PDF";
    }
});

// 11. LOGOUT
logoutBtn.addEventListener("click", function () {
    const confirmLogout = confirm("Are you sure you want to log out?");
    if (!confirmLogout) return;

    sessionStorage.removeItem("medikiosk_token");
    sessionStorage.removeItem("medikiosk_role");
    sessionStorage.removeItem("medikiosk_user_id");
    sessionStorage.removeItem("medikiosk_username");
    sessionStorage.removeItem("medikiosk_interview_id");

    window.location.href = "index.html";
});

// 12. INITIAL DASHBOARD STATE & LOAD
clearCaseDetails();
updateOverviewCounts([]);
caseCount.textContent = "0 cases";

async function loadPatientCases() {
    try {
        const response = await fetch(`${API_URL}/case-sheets`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${doctorToken}`
            }
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || data.message || "Unable to load patient cases.");
        }

        renderPatientCases(data.case_sheets);
    } catch (error) {
        console.error("Patient cases loading error:", error);
        alert(error.message);
    }
}

loadPatientCases();