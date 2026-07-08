<?php

function hrms1_db()
{
    static $pdo = null;

    if ($pdo === null) {
        $host = 'localhost';
        $dbname = 'HRMS1';
        $user = 'hrms1_app';
        $password = 'Hrms1AppPass!2026';

        $pdo = new PDO(
            "mysql:host={$host};dbname={$dbname};charset=utf8mb4",
            $user,
            $password,
            array(
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            )
        );
    }

    return $pdo;
}
