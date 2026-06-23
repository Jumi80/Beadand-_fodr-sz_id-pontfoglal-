export function createBookingFormHtml(hairdresser, getWorkText) {
    return `
        <div class="selected-hairdresser">
            <img src="${hairdresser.image}" alt="${hairdresser.name}">
            <div>
                <h3>${hairdresser.name}</h3>
                <p>${hairdresser.description}</p>
                <p><strong>Munkaidő:</strong> ${getWorkText(hairdresser.workType)}</p>
            </div>

            <button type="button" id="back-button">
                 Fodrászok
            </button>
        </div>

        <form id="booking-form">
            <label for="customer-name">Név:</label>
            <input type="text" id="customer-name">

            <label for="customer-phone">Telefonszám:</label>
            <input type="text" id="customer-phone">

            <label for="service">Szolgáltatás:</label>
            <select id="service">
               <option value="">Válassz szolgáltatást</option>
                ${hairdresser.services.map(function(service){
                    return `<option value="${service}">${service}</option>`;
                }).join("")}
            </select>

            <label for="appointment-date">Dátum:</label>
            <input type="date" id="appointment-date">

            <div id="time-container"></div>

            <input type="hidden" id="selected-time">
           
            <button type="submit" class="submit-booking-btn">Lefoglalom</button>
        </form>
    `;
}