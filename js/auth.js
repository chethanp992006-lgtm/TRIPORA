
// TRIPORA USER AUTHENTICATION
const API_URL = "https://tripora-backend-vlyz.onrender.com/api";

// USER REGISTRATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");

        message.textContent = "";

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            return;
        }

        if (password.length < 8) {
            message.textContent = "Password must contain at least 8 characters.";
            return;
        }

        try {
            const response = await fetch(`${API_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    full_name: name,
                    email: email,
                    phone: phone,
                    password: password
                })
            });

            const result = await response.json();

            if (!response.ok) {
                message.textContent = result.message || "Registration failed!";
                return;
            }

            alert("Registration successful! Please login.");
            window.location.href = "login.html";

        } catch (error) {
            console.error("Registration Error:", error);
            message.textContent = "Cannot connect to server. Please try again.";
        }
    });
}


// USER LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const message = document.getElementById("loginMessage");

        message.textContent = "";

        try {
            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const result = await response.json();

            if (!response.ok) {
                message.textContent = result.message || "Invalid email or password!";
                return;
            }

            // Save login information
            localStorage.setItem("triporaToken", result.token);

            localStorage.setItem("triporaUser", JSON.stringify({
                id: result.user.id,
                name: result.user.full_name,
                email: result.user.email,
                phone: result.user.phone,
                role: result.user.role
            }));

            const nextPage = localStorage.getItem("triporaAfterLogin");

localStorage.removeItem("triporaAfterLogin");

window.location.href = nextPage || "index.html";

        } catch (error) {
            console.error("Login Error:", error);
            message.textContent = "Cannot connect to server. Please try again.";
        }
    });
}
