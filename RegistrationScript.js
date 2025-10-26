async function registration() {
    const form = document.getElementById("registrationForm"); // Get the form element
    const username = document.getElementById("un").value;
    const password = document.getElementById("pwd1").value;
    const confirmPassword = document.getElementById("pwd2").value;
    const contact = document.getElementById("phn").value;
    const email = document.getElementById("eml").value;

    // Check if passwords match
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    // Prepare data object
    const userData = {
        username,
        password,
        contact,
        email
    };

    try {
        // Send data to backend API
        const response = await fetch("http://localhost:3001/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        const result = await response.json();

        if (response.ok) {
            alert("Registration Successful!");
            form.reset(); // Reset form
            window.location.href = "index.html"; // Redirect to index.html after clicking OK
        } else {
            alert("Error: " + result.message);
        }
    } catch (error) {
        console.error("Error:", error);
        
    }
}
