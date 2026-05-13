<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../lib/response.php';

function usersList(): void
{
    $stmt = db()->query('SELECT id, name, email, phone, role FROM users ORDER BY created_at DESC');
    $users = $stmt->fetchAll();

    jsonResponse(['users' => $users]);
}

function usersUpdateRole(array $params): void
{
    $data = readJsonBody();
    $role = (string)($data['role'] ?? 'client');

    if (!in_array($role, ['admin', 'client'], true)) {
        errorResponse('Invalid role.', 422);
    }

    $stmt = db()->prepare('UPDATE users SET role = :role WHERE id = :id');
    $stmt->execute([
        'id' => $params['id'] ?? '',
        'role' => $role,
    ]);

    jsonResponse(['ok' => true]);
}

function usersDelete(array $params): void
{
    $stmt = db()->prepare('DELETE FROM users WHERE id = :id');
    $stmt->execute(['id' => $params['id'] ?? '']);

    jsonResponse(['ok' => true]);
}
