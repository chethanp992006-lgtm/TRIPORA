
// Get booking details
const booking = JSON.parse(localStorage.getItem("currentBooking"));

const summary = document.getElementById("paymentSummary");
const paymentForm = document.getElementById("paymentForm");
const paymentMessage = document.getElementById("paymentMessage");

if (!booking) {
    alert("No booking found. Please book a flight first.");
    window.location.href = "index.html";
} else {
    summary.innerHTML = `
        <p><strong>Booking ID:</strong> ${booking.bookingId}</p>
        <p><strong>Airline:</strong> ${booking.flight.airline}</p>
        <p><strong>Flight:</strong> ${booking.flight.flightNumber}</p>
        <p><strong>Route:</strong> ${booking.flight.search.from} 
        → ${booking.flight.search.to}</p>
        <p><strong>Passengers:</strong> ${booking.passengers.length}</p>
        <p><strong>Seats:</strong> ${booking.seats.join(", ")}</p>
        <hr>
        <p>Flight Fare: ₹${booking.fare.toLocaleString("en-IN")}</p>
        <p>Tax: ₹${booking.tax.toLocaleString("en-IN")}</p>
        <h3>Total Amount: ₹${booking.totalAmount.toLocaleString("en-IN")}</h3>
    `;
}

// Switch payment fields
const paymentOptions = document.querySelectorAll(
    'input[name="paymentMethod"]'
);

paymentOptions.forEach(option => {
    option.addEventListener("change", function () {
        document.getElementById("upiFields").style.display =
            this.value === "UPI" ? "block" : "none";

        document.getElementById("cardFields").style.display =
            this.value === "Card" ? "block" : "none";
    });
});

// Handle demo payment
paymentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!booking) return;

    const method = document.querySelector(
        'input[name="paymentMethod"]:checked'
    ).value;

    if (method === "UPI") {
        const upiId = document.getElementById("upiId").value.trim();

        if (!/^[\w.-]+@[\w.-]+$/.test(upiId)) {
            paymentMessage.textContent = "Please enter a valid UPI ID.";
            return;
        }
    }

    if (method === "Card") {
        const name = document.getElementById("cardName").value.trim();
        const number = document.getElementById("cardNumber").value.trim();
        const expiry = document.getElementById("expiry").value;
        const cvv = document.getElementById("cvv").value.trim();

        if (!name || !/^\d{16}$/.test(number) ||
            !expiry || !/^\d{3,4}$/.test(cvv)) {
            paymentMessage.textContent =
                "Please enter valid demo card details.";
            return;
        }
    }

    // Simulate successful payment
    booking.paymentStatus = "Paid (Demo)";
    booking.paymentMethod = method;
    booking.bookingStatus = "Confirmed";
    booking.paymentDate = new Date().toLocaleString();

    // Save current booking
    localStorage.setItem("currentBooking", JSON.stringify(booking));

    // Save booking history
    let bookings = JSON.parse(localStorage.getItem("myBookings")) || [];

    bookings.push(booking);

    localStorage.setItem("myBookings", JSON.stringify(bookings));

    // Go to confirmation page
    window.location.href = "confirmation.html";
});
