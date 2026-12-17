
const search = JSON.parse(localStorage.getItem("flightSearch"));
const flightList = document.getElementById("flightList");

if (!search) {
    alert("Please search for a flight first.");
    window.location.href = "index.html";
} else {

    // Display journey details
    document.getElementById("fromCity").textContent = search.from;
    document.getElementById("toCity").textContent = search.to;

    document.getElementById("travelDate").textContent = search.departure;

    document.getElementById("returnTravelDate").textContent =
        search.trip === "roundtrip" ? search.returnDate : "One Way";

    document.getElementById("passengerCount").textContent =
        search.passengers;

    // Calculate ticket price
    let multiplier = 1;

    if (search.travelClass === "Business") {
        multiplier = 2.5;
    } else if (search.travelClass === "First Class") {
        multiplier = 4;
    }

    // Convert database time into readable time
    function formatTime(dateValue) {
        return new Date(dateValue).toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });
    }

    // Load flights from Neon database
    async function loadFlights() {
        try {
            flightList.innerHTML = "<p>Loading flights...</p>";

           const response = await fetch(
    "https://tripora-backend-vlyz.onrender.com/api/flights"
);
            

            if (!response.ok) {
                throw new Error("Unable to load flights");
            }

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.message);
            }

            // Convert database fields into website fields
            const flights = result.flights.map(flight => ({
                id: flight.id,
                airline: flight.airline,
                number: flight.flight_number,
                departure: formatTime(flight.departure_time),
                arrival: formatTime(flight.arrival_time),
                duration: flight.duration,
                price: Number(flight.price),
                from: flight.departure_city,
                to: flight.arrival_city
            }));

            // Filter flights according to searched route
            const matchingFlights = flights.filter(flight =>
                flight.from.toLowerCase() === search.from.toLowerCase() &&
                flight.to.toLowerCase() === search.to.toLowerCase()
            );

            document.getElementById("flightCount").textContent =
                matchingFlights.length + " Flights Found";

            if (matchingFlights.length === 0) {
                flightList.innerHTML = `
                    <div class="flight-card">
                        <h3>No flights found</h3>
                        <p>Try another route.</p>
                    </div>
                `;
                return;
            }

            // Display flight cards
            flightList.innerHTML = matchingFlights.map((flight, index) => {

                const totalPrice = Math.round(
                    flight.price * search.passengers * multiplier
                );

                return `
                <div class="flight-card">

                    <div class="airline-info">
                        <div class="airline-logo">✈</div>
                        <div>
                            <h3>${flight.airline}</h3>
                            <p>${flight.number}</p>
                        </div>
                    </div>

                    <div class="flight-timing">
                        <div class="time-block">
                            <h3>${flight.departure}</h3>
                            <p>${flight.from}</p>
                        </div>

                        <div class="duration">
                            <p>${flight.duration}</p>
                            <div class="duration-line"></div>
                            <small>Non-stop</small>
                        </div>

                        <div class="time-block">
                            <h3>${flight.arrival}</h3>
                            <p>${flight.to}</p>
                        </div>
                    </div>

                    <div class="price-info">
                        <p>${search.travelClass}</p>
                        <h2>₹${totalPrice.toLocaleString("en-IN")}</h2>
                        <small>For ${search.passengers} passenger(s)</small>
                    </div>

                    <div>
                        <button class="book-btn"
                            onclick="bookFlight(${index})">
                            Book Now
                        </button>
                    </div>

                </div>
                `;
            }).join("");

            // Book selected flight
            window.bookFlight = function(index) {

                const selected = matchingFlights[index];

                const totalPrice = Math.round(
                    selected.price * search.passengers * multiplier
                );

                const bookingDetails = {
                    ...selected,
                    search: search,
                    price: totalPrice,
                    bookingDate: new Date().toISOString()
                };

                localStorage.setItem(
                    "selectedFlight",
                    JSON.stringify(bookingDetails)
                );

                window.location.href = "booking.html";
            };

        } catch (error) {
            console.error("Flight loading error:", error);

            flightList.innerHTML = `
                <div class="flight-card">
                    <h3>Unable to load flights</h3>
                    <p>Please check your backend server.</p>
                </div>
            `;
        }
    }

    loadFlights();
}
