<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/response.php';

function requireAuth(): array
{
    if (!isset($_SESSION['user_id'])) {
        errorResponse('Not authenticated.', 401);
    }

    $stmt = db()->prepare('SELECT id, name, email, phone, role FROM users WHERE id = :id');
    $stmt->execute(['id' => $_SESSION['user_id']]);
    $user = $stmt->fetch();

    if (!$user) {
        errorResponse('Not authenticated.', 401);
    }

    return $user;
}

function requireAdmin(): array
{
    $user = requireAuth();

    if (($user['role'] ?? '') !== 'admin') {
        errorResponse('Admin access required.', 403);
    }

    return $user;
}
