
const params = new URLSearchParams(window.location.search);
const plan = params.get("plan");

if (plan) {
    const membershipSelect = document.getElementById("membership");

    if (membershipSelect) {
        membershipSelect.value = plan;
    }
}






const signupForm = document.getElementById("signup-form");

const successMessage = document.getElementById("success-message");

signupForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const membership = document.getElementById("membership").value.trim();

    if (
        name === "" ||
        email === "" ||
        phone === "" ||
        membership === ""
    ) {
        alert("Please fill out all fields.");

        return
    }

    successMessage.textContent = 
    "Thank you for joining Peak Fitness! We will contact you soon."

    signupForm.reset();
});