// Check if the admin is logged in
if (!localStorage.getItem("isAdminLoggedIn")) {
    // If not logged in, redirect to the login page
    window.location.href = "admin-login.html";
}

// Load donor data from localStorage
const donors = JSON.parse(localStorage.getItem("donors")) || [];

// Function to render donors in the admin panel
function renderDonors() {
    const donorList = document.getElementById("donor-list");
    donorList.innerHTML = "";

    if (donors.length === 0) {
        donorList.innerHTML = "<p class='text-center'>No donors available.</p>";
        return;
    }

    donors.forEach(donor => {
        const donorCard = document.createElement("div");
        donorCard.classList.add("card", "mb-3");

        donorCard.innerHTML = `
            <div class="card-body">
                <h5 class="card-title">${donor.name}</h5>
                <p class="card-text">Organ Type: ${donor.OrganType}</p>
                <p class="card-text">Email: ${donor.email}</p>
                <p class="card-text">Status: <span class="badge ${donor.status === "Approved" ? "bg-success" : donor.status === "Denied" ? "bg-danger" : "bg-warning"}">${donor.status}</span></p>
                <button class="btn btn-success" onclick="approveDonor(${donor.id})">Approve</button>
                <button class="btn btn-danger" onclick="denyDonor(${donor.id})">Deny</button>
            </div>
        `;

        donorList.appendChild(donorCard);
    });
}

// Approve donor
function approveDonor(id) {
    const donor = donors.find(d => d.id === id);
    if (donor) {
        donor.status = "Approved";
        localStorage.setItem("donors", JSON.stringify(donors)); // Update localStorage
        renderDonors(); // Re-render the list
    }
}

// Deny donor
function denyDonor(id) {
    const donor = donors.find(d => d.id === id);
    if (donor) {
        donor.status = "Denied";
        localStorage.setItem("donors", JSON.stringify(donors)); // Update localStorage
        renderDonors(); // Re-render the list
    }
}

// Render donors on page load
renderDonors();

// Logout function
function logout() {
    localStorage.removeItem("isAdminLoggedIn");
    window.location.href = "admin-login.html";
}
