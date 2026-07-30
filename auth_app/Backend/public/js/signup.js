const signupForm = document.getElementById("signupForm");
const message = document.getElementById("message");

signupForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const username = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    message.textContent = "";

    // Password Match Validation
    if (password !== confirmPassword) {

        message.textContent = "Passwords do not match.";

        return;
    }

    try {

        const response = await fetch("/api/signup", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username,
                email,
                password
            })

        });

        const data = await response.json();

        message.textContent = data.message;

        if (response.ok) {

            signupForm.reset();

            setTimeout(() => {

                window.location.href = "/login";

            }, 1000);

        }

    } catch (error) {

        console.error(error);

        message.textContent = "Something went wrong.";

    }

});