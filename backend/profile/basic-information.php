<?php

require __DIR__ . '/../config/cors.php';
require __DIR__ . '/../config/db.php';

$employeeId = (int) (isset($_GET['employee_id']) ? $_GET['employee_id'] : 0);

if ($employeeId <= 0) {
    http_response_code(400);
    echo json_encode(array('message' => 'employee_id is required.'));
    exit;
}

$pdo = hrms1_db();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $pdo->prepare(
        'SELECT e.employee_no, e.first_name, e.middle_name, e.last_name, e.suffix,
                e.birth_date, e.birth_place, e.gender, e.civil_status, e.citizenship, e.religion,
                d.department_name, p.position_title
         FROM employees e
         LEFT JOIN departments d ON d.department_id = e.department_id
         LEFT JOIN positions p ON p.position_id = e.position_id
         WHERE e.employee_id = :id
         LIMIT 1'
    );
    $stmt->execute(array('id' => $employeeId));
    $row = $stmt->fetch();

    if (!$row) {
        http_response_code(404);
        echo json_encode(array('message' => 'Employee not found.'));
        exit;
    }

    echo json_encode(array(
        'employeeNo' => $row['employee_no'],
        'firstName' => $row['first_name'],
        'middleName' => $row['middle_name'],
        'lastName' => $row['last_name'],
        'suffix' => $row['suffix'],
        'birthDate' => $row['birth_date'],
        'birthPlace' => $row['birth_place'],
        'gender' => $row['gender'],
        'civilStatus' => $row['civil_status'],
        'citizenship' => $row['citizenship'],
        'religion' => $row['religion'],
        'department' => $row['department_name'],
        'position' => $row['position_title'],
    ));
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!is_array($input)) {
        $input = array();
    }

    $get = function ($key) use ($input) {
        return isset($input[$key]) ? $input[$key] : null;
    };

    $stmt = $pdo->prepare(
        'UPDATE employees
         SET first_name = :first_name, middle_name = :middle_name, last_name = :last_name,
             suffix = :suffix, birth_date = :birth_date, birth_place = :birth_place,
             gender = :gender, civil_status = :civil_status, citizenship = :citizenship,
             religion = :religion
         WHERE employee_id = :id'
    );
    $stmt->execute(array(
        'first_name' => $get('firstName'),
        'middle_name' => $get('middleName'),
        'last_name' => $get('lastName'),
        'suffix' => $get('suffix'),
        'birth_date' => $get('birthDate') ? $get('birthDate') : null,
        'birth_place' => $get('birthPlace'),
        'gender' => $get('gender'),
        'civil_status' => $get('civilStatus'),
        'citizenship' => $get('citizenship'),
        'religion' => $get('religion'),
        'id' => $employeeId,
    ));

    echo json_encode(array('success' => true));
    exit;
}

http_response_code(405);
echo json_encode(array('message' => 'Method not allowed.'));
