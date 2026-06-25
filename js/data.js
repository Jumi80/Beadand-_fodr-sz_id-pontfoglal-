export const hairdressers = [
    {
        id: 1,
        name: "Kovács Anna",
        description: "Több mint 15 éves szakmai tapasztalattal várom vendégeimet. Specialitásom a modern női hajvágás mellett a balayage, melír és külőnféle színkorrekció készítése.",
        image: "./photos/image.png",
        workType: "morning",
        workText: "Csak délelőtt dolgozik",
        services:["Hajvágás", "Hajfestés, Melír", "Balayage, Ombre"]
    },
    {
        id: 2,
        name: "Nagy Péter",
        description: "A klasszikus férfi hajvágás mellett nagy hangsúlyt fektetek a modern, trendkövető frizurák kialakítására. Specialitásom a fade hajvágás, ugyanakkor szakállápolásra is foglalhatsz időpontot hozzám. ",
        image: "./photos/image1.png",
        workType: "afternoon",
        workText: "Csak délután dolgozik",
        services:["Férfi hajvágás", "Fade", "Szakálligazítás"]
    },
    {
        id: 3,
        name: "Szabó Réka",
        description: "Specialitásaim közé tartoznak az alkami frizurák kialakítása, hajfonások és a  kreatív hajformázás. Minden vendég számára egyedi megjelenést igyekszem kialakítani. Esküvői frizurakészítéssel kapcsolatban kérj egyedi árajánlatot.",
        image: "./photos/image2.png",
        workType: "weekend",
        workText: "Csak hétvégén dolgozik",
        services:["Alkalmi frizura", "Hajfonás", "Hajszárítás, Hajápolás"]
    }
];
export const servicePrices = {
    "Hajvágás": 5000,
    "Hajfestés, Melír": 12000,
    "Balayage, Ombre": 18000,
    "Férfi hajvágás": 4500,
    "Fade": 5500,
    "Szakálligazítás": 2500,
    "Alkalmi frizura": 19000,
    "Hajfonás": 7000,
    "Hajszárítás, Hajápolás": 6000
};

export const morningAppointments = [
    { time: "08:00", available: true },
    { time: "08:30", available: true },
    { time: "09:00", available: true },
    { time: "09:30", available: true },
    { time: "10:00", available: true },
    { time: "10:30", available: true },
    { time: "11:00", available: true },
    { time: "11:30", available: true }
];

export const afternoonAppointments = [
    { time: "13:00", available: true },
    { time: "13:30", available: true },
    { time: "14:00", available: true },
    { time: "14:30", available: true },
    { time: "15:00", available: true },
    { time: "15:30", available: true },
    { time: "16:00", available: true },
    { time: "16:30", available: true }
];