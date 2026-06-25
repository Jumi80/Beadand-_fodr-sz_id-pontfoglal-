import {createHairdresserCard} from "./hairdresserCard.js";
import {validateBookingForm} from "./validator.js";
import {showMessage} from "./messageBox.js";
import {getAppointments} from "./api.js";
import {showConfirmModal} from "./confirmModal.js";
import {hairdressers, servicePrices, morningAppointments, afternoonAppointments} from "./data.js";
import {createBookingFormHtml} from "./bookingForm.js";

const hairdresserList = document.querySelector("#hairdresser-list");
const hairdresserSection = document.querySelector("#hairdresser-section");
const bookingSection = document.querySelector("#booking-section");
const bookingContent = document.querySelector("#booking-content");
const successSection = document.querySelector("#success-section");
const backButton = document.querySelector("#back-to-hairdressers");


let bookings = [];
let currentHairdresser = null;

function renderHairdressers() {
    hairdresserList.innerHTML = "";

    hairdressers.forEach(function (hairdresser) {
        const card = createHairdresserCard(hairdresser, showBookingForm);
        hairdresserList.appendChild(card);
    });
}

function showBookingForm(hairdresser) {
    currentHairdresser = hairdresser;
    hairdresserSection.classList.add("hidden");
    bookingSection.classList.remove("hidden");
    successSection.classList.add("hidden");

    bookingContent.innerHTML = createBookingFormHtml(hairdresser, getWorkText);

    renderTimeSlots(hairdresser);

    const dateInput = document.querySelector("#appointment-date");
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;

    dateInput.addEventListener("change", function () {
        document.querySelector("#selected-time").value = "";
        renderTimeSlots(hairdresser);
    });

    const form = document.querySelector("#booking-form");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#customer-name").value;
        const phone = document.querySelector("#customer-phone").value;
        const service = document.querySelector("#service").value;
        const date = document.querySelector("#appointment-date").value;
        const time = document.querySelector("#selected-time").value;

        const errorMessage = validateBookingForm(
            name,
            phone,
            service,
            date,
            time
        );

        if (errorMessage !== "") {
            showMessage(errorMessage);
            return;
        }

        const isAlreadyBooked = bookings.some(function (booking) {
            return booking.hairdresserId === hairdresser.id &&
                booking.date === date &&
                booking.time === time;
        });

        if (isAlreadyBooked) {
            showMessage("Ez az időpont ennél a fodrásznál már foglalt!");
            return;
        }

        const price = servicePrices[service];

        const newBooking = {
            hairdresserId: hairdresser.id,
            hairdresserName: hairdresser.name,
            customerName: name,
            customerPhone: phone,
            service: service,
            date: date,
            time: time,
            price: price
        };

        showConfirmModal(newBooking, bookings, bookingSection, successSection);
    });
    const backToMain = document.querySelector("#back-button");

    backToMain.addEventListener("click", function () {
        bookingSection.classList.add("hidden");
        successSection.classList.add("hidden");
        hairdresserSection.classList.remove("hidden");
    });
}


function getWorkText(workType) {
    if (workType === "morning") {
        return "Csak délelőtt dolgozik";
    }

    if (workType === "afternoon") {
        return "Csak délután dolgozik";
    }

    if (workType === "weekend") {
        return "Csak hétvégén dolgozik, egész nap";
    }
}

function renderTimeSlots(hairdresser) {
    const timeContainer = document.querySelector("#time-container");
    const selectedDate = document.querySelector("#appointment-date").value;

    timeContainer.innerHTML = "";

    if (hairdresser.workType === "weekend" && selectedDate !== "") {
        const date = new Date(selectedDate);
        const day = date.getDay();

        if (day !== 0 && day !== 6) {
            timeContainer.innerHTML = `
                <p class="error-message">
                    Ez a fodrász csak hétvégén dolgozik. Kérlek szombati vagy vasárnapi dátumot válassz.
                </p>
            `;
            return;
        }
    }

    if (hairdresser.workType === "morning") {
        timeContainer.innerHTML = `<h4>Délelőtti időpontok</h4><div id="morning-slots"></div>`;
        createSlotButtons(morningAppointments, "#morning-slots");
    }

    if (hairdresser.workType === "afternoon") {
        timeContainer.innerHTML = `<h4>Délutáni időpontok</h4><div id="afternoon-slots"></div>`;
        createSlotButtons(afternoonAppointments, "#afternoon-slots");
    }

    if (hairdresser.workType === "weekend") {
        timeContainer.innerHTML = `
            <h4>Délelőtti időpontok</h4>
            <div id="morning-slots"></div>

            <h4>Délutáni időpontok</h4>
            <div id="afternoon-slots"></div>
        `;

        createSlotButtons(morningAppointments, "#morning-slots");
        createSlotButtons(afternoonAppointments, "#afternoon-slots");
    }
}

function createSlotButtons(slots, selector) {
    const slotContainer = document.querySelector(selector);
    const selectedDate = document.querySelector("#appointment-date").value;

    slots.forEach(function (slot) {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = slot.time;

        const isBooked = bookings.some(function (booking) {
            return booking.hairdresserId === currentHairdresser.id &&
                booking.date === selectedDate &&
                booking.time === slot.time;
        });
        const now = new Date();
        const slotDateTime = new Date(selectedDate + "T" + slot.time);

        const isPastTime = slotDateTime <= now;

        if (slot.available && !isBooked && !isPastTime){
            button.classList.add("available");
        } else {
            button.classList.add("occupied");
            button.disabled = true;
        }

        button.addEventListener("click", function () {
            document.querySelectorAll(".available").forEach(function (btn) {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");
            document.querySelector("#selected-time").value = slot.time;
        });

        slotContainer.appendChild(button);
    });
}

backButton.addEventListener("click", function () {
    successSection.classList.add("hidden");
    bookingSection.classList.add("hidden");
    hairdresserSection.classList.remove("hidden");
});


async function loadExistingBookings() {

    const result = await getAppointments();

    if (result.success) {
        bookings = result.appointments;
    }
}
async function init() {

    await loadExistingBookings();

    renderHairdressers();
}

init();