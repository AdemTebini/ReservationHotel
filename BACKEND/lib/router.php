<?php

declare(strict_types=1);

class Router
{
    private array $routes = [];

    public function add(string $method, string $path, callable $handler): void
    {
        $paramNames = [];
        if (preg_match_all('/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/', $path, $matches)) {
            $paramNames = $matches[1];
        }

        $pattern = '#^' . preg_replace('/\{[a-zA-Z_][a-zA-Z0-9_]*\}/', '([^/]+)', $path) . '$#';
        $this->routes[] = [$method, $pattern, $paramNames, $handler];
    }

    public function dispatch(string $method, string $path): void
    {
        foreach ($this->routes as [$routeMethod, $pattern, $paramNames, $handler]) {
            if ($routeMethod !== $method) {
                continue;
            }

            if (preg_match($pattern, $path, $matches)) {
                array_shift($matches);
                $params = [];
                foreach ($paramNames as $index => $name) {
                    $params[$name] = $matches[$index] ?? null;
                }

                call_user_func($handler, $params);
                return;
            }
        }

        errorResponse('Route not found.', 404);
    }
}
