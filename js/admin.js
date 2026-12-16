
// TRIPORA ADMIN DASHBOARD

let adminFlights = JSON.parse(localStorage.getItem("adminFlights")) || [];

let adminBookings = JSON.parse(localStorage.getItem("myBookings")) || [];

// DASHBOARD STATISTICS

function updateAdminStats() {
    document.getElementById("adminTotalBookings").textContent =
        adminBookings.length;

    document.getElementById("adminConfirmedBookings").textContent =
        adminBookings.filter(b => b.bookingStatus === "Confirmed").length;

    document.getElementById("adminPassengers").textContent =
        adminBookings.reduce((total, b) => total + b.passengers.length, 0);

    const revenue = adminBookings
        .filter(b => b.paymentStatus === "Paid (Demo)")
        .reduce((total, b) => total + Number(b.totalAmount), 0);

    document.getElementById("adminRevenue").textContent =
        "₹" + revenue.toLocaleString("en-IN");
}

// ADD NEW FLIGHT

const addFlightForm = document.getElementById("addFlightForm");

addFlightForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const flight = {
        id: Date.now(),
        airline: document.getElementById("airlineName").value.trim(),
        flightNumber: document.getElementById("flightNumber").value.trim(),
        from: document.getElementById("flightFrom").value.trim(),
        to: document.getElementById("flightTo").value.trim(),
        departure: document.getElementById("flightDeparture").value,
        arrival: document.getElementById("flightArrival").value,
        duration: document.getElementById("flightDuration").value.trim(),
        price: Number(document.getElementById("flightPrice").value)
    };

    adminFlights.push(flight);

    localStorage.setItem("adminFlights", JSON.stringify(adminFlights));

    document.getElementById("adminMessage").textContent =
        "Flight added successfully!";

    addFlightForm.reset();

    displayAdminFlights();
});

// DISPLAY FLIGHTS

function displayAdminFlights() {
    const flightList = document.getElementById("adminFlightList");

    if (adminFlights.length === 0) {
        flightList.innerHTML = "<p>No additional flights added.</p>";
        return;
    }

    flightList.innerHTML = adminFlights.map(flight => `
        <div class="admin-flight-card">
            <div>
                <h3>${flight.airline} (${flight.flightNumber})</h3>
                <p>${flight.from} → ${flight.to}</p>
                <p>${flight.departure} - ${flight.arrival}</p>
                <p>Duration: ${flight.duration}</p>
                <strong>₹${flight.price.toLocaleString("en-IN")}</strong>
            </div>

            <button class="delete-flight-btn"
                onclick="deleteAdminFlight(${flight.id})">
                Delete Flight
            </button>
        </div>
    `).join("");
}

// DELETE FLIGHT

function deleteAdminFlight(id) {
    adminFlights = adminFlights.filter(flight => flight.id !== id);

    localStorage.setItem("adminFlights", JSON.stringify(adminFlights));

    displayAdminFlights();
}

// DISPLAY BOOKINGS

function displayAdminBookings() {
    const bookingList = document.getElementById("adminBookingList");

    if (adminBookings.length === 0) {
        bookingList.innerHTML = "<p>No bookings available.</p>";
        return;
    }

    bookingList.innerHTML = adminBookings.slice().reverse().map(booking => `
        <div class="admin-booking-card">
            <div>
                <h3>Booking ID: ${booking.bookingId}</h3>
                <p>Airline: ${booking.flight.airline}</p>
                <p>Route: ${booking.flight.search.from}
                    → ${booking.flight.search.to}</p>
                <p>Passengers: ${booking.passengers.length}</p>
                <p>Amount: ₹${booking.totalAmount.toLocaleString("en-IN")}</p>
                <p>Status: ${booking.bookingStatus}</p>
            </div>
        </div>
    `).join("");
}

// ADMIN LOGOUT

document.getElementById("adminLogout").addEventListener("click", function(event) {
    event.preventDefault();

    window.location.href = "index.html";
});

// INITIALIZE DASHBOARD

updateAdminStats();
displayAdminFlights();
displayAdminBookings();
