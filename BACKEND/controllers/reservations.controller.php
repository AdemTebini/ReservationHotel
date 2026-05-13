<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../lib/response.php';

function reservationsList(): void
{
    $userId = $_GET['userId'] ?? null;
    if ($userId) {
        $stmt = db()->prepare('SELECT r.*, rooms.name AS room_name, rooms.type AS room_type FROM reservations r LEFT JOIN rooms ON rooms.id = r.room_id WHERE r.user_id = :user_id ORDER BY r.created_at DESC');
        $stmt->execute(['user_id' => $userId]);
    } else {
        $stmt = db()->query('SELECT r.*, rooms.name AS room_name, rooms.type AS room_type FROM reservations r LEFT JOIN rooms ON rooms.id = r.room_id ORDER BY r.created_at DESC');
    }

    $rows = $stmt->fetchAll();
    jsonResponse(['reservations' => $rows]);
}

function reservationsCreate(): void
{
    $data = readJsonBody();
    $id = 'RES' . strtoupper(bin2hex(random_bytes(8)));

    $stmt = db()->prepare('INSERT INTO reservations (id, user_id, room_id, check_in, check_out, guests, total_price, status, payment_method) VALUES (:id, :user_id, :room_id, :check_in, :check_out, :guests, :total_price, :status, :payment_method)');
    $stmt->execute([
        'id' => $id,
        'user_id' => (string)($data['userId'] ?? ''),
        'room_id' => (string)($data['roomId'] ?? ''),
        'check_in' => (string)($data['checkIn'] ?? ''),
        'check_out' => (string)($data['checkOut'] ?? ''),
        'guests' => (int)($data['guests'] ?? 1),
        'total_price' => (float)($data['totalPrice'] ?? 0),
        'status' => (string)($data['status'] ?? 'pending'),
        'payment_method' => (string)($data['paymentMethod'] ?? 'cash'),
    ]);

    jsonResponse(['id' => $id], 201);
}

function reservationsUpdateStatus(array $params): void
{
    $data = readJsonBody();
    $status = (string)($data['status'] ?? 'pending');

    $stmt = db()->prepare('UPDATE reservations SET status = :status WHERE id = :id');
    $stmt->execute([
        'id' => $params['id'] ?? '',
        'status' => $status,
    ]);

    jsonResponse(['ok' => true]);
}

function reservationsDelete(array $params): void
{
    $stmt = db()->prepare('DELETE FROM reservations WHERE id = :id');
    $stmt->execute(['id' => $params['id'] ?? '']);

    jsonResponse(['ok' => true]);
}
