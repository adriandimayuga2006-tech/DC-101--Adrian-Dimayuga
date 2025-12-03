<?php
include "db_connect.php";

$name = $_POST['name'];
$email = $_POST['email'];
$phone = $_POST['phone'];

$sql = "INSERT INTO guests (name, email, phone)
        VALUES ('$name', '$email', '$phone')";

echo (mysqli_query($conn, $sql)) ? "success" : "error";

mysqli_close($conn);
?>
