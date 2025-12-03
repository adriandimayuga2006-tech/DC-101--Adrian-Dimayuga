<?php
include "db_connect.php";

$guest_id = $_POST['guest_id'];
$room_id = $_POST['room_id'];
$check_in = $_POST['check_in'];
$check_out = $_POST['check_out'];

// Insert booking
$sql = "INSERT INTO bookings (guest_id, room_id, check_in_date, check_out_date)
        VALUES ($guest_id, $room_id, '$check_in', '$check_out')";

// Update room status
$sql2 = "UPDATE rooms SET status='Booked' WHERE room_id=$room_id";

if (mysqli_query($conn, $sql) && mysqli_query($conn, $sql2)) {
    echo "success";
} else {
    echo "error";
}

mysqli_close($conn);
?>
