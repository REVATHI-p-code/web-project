// Dummy Admin credentials
const adminCredentials = {
    username: "admin",
    password: "admin123"
};

// Handle Admin Login
document.getElementById("admin-login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Validate login credentials
    if (username === adminCredentials.username && password === adminCredentials.password) {
        // Set a session item to track that the admin is logged in
        localStorage.setItem("isAdminLoggedIn", "true");

        // Redirect to Admin Panel
        window.location.href = "admin.html";
    } else {
        // Show error message if credentials are incorrect
        alert("Invalid username or password. Please try again.");
    }
});
