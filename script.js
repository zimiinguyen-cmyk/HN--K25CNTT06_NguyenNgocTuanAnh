let patients = [
    { name: "Lê Văn A", phone: "0878767651", pressure: 140 },
    { name: "Lê Văn B", phone: "0878717651", pressure: 80 }
];

function btnRegister() {
    const Name = document.getElementById("patientName");
    const phone = document.getElementById("patientPhone");
    const bloodPressure = document.getElementById("blood-pressure");
}

if (Name == "") {
    alert("Tên bệnh nhân không được để trống");
}

if (phone == "") {
    alert("Số điện thoại không được để trống");
}

if (bloodPressure > 0) {
    alert("Huyết áp phải lớn hơn 0");
}

if (bloodPressure == "") {
    alert("Huyết áp không được để trống");
}