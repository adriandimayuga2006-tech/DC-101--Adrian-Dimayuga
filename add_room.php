<?php
include "db_connect.php";

$room_number = $_POST['room_number'];
$room_type = $_POST['room_type'];
$price = $_POST['price'];

$sql = "INSERT INTO rooms (room_number, room_type, price) 
        VALUES ('$room_number', '$room_type', '$price')";

echo (mysqli_query($conn, $sql)) ? "success" : "error";

mysqli_close($conn);
?>
