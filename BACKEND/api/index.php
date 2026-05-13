<?php

declare(strict_types=1);

session_start();

require_once __DIR__ . '/../config/headers.php';
require_once __DIR__ . '/../lib/response.php';
require_once __DIR__ . '/../lib/auth.php';
require_once __DIR__ . '/../lib/router.php';
require_once __DIR__ . '/../controllers/auth.controller.php';
require_once __DIR__ . '/../controllers/hotel.controller.php';
require_once __DIR__ . '/../controllers/rooms.controller.php';
require_once __DIR__ . '/../controllers/reservations.controller.php';
require_once __DIR__ . '/../controllers/users.controller.php';

function uuid(): string
{
    $data = random_bytes(16);
    $data[6] = chr((ord($data[6]) & 0x0f) | 0x40);
    $data[8] = chr((ord($data[8]) & 0x3f) | 0x80);

    return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($data), 4));
}

$basePath = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'])), '/');
$uriPath = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?? '/';
$path = '/' . ltrim(substr($uriPath, strlen($basePath)), '/');

$router = new Router();

$router->add('GET', '/health', fn() => jsonResponse(['ok' => true]));

$router->add('POST', '/auth/login', fn() => authLogin());
$router->add('POST', '/auth/register', fn() => authRegister());
$router->add('POST', '/auth/logout', fn() => authLogout());
$router->add('GET', '/auth/me', fn() => authMe());

$router->add('GET', '/hotel', fn() => hotelGet());

$router->add('GET', '/rooms', fn() => roomsList());
$router->add('GET', '/rooms/{id}', fn($params) => roomsGet($params));
$router->add('POST', '/rooms', fn() => (requireAdmin() && roomsCreate()));
$router->add('PUT', '/rooms/{id}', fn($params) => (requireAdmin() && roomsUpdate($params)));
$router->add('DELETE', '/rooms/{id}', fn($params) => (requireAdmin() && roomsDelete($params)));

$router->add('GET', '/reservations', fn() => reservationsList());
$router->add('POST', '/reservations', fn() => reservationsCreate());
$router->add('PUT', '/reservations/{id}/status', fn($params) => (requireAdmin() && reservationsUpdateStatus($params)));
$router->add('DELETE', '/reservations/{id}', fn($params) => reservationsDelete($params));

$router->add('GET', '/users', fn() => (requireAdmin() && usersList()));
$router->add('PATCH', '/users/{id}/role', fn($params) => (requireAdmin() && usersUpdateRole($params)));
$router->add('DELETE', '/users/{id}', fn($params) => (requireAdmin() && usersDelete($params)));

$router->dispatch($_SERVER['REQUEST_METHOD'], $path);
