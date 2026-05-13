<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../lib/response.php';

function hotelGet(): void
{
    $stmt = db()->query('SELECT * FROM hotel_info WHERE id = 1');
    $info = $stmt->fetch();

    if (!$info) {
        errorResponse('Hotel info not found.', 404);
    }

    $info['amenities'] = json_decode($info['amenities'], true) ?? [];
    $info['images'] = json_decode($info['images'], true) ?? [];

    jsonResponse(['hotel' => $info]);
}
