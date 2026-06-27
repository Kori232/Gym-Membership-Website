
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contact-form");
    const successMessage = document.getElementById("success-message");

    if (!contactForm || !successMessage) {
        console.log("Contact form or message not found");
        return;
    }

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill out required fields.");
            return;
        }

        successMessage.textContent =
            "Thank you for contacting Peak Fitness! We'll get back to you soon.";

        successMessage.style.color = "lightgreen";
        successMessage.style.marginTop = "15px";

        contactForm.reset();

    });

});

