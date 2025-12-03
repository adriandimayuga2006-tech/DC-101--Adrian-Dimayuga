<?php
include "db_connect.php";

$sql = "SELECT b.booking_id, g.name AS guest_name, r.room_number, r.room_type, b.check_in_date, b.check_out_date
        FROM bookings b
        JOIN guests g ON b.guest_id = g.guest_id
        JOIN rooms r ON b.room_id = r.room_id";

$result = mysqli_query($conn, $sql);
$bookings = [];
while($row = mysqli_fetch_assoc($result)) {
    $bookings[] = $row;
}
echo json_encode($bookings);
mysqli_close($conn);
?>
