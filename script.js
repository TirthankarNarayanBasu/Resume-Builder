function generateResume() {
    // Get user input
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let objective = document.getElementById("objective").value;
    let education = document.getElementById("education").value;
    let skills = document.getElementById("skills").value;
    let experience = document.getElementById("experience").value;
    // Display resume details
    document.getElementById("previewName").innerText =
        name || "Your Name";
    document.getElementById("previewContact").innerText =
        [email, phone, address].filter(Boolean).join(" | ") ||
        "Email | Phone | Address";
    document.getElementById("previewObjective").innerText =
        objective || "Your objective will appear here.";
    document.getElementById("previewEducation").innerText =
        education || "Your education will appear here.";
    document.getElementById("previewSkills").innerText =
        skills || "Your skills will appear here.";
    document.getElementById("previewExperience").innerText =
        experience || "Your experience will appear here.";
}
// Download Resume as PDF
function downloadResume() {
    window.print();
}
