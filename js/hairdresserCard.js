export function createHairdresserCard(hairdresser, onBookingClick) {
    const card = document.createElement("div");
    card.classList.add("hairdresser-card");

    const image = document.createElement("img");
    image.src = hairdresser.image;
    image.alt = hairdresser.name;

    const title = document.createElement("h3");
    title.textContent = hairdresser.name;

    const description = document.createElement("p");
    description.textContent = hairdresser.description;

    const workTime = document.createElement("p");
    workTime.classList.add("work-time");
    workTime.innerHTML = `<strong>Munkaidő:</strong> ${hairdresser.workText}`;

    const servicesTitle = document.createElement("h4");
    servicesTitle.textContent = "Szolgáltatások:";

    const servicesList = document.createElement("ul");
    servicesList.classList.add("services-list");

    hairdresser.services.forEach(function (service) {
        const listItem = document.createElement("li");
        listItem.textContent = service;
        servicesList.appendChild(listItem);
    });

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Időpontfoglalás";

    button.addEventListener("click", function () {
        onBookingClick(hairdresser);
    });

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(workTime);
    card.appendChild(servicesTitle);
    card.appendChild(servicesList);
    card.appendChild(button);

    return card;
}