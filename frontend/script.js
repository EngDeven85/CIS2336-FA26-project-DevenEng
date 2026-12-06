const phoneInput = document.getElementById("phone-number");
const peopleSoftIdInput = document.getElementById("peoplesoft-id");
const bookingForm = document.querySelector(".booking-form");
const roomSelect = document.getElementById("room-id");
const roomCount = document.getElementById("room-count");
const checkAvailabilityButton = document.getElementById("check-availability");
const availabilityStatus = document.getElementById("availability-status");

function validateOnBlur(input, warning, pattern, requiredMessage, formatMessage) {
    function validate() {
        const value = input.value.trim();
        if (value === "") {
            warning.textContent = requiredMessage;
        } else if (!pattern.test(value)) {
            warning.textContent = formatMessage;
        } else {
            warning.textContent = "";
        }
    }

    input.addEventListener("blur", validate);
    input.addEventListener("input", function () {
        if (warning.textContent !== "") validate();
    });
}

validateOnBlur(
    phoneInput,
    document.getElementById("phone-number-warning"),
    /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/,
    "Phone number is required.",
    "Use the format 123-456-7890."
);

validateOnBlur(
    peopleSoftIdInput,
    document.getElementById("peoplesoft-id-warning"),
    /^[0-9]{7}$/,
    "PeopleSoft ID is required.",
    "PeopleSoft ID must be exactly 7 digits."
);

async function loadRooms() {
    try {
        const response = await fetch("/api/availability");
        const result = await response.json();
        roomSelect.replaceChildren(new Option("Select a room", ""));

        const roomTypeLabels = {
            auditorium: "Auditorium",
            classroom: "Classroom",
            esports: "Esports",
            "print-lab": "Print Lab"
        };

        for (const room of result.rooms) {
            const status = room.available ? "Available" : "Booked";
            const type = roomTypeLabels[room.type] || room.type;
            roomSelect.add(new Option(`${room.id} — ${type} (${status})`, room.id));
        }

        roomCount.textContent = `${result.availableCount} of ${result.total} rooms available.`;
    } catch (error) {
        roomSelect.replaceChildren(new Option("Could not load rooms", ""));
        roomCount.textContent = "Could not load room availability.";
    }
}

checkAvailabilityButton.addEventListener("click", async function () {
    if (!roomSelect.value) {
        availabilityStatus.textContent = "Select a room first.";
        availabilityStatus.className = "availability-status unavailable";
        return;
    }

    try {
        const query = new URLSearchParams({ roomId: roomSelect.value });
        const response = await fetch(`/api/availability?${query.toString()}`);
        const result = await response.json();
        availabilityStatus.textContent = `${result.message} ${result.availableCount} of ${result.total} rooms remain available.`;
        availabilityStatus.className = `availability-status ${result.available ? "available" : "unavailable"}`;
    } catch (error) {
        availabilityStatus.textContent = "Could not check availability. Please try again.";
        availabilityStatus.className = "availability-status unavailable";
    }
});

roomSelect.addEventListener("change", function () {
    availabilityStatus.textContent = "";
    availabilityStatus.className = "availability-status";
});

bookingForm.addEventListener("submit", function (event) {
    if (!window.confirm("Are you sure you want to submit this room reservation?")) {
        event.preventDefault();
    }
});

loadRooms();