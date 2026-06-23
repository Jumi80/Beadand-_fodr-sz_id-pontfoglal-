<?php

require_once "config.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!$data || !isset($data["id"])) {
    echo json_encode([
        "success" => false,
        "message" => "Hiányzó azonosító."
    ]);
    exit;
}

$filePath = APPOINTMENTS_FILE;

$appointments = json_decode(
    file_get_contents($filePath),
    true
);

$newAppointments = array_filter(
    $appointments,
    function ($appointment) use ($data) {
        return $appointment["id"] !== $data["id"];
    }
);

file_put_contents(
    $filePath,
    json_encode(
        array_values($newAppointments),
        JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE
    )
);

echo json_encode([
    "success" => true,
    "message" => "Foglalás törölve."
]);