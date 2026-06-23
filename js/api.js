const API_BASE_URL = "./backend";

export async function saveAppointment(appointment) {
    const response = await fetch(`${API_BASE_URL}/saveAppointment.php`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(appointment)
    });

    return await response.json();
}

export async function getAppointments() {
    const response = await fetch(`${API_BASE_URL}/appointments.php`);

    return await response.json();
}

export async function deleteAppointment(id) {

    const response = await fetch(
        `${API_BASE_URL}/deleteAppointment.php`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id })
        }
    );

    return await response.json();
}
export async function updateAppointment(appointment) {
    const response = await fetch(`${API_BASE_URL}/updateAppointment.php`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(appointment)
    });

    return await response.json();
}