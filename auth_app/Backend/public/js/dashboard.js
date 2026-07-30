const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", async () => {

    try {

        const response = await fetch("/logout", {

            method: "POST"

        });

        const result = await response.json();

        alert(result.message);

        window.location.href = "/login";

    }

    catch (error) {

        console.log(error);

    }

});