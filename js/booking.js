
// ===== GET SELECTED FLIGHT =====

const selectedFlight = JSON.parse(
    localStorage.getItem("selectedFlight")
);

const passengerFields = document.getElementById("passengerFields");
const seatMap = document.getElementById("seatMap");
const passengerForm = document.getElementById("passengerForm");


// ===== CHECK FLIGHT DETAILS =====

if (!selectedFlight) {

    alert("Please select a flight first.");

    window.location.href = "index.html";

} else {

    const search = selectedFlight.search;

    const passengerCount = search.passengers;

    // ===== DISPLAY FLIGHT DETAILS =====

    document.getElementById("bookingFlightDetails").innerHTML = `
        <h3>${selectedFlight.airline}</h3>
        <p><strong>Flight:</strong> ${selectedFlight.number}</p>
        <p><strong>Route:</strong> ${search.from} → ${search.to}</p>
        <p><strong>Departure:</strong> ${selectedFlight.departure}</p>
        <p><strong>Arrival:</strong> ${selectedFlight.arrival}</p>
        <p><strong>Date:</strong> ${search.departure}</p>
        <p><strong>Class:</strong> ${search.travelClass}</p>
        <p><strong>Passengers:</strong> ${passengerCount}</p>
    `;


    // ===== FARE CALCULATION =====

    const flightFare = selectedFlight.price;

    const tax = Math.round(flightFare * 0.05);

    const totalAmount = flightFare + tax;

    document.getElementById("flightFare").textContent =
        "₹" + flightFare.toLocaleString("en-IN");

    document.getElementById("taxAmount").textContent =
        "₹" + tax.toLocaleString("en-IN");

    document.getElementById("totalAmount").textContent =
        "₹" + totalAmount.toLocaleString("en-IN");


    // ===== GENERATE PASSENGER FORMS =====

    for (let i = 1; i <= passengerCount; i++) {

        passengerFields.innerHTML += `
            <div class="passenger-card">

                <h3>Passenger ${i}</h3>

                <div class="passenger-grid">

                    <div class="booking-input">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name${i}"
                            placeholder="Enter full name"
                            required
                            pattern="[A-Za-z ]{2,50}"
                            title="Enter a valid name using letters only">
                    </div>

                    <div class="booking-input">
                        <label>Age</label>
                        <input
                            type="number"
                            name="age${i}"
                            placeholder="Enter age"
                            min="1"
                            max="120"
                            required>
                    </div>

                    <div class="booking-input">
                        <label>Gender</label>
                        <select name="gender${i}" required>
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div class="booking-input">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email${i}"
                            placeholder="Enter email"
                            required>
                    </div>

                    <div class="booking-input">
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            name="phone${i}"
                            placeholder="10 digit phone number"
                            pattern="[0-9]{10}"
                            maxlength="10"
                            required>
                    </div>

                </div>

            </div>
        `;

    }


    // ===== SEAT SELECTION =====

    const selectedSeats = [];

    const occupiedSeats = ["1B", "2C", "3A", "4C"];

    const rows = 6;

    const columns = ["A", "B", "C", "", "D", "E", "F"];

    for (let row = 1; row <= rows; row++) {

        columns.forEach(column => {

            if (column === "") {

                const aisle = document.createElement("div");
                aisle.className = "seat-aisle";

                seatMap.appendChild(aisle);

            } else {

                const seatNumber = row + column;

                const seat = document.createElement("button");

                seat.type = "button";
                seat.className = "seat";
                seat.textContent = seatNumber;

                if (occupiedSeats.includes(seatNumber)) {

                    seat.classList.add("occupied");
                    seat.disabled = true;

                }

                seat.addEventListener("click", function () {

                    if (selectedSeats.includes(seatNumber)) {

                        selectedSeats.splice(
                            selectedSeats.indexOf(seatNumber), 1
                        );

                        seat.classList.remove("selected");

                    } else {

                        if (selectedSeats.length >= passengerCount) {

                            alert(
                                "You can select only " +
                                passengerCount + " seats."
                            );

                            return;

                        }

                        selectedSeats.push(seatNumber);

                        seat.classList.add("selected");

                    }

                    document.getElementById("seatMessage").textContent =
                        selectedSeats.length + " of " +
                        passengerCount + " seats selected";

                });

                seatMap.appendChild(seat);

            }

        });

    }


    // ===== FORM SUBMISSION =====

    passengerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (selectedSeats.length !== passengerCount) {

            alert(
                "Please select " + passengerCount +
                " seat(s) before continuing."
            );

            return;

        }

        const passengers = [];

        for (let i = 1; i <= passengerCount; i++) {

            const name = passengerForm.elements["name" + i].value.trim();
            const age = passengerForm.elements["age" + i].value;
            const gender = passengerForm.elements["gender" + i].value;
            const email = passengerForm.elements["email" + i].value.trim();
            const phone = passengerForm.elements["phone" + i].value;

            passengers.push({
                name: name,
                age: age,
                gender: gender,
                email: email,
                phone: phone,
                seat: selectedSeats[i - 1]
            });

        }

        const booking = {

            flight: selectedFlight,

            passengers: passengers,

            seats: selectedSeats,

            fare: flightFare,

            tax: tax,

            totalAmount: totalAmount,

            bookingStatus: "Pending Payment",

            bookingId: "TRP" + Date.now()

        };

        localStorage.setItem(
            "currentBooking",
            JSON.stringify(booking)
        );

        window.location.href = "payment.html";

    });

}
