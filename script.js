window.onload = function() {
    loadRooms();
    loadGuests();
    loadBookings();
};

function loadRooms() {
    fetch("backend/get_rooms.php")
    .then(res => res.json())
    .then(data => {
        let roomSelect = document.getElementById("room_select");
        roomSelect.innerHTML = "";
        data.forEach(room => {
            if(room.status === "Available"){
                let option = document.createElement("option");
                option.value = room.room_id;
                option.textContent = room.room_number + " (" + room.room_type + ")";
                roomSelect.appendChild(option);
            }
        });
    });
}

function loadGuests() {
    fetch("backend/get_guests.php")
    .then(res => res.json())
    .then(data => {
        let guestSelect = document.getElementById("guest_select");
        guestSelect.innerHTML = "";
        data.forEach(guest => {
            let option = document.createElement("option");
            option.value = guest.guest_id;
            option.textContent = guest.name;
            guestSelect.appendChild(option);
        });
    });
}

function loadBookings() {
    fetch("backend/get_bookings.php")
    .then(res => res.json())
    .then(data => {
        let div = document.getElementById("bookingList");
        div.innerHTML = "";
        data.forEach(b => {
            div.innerHTML += `<div>${b.guest_name} booked Room ${b.room_number} (${b.room_type}) from ${b.check_in_date} to ${b.check_out_date}</div>`;
        });
    });
}

function addRoom() {
    let formData = new FormData();
    formData.append("room_number", document.getElementById("room_number").value);
    formData.append("room_type", document.getElementById("room_type").value);
    formData.append("price", document.getElementById("price").value);

    fetch("backend/add_room.php", {method:"POST", body: formData})
    .then(res=>res.text())
    .then(r=>{ if(r=="success"){ loadRooms(); alert("Room added!"); } });
}

function addGuest() {
    let formData = new FormData();
    formData.append("name", document.getElementById("guest_name").value);
    formData.append("email", document.getElementById("guest_email").value);
    formData.append("phone", document.getElementById("guest_phone").value);

    fetch("backend/add_guest.php", {method:"POST", body: formData})
    .then(res=>res.text())
    .then(r=>{ if(r=="success"){ loadGuests(); alert("Guest added!"); } });
}

function addBooking() {
    let formData = new FormData();
    formData.append("guest_id", document.getElementById("guest_select").value);
    formData.append("room_id", document.getElementById("room_select").value);
    formData.append("check_in", document.getElementById("check_in").value);
    formData.append("check_out", document.getElementById("check_out").value);

    fetch("backend/add_booking.php", {method:"POST", body: formData})
    .then(res=>res.text())
    .then(r=>{ if(r=="success"){ loadBookings(); loadRooms(); alert("Room booked!"); } });
}
