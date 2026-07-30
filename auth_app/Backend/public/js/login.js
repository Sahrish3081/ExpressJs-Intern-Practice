const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    message.textContent = "";

    try {

        const response = await fetch("/api/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });

        const data = await response.json();

        if (response.status === 404) {

            message.textContent = data.message;

            setTimeout(() => {
                window.location.href = "/signup";
            }, 1500);

            return;
        }

        if (response.status === 401) {

            message.textContent = data.message;

            return;
        }

        if (response.ok) {

            message.textContent = data.message;

            setTimeout(() => {
                window.location.href = "/dashboard";
            }, 1000);

        }

    } catch (error) {

        console.error(error);

        message.textContent = "Something went wrong.";

    }

});