document.addEventListener("DOMContentLoaded", () => {
    const donors = JSON.parse(localStorage.getItem("donors")) || [];
    const donorList = document.getElementById("donor-list");
    const registrationForm = document.getElementById("registration-form");

    // Render the list of donors
    const renderDonors = () => {
        donorList.innerHTML = "";
        donors.forEach((donor) => {
            const donorCard = `
                <div class="col-md-4 mb-4">
                    <div class="card shadow-lg border-light">
                        <div class="card-body">
                            <h5 class="card-title text-danger">${donor.name}</h5>
                        <p class="card-text"><strong>organ type:</strong> ${donor.OrganType}</p>
                            <p class="card-text"><strong>Email:</strong> ${donor.email}</p>
                        </div>
                    </div>
                </div>`;
            donorList.innerHTML += donorCard;
        });
    };

    // Handle Registration
    if (registrationForm) {
        registrationForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("register-name").value;
            const organType = document.getElementById("register-bloodGroup").value;
            const contact = document.getElementById("register-contact").value;
            const email = document.getElementById("register-email").value;
            const password = document.getElementById("register-password").value;

            const newDonor = { name, organType, contact, email, password };
            donors.push(newDonor);
            localStorage.setItem("donors", JSON.stringify(donors));

            alert("Donor registered successfully!");
            renderDonors();
            registrationForm.reset();
        });
    }

    // Render the list of donors on the home page
    renderDonors();
});
