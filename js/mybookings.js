
// Get saved bookings
const bookings = JSON.parse(localStorage.getItem("myBookings")) || [];

const bookingsList = document.getElementById("bookingsList");

// Update dashboard statistics
document.getElementById("totalBookings").textContent = bookings.length;

document.getElementById("confirmedBookings").textContent =
    bookings.filter(b => b.bookingStatus === "Confirmed").length;

document.getElementById("totalPassengers").textContent =
    bookings.reduce((total, b) => total + b.passengers.length, 0);

// Display empty message
if (bookings.length === 0) {
    bookingsList.innerHTML = `
        <div class="empty-bookings">
            <h3>No Bookings Found</h3>
            <p>You have not booked any flights yet.</p>
            <br>
            <a href="index.html" class="new-booking-btn">
                Explore Flights
            </a>
        </div>
    `;
} else {

    // Display bookings from newest to oldest
    bookingsList.innerHTML = bookings.slice().reverse().map((booking, index) => {
        const flight = booking.flight;
        const search = flight.search;

        return `
            <div class="booking-card">

                <div class="booking-card-header">
                    <div>
                        <h3>${flight.airline}</h3>
                        <p>Booking ID: ${booking.bookingId}</p>
                    </div>

                    <span class="booking-status">
                        ${booking.bookingStatus}
                    </span>
                </div>

                <div class="booking-route">
                    <div>
                        <h2>${search.from}</h2>
                        <p>${flight.departure}</p>
                    </div>

                    <div class="arrow">✈ →</div>

                    <div>
                        <h2>${search.to}</h2>
                        <p>${flight.arrival}</p>
                    </div>
                </div>

                <div class="booking-card-footer">
                    <div>
                        <p><strong>Flight:</strong> ${flight.flightNumber}</p>
                        <p><strong>Date:</strong> ${search.departure}</p>
                        <p><strong>Passengers:</strong> ${booking.passengers.length}</p>
                        <p><strong>Amount:</strong> ₹${booking.totalAmount.toLocaleString("en-IN")}</p>
                    </div>

                    <button class="ticket-link"
                        onclick="viewTicket('${booking.bookingId}')">
                        View Ticket
                    </button>
                </div>

            </div>
        `;
    }).join("");
}

// Open selected ticket
function viewTicket(bookingId) {
    const selectedBooking = bookings.find(
        booking => booking.bookingId === bookingId
    );

    if (selectedBooking) {
        localStorage.setItem(
            "currentBooking",
            JSON.stringify(selectedBooking)
        );

        window.location.href = "confirmation.html";
    }
}
