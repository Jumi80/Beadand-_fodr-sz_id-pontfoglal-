import { saveAppointment } from "./api.js";
import { showMessage } from "./messageBox.js";

export function showConfirmModal(
    booking,
    bookings,
    bookingSection,
    successSection
) {
    const confirmModal = document.querySelector("#confirm-modal");
    const confirmDetails = document.querySelector("#confirm-details");
    const confirmButton = document.querySelector("#confirm-booking");
    const cancelButton = document.querySelector("#cancel-booking");

    confirmDetails.innerHTML = `
        <p><strong>Fodrász:</strong> ${booking.hairdresserName}</p>
        <p><strong>Vendég:</strong> ${booking.customerName}</p>
        <p><strong>Telefon:</strong> ${booking.customerPhone}</p>
        <p><strong>Szolgáltatás:</strong> ${booking.service}</p>
        <p><strong>Dátum:</strong> ${booking.date}</p>
        <p><strong>Időpont:</strong> ${booking.time}</p>
        <p><strong>Ár:</strong> ${booking.price.toLocaleString("hu-HU")} Ft</p>
    `;

    confirmModal.classList.remove("hidden");

    cancelButton.onclick = function () {
        confirmModal.classList.add("hidden");
    };

    confirmButton.onclick = async function () {
        const result = await saveAppointment(booking);

        if (!result.success) {
            confirmModal.classList.add("hidden");
            showMessage(result.message);
            return;
        }

        bookings.push(result.appointment);

        confirmModal.classList.add("hidden");
        bookingSection.classList.add("hidden");
        successSection.classList.remove("hidden");
    };
}