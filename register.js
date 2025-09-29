// Handle Donor Registration
document.getElementById("donor-registration-form").addEventListener("submit", function (e) {
    e.preventDefault();

    // Collect donor details
    const donorName = document.getElementById("donor-name").value;
    const donororganType = document.getElementById("organ-type").value;
    const donorEmail = document.getElementById("email").value;

    // Retrieve existing donors from localStorage
    const donors = JSON.parse(localStorage.getItem("donors")) || [];

    // Add the new donor to the list
    donors.push({
        id: donors.length + 1, // Auto-increment ID
        name: donorName,
        organType: donororganType,
        email: donorEmail,
        status: "Pending"
    });

    // Save the updated donor list to localStorage
    localStorage.setItem("donors", JSON.stringify(donors));

    // Show a success message
    alert("Donor registered successfully!");

    // Redirect to the home page
    window.location.href = "index.html";
});
