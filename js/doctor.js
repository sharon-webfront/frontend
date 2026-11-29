
/* =====================================
   MediKiosk - Doctor Dashboard
===================================== */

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


// 3. HELPER FUNCTION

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

    detailAvatar.textContent =
        patient.patient_name
            ? patient.patient_name.charAt(0).toUpperCase()
            : "P";

    detailPatientName.textContent =
        patient.patient_name || "Unknown Patient";

    detailPatientMeta.textContent =
        `${patient.age ?? "Age unavailable"} years · ${patient.gender || "Gender unavailable"}`;

    detailComplaint.textContent =
        formatPatientValue(patient.chief_complaint);

    detailSummary.textContent =
        formatPatientValue(patient.ai_summary);

    detailPain.textContent =
        formatPatientValue(patient.pain_assessment);

    detailMedications.textContent =
        formatPatientValue(patient.current_medications);

    detailAllergies.textContent =
        formatPatientValue(patient.allergies);

    approveCaseBtn.disabled =
        patient.is_verified_by_doctor === true;

    approveCaseBtn.textContent =
        patient.is_verified_by_doctor === true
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

    patientCases = Array.isArray(cases) ? cases : [];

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

        const isReviewed =
            patient.is_verified_by_doctor === true;

        row.dataset.status = isReviewed ? "reviewed" : "pending";
        row.style.cursor = "pointer";
        row.tabIndex = 0;
        row.setAttribute("role", "button");

        row.setAttribute(
            "aria-label",
            `View case for ${patient.patient_name || "Unknown Patient"}`
        );

        const patientCell = document.createElement("td");
        patientCell.textContent =
            patient.patient_name || "Unknown Patient";

        const complaintCell = document.createElement("td");
        complaintCell.textContent =
            patient.chief_complaint || "Not provided";

        const statusCell = document.createElement("td");
        statusCell.textContent =
            isReviewed ? "Reviewed" : "Pending";

        row.appendChild(patientCell);
        row.appendChild(complaintCell);
        row.appendChild(statusCell);

        function selectPatient() {

            patientTableBody.querySelectorAll("tr").forEach(function (otherRow) {
                otherRow.style.backgroundColor = "";
            });

            row.style.backgroundColor = "#D9D8B5";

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

    const pending = cases.filter(function (patient) {
        return patient.is_verified_by_doctor !== true;
    });

    const reviewed = cases.filter(function (patient) {
        return patient.is_verified_by_doctor === true;
    });

    const today = new Date().toDateString();

    const todaysCases = cases.filter(function (patient) {

        if (!patient.created_at) return false;

        const createdDate = new Date(patient.created_at);

        return !isNaN(createdDate.getTime()) &&
            createdDate.toDateString() === today;

    });

    totalPatients.textContent = cases.length;
    pendingCases.textContent = pending.length;
    reviewedCases.textContent = reviewed.length;
    todayCases.textContent = todaysCases.length;
}


// 8. SEARCH AND FILTER

function filterPatientRows() {

    const searchText =
        patientSearch.value.toLowerCase().trim();

    const selectedStatus = caseFilter.value;

    const rows = patientTableBody.querySelectorAll("tr");

    let visibleCount = 0;
    let selectedPatientVisible = false;

    rows.forEach(function (row) {

        const rowText = row.textContent.toLowerCase();
        const rowStatus = row.dataset.status || "";

        const matchesSearch = rowText.includes(searchText);

        const matchesStatus =
            selectedStatus === "all" ||
            rowStatus === selectedStatus;

        const shouldShow = matchesSearch && matchesStatus;

        row.style.display = shouldShow ? "" : "none";

        if (shouldShow) {
            visibleCount++;

            if (selectedCase && row === Array.from(rows).find(
                item => item.textContent.includes(
                    selectedCase.patient_name || "Unknown Patient"
                )
            )) {
                selectedPatientVisible = true;
            }
        }

    });

    caseCount.textContent =
        `${visibleCount} ${visibleCount === 1 ? "case" : "cases"}`;

    if (selectedCase && !selectedPatientVisible) {
        clearCaseDetails();
    }
}

patientSearch.addEventListener("input", filterPatientRows);
caseFilter.addEventListener("change", filterPatientRows);


// 9. VERIFY CASE SHEET

approveCaseBtn.disabled = true;

approveCaseBtn.addEventListener("click", function () {

    if (!selectedCase) {
        alert("Please select a patient first.");
        return;
    }

    if (selectedCase.is_verified_by_doctor === true) {
        alert("This case has already been verified.");
        return;
    }

    alert("Case verification will be enabled when the backend is integrated.");

});


// 10. DOWNLOAD PDF

downloadPdfBtn.disabled = true;

downloadPdfBtn.addEventListener("click", function () {

    if (!selectedCase) {
        alert("Please select a patient first.");
        return;
    }

    alert("PDF download will be enabled when the backend is integrated.");

});


// 11. LOGOUT

logoutBtn.addEventListener("click", function () {

    const confirmLogout = confirm("Are you sure you want to log out?");

    if (!confirmLogout) return;

    sessionStorage.removeItem("medikiosk_token");
    sessionStorage.removeItem("medikiosk_interview_id");

    window.location.href = "index.html";

});


// 12. INITIAL DASHBOARD STATE

clearCaseDetails();
updateOverviewCounts([]);
caseCount.textContent = "0 cases";
