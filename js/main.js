
// ===== GET HTML ELEMENTS =====

const flightForm = document.getElementById("flightForm");

const from = document.getElementById("from");
const to = document.getElementById("to");

const departure = document.getElementById("departure");
const returnDate = document.getElementById("returnDate");

const passengers = document.getElementById("passengers");
const travelClass = document.getElementById("travelClass");

const tripOptions = document.querySelectorAll(
    'input[name="trip"]'
);

// ===== SET TODAY'S DATE =====

const today = new Date().toISOString().split("T")[0];

departure.min = today;
returnDate.min = today;

returnDate.disabled = true;

// ===== ONE WAY / ROUND TRIP =====

tripOptions.forEach(option => {

    option.addEventListener("change", function () {

        if (this.value === "roundtrip") {
            returnDate.disabled = false;
            returnDate.required = true;
        } else {
            returnDate.disabled = true;
            returnDate.required = false;
            returnDate.value = "";
        }

    });

});

// ===== UPDATE RETURN DATE MINIMUM =====

departure.addEventListener("change", function () {

    returnDate.min = this.value;

    if (returnDate.value && returnDate.value < this.value) {
        returnDate.value = "";
    }

});

// ===== FLIGHT SEARCH FORM =====

if (flightForm) {

    flightForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const selectedTrip = document.querySelector(
            'input[name="trip"]:checked'
        );

        if (!selectedTrip) {
            alert("Please select a trip type.");
            return;
        }

        const trip = selectedTrip.value;

        const fromCity = from.value.trim();
        const toCity = to.value.trim();

        const departureDate = departure.value;
        const returnDateValue = returnDate.value;

        if (fromCity.toLowerCase() === toCity.toLowerCase()) {
            alert("Departure and destination cities cannot be the same.");
            return;
        }

        if (departureDate < today || !departureDate) {
            alert("Please select a valid departure date.");
            return;
        }

        if (trip === "roundtrip") {

            if (!returnDateValue) {
                alert("Please select your return date.");
                return;
            }

            if (returnDateValue < departureDate) {
                alert("Return date cannot be before departure date.");
                return;
            }

        }

        // Save flight search details

        const flightSearch = {
            trip: trip,
            from: fromCity,
            to: toCity,
            departure: departureDate,
            returnDate: trip === "roundtrip" ? returnDateValue : "",
            passengers: Number(passengers.value),
            travelClass: travelClass.value
        };

        localStorage.setItem(
            "flightSearch",
            JSON.stringify(flightSearch)
        );

        // Check login status

        const loggedInUser = JSON.parse(
            localStorage.getItem("triporaUser") || "null"
        );

        const token = localStorage.getItem("triporaToken");

        if (loggedInUser && token) {

            window.location.href = "flights.html";

        } else {

            localStorage.setItem("triporaAfterLogin", "flights.html");

            window.location.href = "login.html";

        }

    });

}

// ===== USER LOGIN NAVIGATION =====

const loggedInUser = JSON.parse(
    localStorage.getItem("triporaUser") || "null"
);

const loginLink = document.getElementById("loginLink");
const registerLink = document.getElementById("registerLink");
const userWelcome = document.getElementById("userWelcome");
const logoutLink = document.getElementById("logoutLink");

if (loggedInUser) {

    if (loginLink) loginLink.style.display = "none";
    if (registerLink) registerLink.style.display = "none";

    if (userWelcome) {
        userWelcome.style.display = "inline";
        userWelcome.textContent = "Welcome, " + loggedInUser.name;
    }

    if (logoutLink) logoutLink.style.display = "inline";

}

// ===== USER LOGOUT =====

if (logoutLink) {

    logoutLink.addEventListener("click", function(event) {

        event.preventDefault();

        localStorage.removeItem("triporaUser");
        localStorage.removeItem("triporaToken");
        localStorage.removeItem("triporaAfterLogin");

        window.location.href = "index.html";

    });

}