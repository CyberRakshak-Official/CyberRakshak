
// CYBERRAKSHAK - MAIN JAVASCRIPT

// 1. URL FRAUD CHECKER
function checkURL() {
    const url = document.getElementById("url").value.toLowerCase();
    const result = document.getElementById("urlResult");

    if (!url.trim()) {
        result.innerText = "Please enter a website address.";
        return;
    }

    const suspicious = [
        "verify", "login", "claim", "free",
        "bonus", "otp", "password", "secure"
    ];

    const found = suspicious.filter(word => url.includes(word));

    result.innerText = found.length
        ? "Warning signs found: " + found.join(", ") +
          ". Verify this website independently."
        : "No common warning signs found. This does not prove safety.";
}

// 2. SMS FRAUD CHECKER
function checkSMS() {
    const sms = document.getElementById("sms").value.toLowerCase();
    const result = document.getElementById("smsResult");

    if (!sms.trim()) {
        result.innerText = "Please enter a message.";
        return;
    }

    const suspicious = [
        "share otp", "send otp", "account blocked",
        "urgent payment", "upi pin", "click this link",
        "win prize", "bank account blocked"
    ];

    const found = suspicious.filter(word => sms.includes(word));

    result.innerText = found.length
        ? "Suspicious phrases found: " + found.join(", ") +
          ". Do not share personal information."
        : "No common suspicious phrases found. This does not prove safety.";
}

// 3. VOICE FILE UPLOAD
function checkVoice() {
    const file = document.getElementById("voiceFile").files[0];
    const result = document.getElementById("voiceResult");

    if (!file) {
        result.innerText = "Please upload an audio file.";
        return;
    }

    result.innerText =
        "Audio uploaded successfully: " + file.name +
        ". AI voice-cloning detection is not connected yet.";
}

// 4. FACE IMAGE UPLOAD
function checkFace() {
    const file = document.getElementById("faceFile").files[0];
    const result = document.getElementById("faceResult");

    if (!file) {
        result.innerText = "Please upload an image.";
        return;
    }

    result.innerText =
        "Image uploaded successfully: " + file.name +
        ". AI deepfake detection is not connected yet.";
}

// 5. REPORT A SCAM
function reportScam() {
    const reportText = document.getElementById("reportText").value.trim();
    const result = document.getElementById("reportResult");

    if (reportText.length < 10) {
        result.innerText = "Please enter at least 10 characters.";
        return;
    }

    let reports = [];

    try {
        reports = JSON.parse(localStorage.getItem("cyberReports")) || [];
        if (!Array.isArray(reports)) reports = [];
    } catch (error) {
        reports = [];
    }

    reports.push({
        description: reportText,
        date: new Date().toLocaleString(),
        status: "Pending Review"
    });

    localStorage.setItem("cyberReports", JSON.stringify(reports));

    result.innerText = "Your demo report has been saved successfully.";
    document.getElementById("reportText").value = "";
}

// 6. ADMIN DASHBOARD
function viewReports() {
    const reportList = document.getElementById("reportList");

    let reports = [];

    try {
        reports = JSON.parse(localStorage.getItem("cyberReports")) || [];
        if (!Array.isArray(reports)) reports = [];
    } catch (error) {
        reports = [];
    }

    if (reports.length === 0) {
        reportList.innerText = "No reports found.";
        return;
    }

    reportList.innerHTML = "";

    reports.forEach((report, index) => {
        const item = document.createElement("div");
        const heading = document.createElement("h3");
        const description = document.createElement("p");
        const date = document.createElement("p");
        const status = document.createElement("p");

        heading.textContent = "Report " + (index + 1);
        description.textContent = "Description: " + report.description;
        date.textContent = "Date: " + report.date;
        status.textContent = "Status: " + report.status;

        item.append(heading, description, date, status);
        reportList.appendChild(item);
    });
}
