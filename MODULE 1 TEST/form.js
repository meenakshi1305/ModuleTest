document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("form");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const pass = document.getElementById("pass").value.trim();
    const email = document.getElementById("email").value.trim();

    // Get error elements
    const nameErr = document.getElementById("nameErr");
    const passErr = document.getElementById("passErr");
    const emailErr = document.getElementById("emailErr");

    // Reset errors
    nameErr.textContent = "";
    passErr.textContent = "";
    emailErr.textContent = "";

    let isValid = true;

    // Name validation
    if (name === "") {
      nameErr.textContent = "Name is required";
      isValid = false;
    } else if (!/^[A-Za-z\s]+$/.test(name)) {
      nameErr.textContent = "Name must contain only letters";
      isValid = false;
    }

    // Age validation
    if (pass === "") {
      passErr.textContent = "password is required";
      isValid = false;
    } else if (pass.length <= 6) {
      passErr.textContent = "Enter a valid password (6 characters)";
      isValid = false;
    }

    // Email validation
    if (email === "") {
      emailErr.textContent = "Email is required";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailErr.textContent = "Enter a valid email address";
      isValid = false;
    }

    // Final result
    if (isValid) {
      alert("Form submitted successfully!");
      form.reset();
    }
  });
});
