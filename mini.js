 document.getElementById("signin").addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;

  // ------------------ First name ------------------
  const first = document.getElementById("first").value.trim();
  const firsterror = document.getElementById("first-error");

  if (!first) {
    firsterror.textContent = "First name cannot be empty";
    isValid = false;
  } else if (first.length < 3) {
    firsterror.textContent = "First name cannot be less than 3 characters";
    isValid = false;
  } else {
    firsterror.textContent = "";
  }

  // ------------------ Last name ------------------
  const last = document.getElementById("last").value.trim();
  const lasterror = document.getElementById("last-error");

  if (!last) {
    lasterror.textContent = "Last name cannot be empty";
    isValid = false;
  } else if (last.length < 3) {
    lasterror.textContent = "Last name cannot be less than 3 characters";
    isValid = false;
  } else {
    lasterror.textContent = "";
  }

  // ------------------ Mobile ------------------
  const mobile = document.getElementById("mobile").value.trim();
  const mobileerror = document.getElementById("mobile-error");

  if (!mobile) {
    mobileerror.textContent = "Mobile number cannot be empty";
    isValid = false;
  } else if (!/^\d{11}$/.test(mobile)) {
    mobileerror.textContent = "Mobile number must be exactly 11 digits";
    isValid = false;
  } else {
    mobileerror.textContent = "";
  }

  // ------------------ Email ------------------
  const email = document.getElementById("email").value.trim();
  const emailerror = document.getElementById("email-error");

  if (!email) {
    emailerror.textContent = "Email cannot be empty";
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailerror.textContent = "Please enter a valid email (e.g. example@gmail.com)";
    isValid = false;
  } else {
    emailerror.textContent = "";
  }

  // ------------------ Password ------------------
  const password = document.getElementById("password").value.trim();
  const passworderror = document.getElementById("password-error");

  if (!password) {
    passworderror.textContent = "Password cannot be empty";
    isValid = false;
  } else if (password.length < 8) {
    passworderror.textContent = "Password must be at least 8 characters";
    isValid = false;
  } else if (!/[A-Z]/.test(password)) {
    passworderror.textContent = "Password must contain at least one uppercase letter (A–Z)";
    isValid = false;
  } else if (!/[a-z]/.test(password)) {
    passworderror.textContent = "Password must contain at least one lowercase letter (a–z)";
    isValid = false;
  } else if (/[^A-Za-z0-9]/.test(password)) {
    passworderror.textContent = "Password must contain only letters and numbers";
    isValid = false;
  } else {
    passworderror.textContent = "";
  }

  // ------------------ Confirm Password ------------------
  const confirm = document.getElementById("confirm-password").value.trim();
  const confirmerror = document.getElementById("confirm-error");

  if (!confirm) {
    confirmerror.textContent = "Confirm password cannot be empty";
    isValid = false;
  } else if (confirm !== password) {
    confirmerror.textContent = "Passwords do not match";
    isValid = false;
  } else {
    confirmerror.textContent = "";
  }

  // ------------------ Final check ------------------
  if (isValid) {
    alert("Form submitted successfully!");
  }
});

// ------------------ Allow only numbers in mobile input ------------------
document.getElementById("mobile").addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, "");
});

// ------------------ Fill day, month, and year ------------------
window.onload = function () {
  // Days
  for (var i = 1; i <= 31; i++) {
    var option = document.createElement("option");
    option.value = i;
    option.textContent = i;
    document.getElementById("day").appendChild(option);
  }

  // Months
  var month = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  for (var i = 1; i <= 12; i++) {
    var option = document.createElement("option");
    option.value = i;
    option.textContent = i + " - " + month[i - 1];
    document.getElementById("month").appendChild(option);
  }

  // Years
  for (var i = 1960; i <= 2025; i++) {
    var option = document.createElement("option");
    option.value = i;
    option.textContent = i;
    document.getElementById("years").appendChild(option);
  }
};

   