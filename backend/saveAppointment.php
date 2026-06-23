<?php

require_once "config.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode([
        "success" => false,
        "message" => "Nincs elküldött adat."
    ]);
    exit;
}

$requiredFields = [
    "hairdresserId",
    "hairdresserName",
    "customerName",
    "customerPhone",
    "service",
    "date",
    "time",
    "price"
];

foreach ($requiredFields as $field) {
    if (!isset($data[$field]) || trim((string)$data[$field]) === "") {
        echo json_encode([
            "success" => false,
            "message" => "Hiányzó kötelező mező: " . $field
        ]);
        exit;
    }
}
if (mb_strlen(trim($data["customerName"])) < 3) {
    echo json_encode([
        "success" => false,
        "message" => "A név legalább 3 karakter legyen."
    ]);
    exit;
}

$today = date("Y-m-d");

if ($data["date"] < $today) {
    echo json_encode([
        "success" => false,
        "message" => "Múltbeli dátumra nem lehet foglalni."
    ]);
    exit;
}

if (!preg_match("/^(06|\+36)[0-9]{8,9}$/", $data["customerPhone"])) {
    echo json_encode([
        "success" => false,
        "message" => "Érvénytelen telefonszám. Példa: 06301234567 vagy +36301234567"
    ]);
    exit;
}

$filePath = APPOINTMENTS_FILE;

if (!file_exists($filePath)) {
    file_put_contents($filePath, json_encode([]));
}

$appointments = json_decode(file_get_contents($filePath), true);

foreach ($appointments as $appointment) {
    if (
        $appointment["hairdresserId"] == $data["hairdresserId"] &&
        $appointment["date"] == $data["date"] &&
        $appointment["time"] == $data["time"]
    ) {
        echo json_encode([
            "success" => false,
            "message" => "Ez az időpont ennél a fodrásznál már foglalt."
        ]);
        exit;
    }
}

$data["id"] = uniqid();
$data["createdAt"] = date("Y-m-d H:i:s");

$appointments[] = $data;

file_put_contents(
    $filePath,
    json_encode($appointments, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)
);

echo json_encode([
    "success" => true,
    "message" => "Sikeres foglalás.",
    "appointment" => $data
]);