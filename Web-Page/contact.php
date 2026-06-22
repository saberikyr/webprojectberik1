<?php
// Обработка контактной формы
header('Content-Type: application/json; charset=UTF-8');

// Функция для sanitization данных
function sanitize_input($data) {
    return htmlspecialchars(stripslashes(trim($data)));
}

// Проверяем метод запроса
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    // Получаем данные из формы
    $name = isset($_POST['name']) ? sanitize_input($_POST['name']) : '';
    $email = isset($_POST['email']) ? sanitize_input($_POST['email']) : '';
    $message = isset($_POST['message']) ? sanitize_input($_POST['message']) : '';
    
    // Валидация данных
    $errors = [];
    
    if (empty($name)) {
        $errors[] = 'Name is required';
    }
    
    if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Valid email is required';
    }
    
    if (empty($message) || strlen($message) < 5) {
        $errors[] = 'Message must be at least 5 characters';
    }
    
    // Если есть ошибки, возвращаем их
    if (!empty($errors)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'errors' => $errors
        ]);
        exit;
    }
    
    // Подготавливаем данные для отправки
    $to = 'saberikyr@gmail.com';
    $subject = 'New Contact Form Submission from ' . $name;
    $body = "
    Name: {$name}
    Email: {$email}
    
    Message:
    {$message}
    ";
    
    // Headers для email
    $headers = "From: {$email}\r\n";
    $headers .= "Reply-To: {$email}\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    
    // Отправляем email
    if (mail($to, $subject, $body, $headers)) {
        // Также сохраняем в лог файл для безопасности
        $log_file = __DIR__ . '/contact_log.txt';
        $log_entry = date('Y-m-d H:i:s') . " | Name: {$name} | Email: {$email} | Message: " . substr($message, 0, 50) . "...\n";
        file_put_contents($log_file, $log_entry, FILE_APPEND);
        
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'Thank you! Your message has been sent successfully. I will get back to you soon.'
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Failed to send email. Please try again later.'
        ]);
    }
    
} else {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed'
    ]);
}
?>
