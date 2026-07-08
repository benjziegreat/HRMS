<?php

require __DIR__ . '/../config/cors.php';
require __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(array('success' => false, 'message' => 'Method not allowed.'));
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    $input = array();
}
$username = trim(isset($input['username']) ? $input['username'] : '');
$password = (string) (isset($input['password']) ? $input['password'] : '');

if ($username === '' || $password === '') {
    http_response_code(400);
    echo json_encode(array('success' => false, 'message' => 'Username and password are required.'));
    exit;
}

$stmt = hrms1_db()->prepare(
    'SELECT e.employee_id, e.employee_no, e.username, e.password_hash, e.role,
            e.first_name, e.last_name, d.department_name, p.position_title
     FROM employees e
     LEFT JOIN departments d ON d.department_id = e.department_id
     LEFT JOIN positions p ON p.position_id = e.position_id
     WHERE e.username = :username AND e.employee_status = "active"
     LIMIT 1'
);
$stmt->execute(array('username' => $username));
$employee = $stmt->fetch();

if (!$employee || !password_verify($password, $employee['password_hash'])) {
    http_response_code(401);
    echo json_encode(array('success' => false, 'message' => 'Invalid username or password.'));
    exit;
}

echo json_encode(array(
    'success' => true,
    'user' => array(
        'employeeId' => (int) $employee['employee_id'],
        'employeeNo' => $employee['employee_no'],
        'username' => $employee['username'],
        'role' => $employee['role'],
        'firstName' => $employee['first_name'],
        'lastName' => $employee['last_name'],
        'department' => $employee['department_name'],
        'position' => $employee['position_title'],
    ),
));
