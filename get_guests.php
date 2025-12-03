<?php
include "db_connect.php";

$result = mysqli_query($conn, "SELECT * FROM guests");
$guests = [];
while($row = mysqli_fetch_assoc($result)) {
    $guests[] = $row;
}
echo json_encode($guests);
mysqli_close($conn);
?>
