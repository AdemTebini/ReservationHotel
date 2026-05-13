<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../lib/response.php';

function roomsList(): void
{
    $stmt = db()->query('SELECT * FROM rooms ORDER BY created_at DESC');
    $rooms = $stmt->fetchAll();

    foreach ($rooms as &$room) {
        $room['images'] = json_decode($room['images'], true) ?? [];
        $room['amenities'] = json_decode($room['amenities'], true) ?? [];
        $room['is_available'] = (bool)$room['is_available'];
    }

    jsonResponse(['rooms' => $rooms]);
}

function roomsGet(array $params): void
{
    $stmt = db()->prepare('SELECT * FROM rooms WHERE id = :id');
    $stmt->execute(['id' => $params['id'] ?? '']);
    $room = $stmt->fetch();

    if (!$room) {
        errorResponse('Room not found.', 404);
    }

    $room['images'] = json_decode($room['images'], true) ?? [];
    $room['amenities'] = json_decode($room['amenities'], true) ?? [];
    $room['is_available'] = (bool)$room['is_available'];

    jsonResponse(['room' => $room]);
}

function roomsCreate(): void
{
    $data = readJsonBody();

    $id = uuid();
    $stmt = db()->prepare('INSERT INTO rooms (id, name, type, price, capacity, bed_type, description, images, amenities, is_available, size) VALUES (:id, :name, :type, :price, :capacity, :bed_type, :description, :images, :amenities, :is_available, :size)');

    $stmt->execute([
        'id' => $id,
        'name' => (string)($data['name'] ?? ''),
        'type' => (string)($data['type'] ?? 'Single'),
        'price' => (float)($data['price'] ?? 0),
        'capacity' => (int)($data['capacity'] ?? 1),
        'bed_type' => (string)($data['bedType'] ?? ''),
        'description' => (string)($data['description'] ?? ''),
        'images' => json_encode($data['images'] ?? []),
        'amenities' => json_encode($data['amenities'] ?? []),
        'is_available' => !empty($data['isAvailable']) ? 1 : 0,
        'size' => (string)($data['size'] ?? ''),
    ]);

    jsonResponse(['id' => $id], 201);
}

function roomsUpdate(array $params): void
{
    $data = readJsonBody();

    $stmt = db()->prepare('UPDATE rooms SET name = :name, type = :type, price = :price, capacity = :capacity, bed_type = :bed_type, description = :description, images = :images, amenities = :amenities, is_available = :is_available, size = :size WHERE id = :id');
    $stmt->execute([
        'id' => $params['id'] ?? '',
        'name' => (string)($data['name'] ?? ''),
        'type' => (string)($data['type'] ?? 'Single'),
        'price' => (float)($data['price'] ?? 0),
        'capacity' => (int)($data['capacity'] ?? 1),
        'bed_type' => (string)($data['bedType'] ?? ''),
        'description' => (string)($data['description'] ?? ''),
        'images' => json_encode($data['images'] ?? []),
        'amenities' => json_encode($data['amenities'] ?? []),
        'is_available' => !empty($data['isAvailable']) ? 1 : 0,
        'size' => (string)($data['size'] ?? ''),
    ]);

    jsonResponse(['ok' => true]);
}

function roomsDelete(array $params): void
{
    $stmt = db()->prepare('DELETE FROM rooms WHERE id = :id');
    $stmt->execute(['id' => $params['id'] ?? '']);

    jsonResponse(['ok' => true]);
}
