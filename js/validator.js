export function validateBookingForm(name, phone, service, date, time) {
    if (name.trim() === "") {
        return "A név megadása kötelező!";
    }

    if (name.trim().length < 3) {
        return "A név legalább 3 karakter legyen!";
    }

    if (phone.trim() === "") {
        return "A telefonszám megadása kötelező!";
    }

    const phoneRegex = /^(06|\+36)[0-9]{8,9}$/;

    if (!phoneRegex.test(phone.trim())) {
        return `A telefonszám formátuma hibás! 
        Helyes formátum: 06301234567 vagy +36301234567`;
    }

    if (service === "") {
        return "Válassz szolgáltatást!";
    }

    if (date === "") {
        return "Válassz dátumot!";
    }

    if (time === "") {
        return "Válassz időpontot!";
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(date);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        return "Múltbeli dátumra nem lehet foglalni!";
    }

    return "";
}