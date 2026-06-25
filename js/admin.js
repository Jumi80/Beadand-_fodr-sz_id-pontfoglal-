import { deleteAppointment, updateAppointment } from "./api.js";

const adminBookings = document.querySelector("#admin-bookings");
const filterSelect = document.querySelector("#hairdresser-filter");

const editModal = document.querySelector("#edit-modal");
const editForm = document.querySelector("#edit-form");
const editCancel = document.querySelector("#edit-cancel");

const editId = document.querySelector("#edit-id");
const editHairdresserId = document.querySelector("#edit-hairdresser-id");
const editName = document.querySelector("#edit-name");
const editPhone = document.querySelector("#edit-phone");
const editDate = document.querySelector("#edit-date");
const editTime = document.querySelector("#edit-time");

const deleteModal = document.querySelector("#delete-modal");
const deleteConfirm = document.querySelector("#delete-confirm");
const deleteCancel = document.querySelector("#delete-cancel");

let selectedDeleteId = null;
let allBookings = [];

async function loadBookings() {
    try {
        const response = await fetch("./backend/appointments.php");
        const data = await response.json();

        if (!data.success) {
            adminBookings.innerHTML = "<p>Nem sikerült betölteni a foglalásokat.</p>";
            return;
        }

        allBookings = data.appointments;
        applyFilter();

    } catch (error) {
        adminBookings.innerHTML = "<p>Szerverhiba történt.</p>";
        console.error(error);
    }
}

function renderBookings(bookings) {
    adminBookings.innerHTML = "";

    const sortedBookings = [...bookings].sort(function (a, b) {
        const dateA = new Date(a.date + "T" + a.time);
        const dateB = new Date(b.date + "T" + b.time);

        return dateA - dateB;
    });

    if (sortedBookings.length === 0) {
        adminBookings.innerHTML = "<p>Még nincs foglalás.</p>";
        return;
    }

    const groupsContainer = document.createElement("div");
    groupsContainer.classList.add("hairdresser-groups");

    const groupedBookings = {};

    sortedBookings.forEach(function (booking) {
        if (!groupedBookings[booking.hairdresserName]) {
            groupedBookings[booking.hairdresserName] = [];
        }

        groupedBookings[booking.hairdresserName].push(booking);
    });

    Object.keys(groupedBookings).forEach(function (hairdresserName) {
        const group = document.createElement("div");
        group.classList.add("hairdresser-group");

        const groupHeader = document.createElement("div");
        groupHeader.classList.add("hairdresser-group-header");
        groupHeader.innerHTML = `<h3>${hairdresserName}</h3>`;

        group.appendChild(groupHeader);

        const bookingsBox = document.createElement("div");
        bookingsBox.classList.add("hairdresser-bookings");

        groupedBookings[hairdresserName].forEach(function (booking) {
            const bookingItem = document.createElement("div");
            bookingItem.classList.add("booking-item");

            bookingItem.innerHTML = `
                <div class="booking-details">
                    <div class="booking-info">
                        <p><strong>Dátum:</strong> ${booking.date}</p>
                        <p><strong>Időpont:</strong> ${booking.time}</p>
                        <p><strong>Szolgáltatás:</strong> ${booking.service}</p>
                        <p><strong>Vendég:</strong> ${booking.customerName}</p>
                        <p><strong>Telefon:</strong> ${booking.customerPhone}</p>
                    </div>
                </div>

                <div class="booking-actions">
                    <button class="edit-btn">Módosítás</button>
                    <button class="delete-btn">Törlés</button>
                </div>
            `;

            const editButton = bookingItem.querySelector(".edit-btn");
            const deleteButton = bookingItem.querySelector(".delete-btn");

            editButton.addEventListener("click", function () {
                editId.value = booking.id;
                editHairdresserId.value = booking.hairdresserId;
                editName.value = booking.customerName;
                editPhone.value = booking.customerPhone;
                editDate.value = booking.date;
                editTime.value = booking.time;

                editModal.classList.remove("hidden");
            });

            deleteButton.addEventListener("click", function () {
                selectedDeleteId = booking.id;
                deleteModal.classList.remove("hidden");
            });

            bookingsBox.appendChild(bookingItem);
        });
        group.appendChild(bookingsBox);
        groupsContainer.appendChild(group);
    });

    adminBookings.appendChild(groupsContainer);
}

function applyFilter() {
    const selectedHairdresser = filterSelect.value;

    if (selectedHairdresser === "all") {
        adminBookings.classList.remove("single-hairdresser-view");
        renderBookings(allBookings);
        return;
    }

    adminBookings.classList.add("single-hairdresser-view");

    const filteredBookings = allBookings.filter(function (booking) {
        return booking.hairdresserName === selectedHairdresser;
    });

    renderBookings(filteredBookings);
}

filterSelect.addEventListener("change", applyFilter);

editForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const result = await updateAppointment({
        id: editId.value,
        hairdresserId: editHairdresserId.value,
        customerName: editName.value,
        customerPhone: editPhone.value,
        date: editDate.value,
        time: editTime.value
    });

    if (result.success) {
        editModal.classList.add("hidden");
        loadBookings();
    } else {
        alert(result.message);
    }
});

editCancel.addEventListener("click", function () {
    editModal.classList.add("hidden");
});

deleteCancel.addEventListener("click", function () {
    deleteModal.classList.add("hidden");
    selectedDeleteId = null;
});

deleteConfirm.addEventListener("click", async function () {
    if (selectedDeleteId === null) {
        return;
    }

    const result = await deleteAppointment(selectedDeleteId);

    if (result.success) {
        deleteModal.classList.add("hidden");
        selectedDeleteId = null;
        loadBookings();
    } else {
        alert(result.message);
    }
});

loadBookings();