<?php

require_once "config.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!$data || !isset($data["id"])) {
    echo json_encode([
        "success" => false,
        "message" => "Hiányzó foglalás azonosító."
    ]);
    exit;
}

$requiredFields = ["customerName", "customerPhone", "date", "time"];

foreach ($requiredFields as $field) {
    if (!isset($data[$field]) || trim((string)$data[$field]) === "") {
        echo json_encode([
            "success" => false,
            "message" => "Hiányzó mező: " . $field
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

if (!preg_match("/^(06|\+36)[0-9]{8,9}$/", $data["customerPhone"])) {
    echo json_encode([
        "success" => false,
        "message" => "Érvénytelen telefonszám."
    ]);
    exit;
}

if ($data["date"] < date("Y-m-d")) {
    echo json_encode([
        "success" => false,
        "message" => "Múltbeli dátumra nem lehet módosítani."
    ]);
    exit;
}

$filePath = APPOINTMENTS_FILE;
$appointments = json_decode(file_get_contents($filePath), true);


foreach ($appointments as $appointment) {
    if (
        $appointment["id"] !== $data["id"] &&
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

$found = false;

foreach ($appointments as &$appointment) {
    if ($appointment["id"] === $data["id"]) {
        $appointment["customerName"] = trim($data["customerName"]);
        $appointment["customerPhone"] = trim($data["customerPhone"]);
        $appointment["date"] = $data["date"];
        $appointment["time"] = $data["time"];
        $appointment["updatedAt"] = date("Y-m-d H:i:s");

        $found = true;
    }
}

if (!$found) {
    echo json_encode([
        "success" => false,
        "message" => "Nem található ilyen foglalás."
    ]);
    exit;
}

file_put_contents(
    $filePath,
    json_encode($appointments, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)
);

echo json_encode([
    "success" => true,
    "message" => "Foglalás módosítva."
]);