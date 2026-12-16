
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

flightForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const trip = document.querySelector(
        'input[name="trip"]:checked'
    ).value;

    const fromCity = from.value.trim();
    const toCity = to.value.trim();

    const departureDate = departure.value;
    const returnDateValue = returnDate.value;

    // Check departure and destination
    if (fromCity.toLowerCase() === toCity.toLowerCase()) {

        alert("Departure and destination cities cannot be the same.");
        return;

    }

    // Check departure date
    if (departureDate < today) {

        alert("Please select a valid departure date.");
        return;

    }

    // Check return date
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

    // Save search details
    const flightSearch = {

        trip: trip,

        from: fromCity,

        to: toCity,

        departure: departureDate,

        returnDate: trip === "roundtrip"
            ? returnDateValue
            : "",

        passengers: Number(passengers.value),

        travelClass: travelClass.value

    };

    localStorage.setItem(
        "flightSearch",
        JSON.stringify(flightSearch)
    );

    // Open flight results page
    window.location.href = "flights.html";

});

// USER LOGIN NAVIGATION

const loggedInUser = JSON.parse(localStorage.getItem("triporaUser"));

const loginLink = document.getElementById("loginLink");
const registerLink = document.getElementById("registerLink");
const userWelcome = document.getElementById("userWelcome");
const logoutLink = document.getElementById("logoutLink");

if (loggedInUser) {
    loginLink.style.display = "none";
    registerLink.style.display = "none";

    userWelcome.style.display = "inline";
    userWelcome.textContent = "Welcome, " + loggedInUser.name;

    logoutLink.style.display = "inline";
}

logoutLink.addEventListener("click", function(event) {
    event.preventDefault();

    localStorage.removeItem("triporaUser");

    window.location.href = "index.html";
});
