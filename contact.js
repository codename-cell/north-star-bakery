document.getElementById("contactForm").addEventListener("submit", function(event) {

    let valid = true;

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("pickupError").textContent = "";

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const pickup = document.getElementById("pickup").value;

    if (name === "") {
        document.getElementById("nameError").textContent =
            "Please enter your name.";
        valid = false;
    }

    if (email === "") {
        document.getElementById("emailError").textContent =
            "Please enter your email.";
        valid = false;
    }

    if (pickup === "") {
        document.getElementById("pickupError").textContent =
            "Please select a pickup date.";
        valid = false;
    }

    if (!valid) {
        event.preventDefault();
    }
});