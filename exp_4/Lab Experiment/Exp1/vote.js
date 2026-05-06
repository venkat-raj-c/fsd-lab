// ✅ Calculate Age from DOB
function calculateAge() {
  let dob = document.getElementById("dob").value;
  let ageBox = document.getElementById("age");

  if (dob === "") {
    ageBox.value = "";
    return;
  }

  let birthDate = new Date(dob);
  let today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  let month = today.getMonth() - birthDate.getMonth();

  if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  ageBox.value = age;

  if (age < 18 || age > 100) {
    alert("Your age is not eligible for voting!");
    document.getElementById("dob").value = "";
    ageBox.value = "";
  }
}

// ✅ Voter ID validation (basic)
function voterIdValidation() {
  let voter = document.getElementById("voterId").value.trim();

  if (voter.length !== 10) {
    alert("Invalid Voter ID! (Must be 10 characters)");
    return false;
  }
  return true;
}

// ✅ Form submit validation
document.getElementById("regForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let father = document.getElementById("father").value.trim();
  let mother = document.getElementById("mother").value.trim();
  let aadhaar = document.getElementById("aadhaar").value.trim();
  let pincode = document.getElementById("pincode").value.trim();
  let voterId = document.getElementById("voterId").value.trim();
  let dob = document.getElementById("dob").value;
  let age = document.getElementById("age").value.trim();
  let street = document.getElementById("street").value.trim();
  let assembly = document.getElementById("assembly").value.trim();
  let state = document.getElementById("state").value;

  // ✅ Required fields check
  if (
    name === "" || email === "" || phone === "" || father === "" ||
    mother === "" || aadhaar === "" || pincode === "" ||
    voterId === "" || dob === "" || street === "" ||
    assembly === "" || state === ""
  ) {
    alert("Please fill all fields!");
    return;
  }

  // ✅ Format validations
  if (!/^\d{10}$/.test(phone)) {
    alert("Phone must be 10 digits!");
    return;
  }

  if (!/^\d{12}$/.test(aadhaar)) {
    alert("Aadhaar must be 12 digits!");
    return;
  }

  if (!/^\d{6}$/.test(pincode)) {
    alert("Pincode must be 6 digits!");
    return;
  }

  if (age === "" || Number(age) < 18) {
    alert("Age must be 18+");
    return;
  }

  // ✅ SUCCESS OUTPUT (Demo Mode)
  document.getElementById("output").innerHTML =
    "Registration Successful for: " + name + " (" + state + ")";
});
