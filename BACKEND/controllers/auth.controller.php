<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../lib/response.php';

function authMe(): void
{
    if (!isset($_SESSION['user_id'])) {
        errorResponse('Not authenticated.', 401);
    }

    $stmt = db()->prepare('SELECT id, name, email, phone, role FROM users WHERE id = :id');
    $stmt->execute(['id' => $_SESSION['user_id']]);
    $user = $stmt->fetch();

    if (!$user) {
        errorResponse('User not found.', 404);
    }

    jsonResponse(['user' => $user]);
}

function authLogin(): void
{
    $data = readJsonBody();
    $email = $data['email'] ?? '';
    $password = $data['password'] ?? '';

    if ($email === '') {
        errorResponse('Email is required.', 422);
    }

    $stmt = db()->prepare('SELECT id, name, email, phone, role, password_hash FROM users WHERE email = :email');
    $stmt->execute(['email' => $email]);
    $user = $stmt->fetch();

    if (!$user) {
        errorResponse('Invalid credentials.', 401);
    }

    if (!empty($user['password_hash']) && !password_verify($password, $user['password_hash'])) {
        errorResponse('Invalid credentials.', 401);
    }

    $_SESSION['user_id'] = $user['id'];
    unset($user['password_hash']);

    jsonResponse(['user' => $user, 'accessToken' => 'session']);
}

function authRegister(): void
{
    $data = readJsonBody();
    $name = trim((string)($data['name'] ?? ''));
    $email = trim((string)($data['email'] ?? ''));
    $phone = trim((string)($data['phone'] ?? ''));
    $password = (string)($data['password'] ?? '');

    if ($name === '' || $email === '') {
        errorResponse('Name and email are required.', 422);
    }

    $stmt = db()->prepare('SELECT id FROM users WHERE email = :email');
    $stmt->execute(['email' => $email]);
    if ($stmt->fetch()) {
        errorResponse('Email already in use.', 409);
    }

    $id = uuid();
    $hash = $password !== '' ? password_hash($password, PASSWORD_BCRYPT) : null;

    $stmt = db()->prepare('INSERT INTO users (id, name, email, phone, role, password_hash) VALUES (:id, :name, :email, :phone, :role, :hash)');
    $stmt->execute([
        'id' => $id,
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'role' => 'client',
        'hash' => $hash,
    ]);

    $_SESSION['user_id'] = $id;

    jsonResponse([
        'user' => [
            'id' => $id,
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'role' => 'client',
        ],
        'accessToken' => 'session',
    ], 201);
}

function authLogout(): void
{
    session_destroy();
    jsonResponse(['ok' => true]);
}
