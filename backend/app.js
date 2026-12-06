// start your backend for the project with this file
const express = require("express");
const path = require("path");

const app = express();
const port = 8070;
const frontendPath = path.join(__dirname, "..", "frontend");

// Each key represents one actual room. These values reset when the server restarts.
const rooms = {
    A004: { type: "auditorium", available: true },
    A091: { type: "auditorium", available: true },
    C420: { type: "classroom", available: true },
    E123: { type: "esports", available: true },
    PL09: { type: "print-lab", available: true }
};

app.use(express.urlencoded({ extended: false }));
app.use(express.static(frontendPath));
app.use("/Images", express.static(path.join(__dirname, "..", "Images")));

function getAvailabilityCount() {
    return Object.values(rooms).filter(room => room.available).length;
}

app.get("/api/availability", (req, res) => {
    const roomId = typeof req.query.roomId === "string" ? req.query.roomId.trim().toUpperCase() : "";
    const availableCount = getAvailabilityCount();
    const roomList = Object.entries(rooms).map(([id, room]) => ({ id, type: room.type, available: room.available }));

    if (roomId === "") {
        return res.json({ total: roomList.length, availableCount, rooms: roomList });
    }

    if (!Object.prototype.hasOwnProperty.call(rooms, roomId)) {
        return res.status(404).json({ available: false, message: "That room ID was not found.", total: roomList.length, availableCount });
    }

    const available = rooms[roomId].available;
    const message = available
        ? `Room ${roomId} is available.`
        : `Room ${roomId} is already booked.`;

    return res.json({ roomId, type: rooms[roomId].type, available, message, total: roomList.length, availableCount });
});

app.get("/booking-confirmation", (req, res) => {
    res.sendFile(path.join(frontendPath, "RoomBookSuccess.html"));
});

app.get("/booking-declined", (req, res) => {
    res.sendFile(path.join(frontendPath, "RoomBookFail.html"));
});

function validateBooking(req, res, next) {
    const phone = typeof req.body["phone-number"] === "string"
        ? req.body["phone-number"].trim()
        : "";
    const peopleSoftId = typeof req.body["peoplesoft-id"] === "string"
        ? req.body["peoplesoft-id"].trim()
        : "";
    const roomId = typeof req.body["room-id"] === "string"
        ? req.body["room-id"].trim().toUpperCase()
        : "";

    if (!/^\d{3}-\d{3}-\d{4}$/.test(phone)
        || !/^\d{7}$/.test(peopleSoftId)
        || !Object.prototype.hasOwnProperty.call(rooms, roomId)) {
        return res.redirect(303, "/booking-declined");
    }

    req.booking = { roomId };
    next();
}

function checkRoomAvailability(req, res, next) {
    if (!rooms[req.booking.roomId].available) {
        return res.redirect(303, "/booking-declined");
    }

    next();
}

app.post("/api/bookings", validateBooking, checkRoomAvailability, (req, res) => {
    rooms[req.booking.roomId].available = false;
    return res.redirect(303, "/booking-confirmation");
});

app.listen(port, () => {
    console.log(`Sugarland app listening at http://localhost:${port}`);
});