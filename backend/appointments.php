<?php

require_once "config.php";

$filePath = APPOINTMENTS_FILE;

if (!file_exists($filePath)) {
    file_put_contents($filePath, json_encode([]));
}

$appointments = json_decode(file_get_contents($filePath), true);

if (!$appointments) {
    $appointments = [];
}

echo json_encode([
    "success" => true,
    "appointments" => $appointments
], JSON_UNESCAPED_UNICODE);

