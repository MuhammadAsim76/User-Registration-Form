// Select all required elements
// Form
let registerForm = document.querySelector("#registerForm");

// Input fields
let firstName = document.querySelector("#firstName");
let firstError = document.querySelector("#firstNameError")
let lastName = document.querySelector("#lastName");
let lastNameError = document.querySelector("#lastNameError")
let username = document.querySelector("#username");
let usernameError = document.querySelector("#usernameError");
let phoneNumber = document.querySelector("#phoneNumber");
let phoneNumberError = document.querySelector("#phoneNumberError");
let address = document.querySelector("#address");
let addressError = document.querySelector("#addressError");
let dateOfBirth = document.querySelector("#dateOfBirth");
let dateOfBirthError = document.querySelector("#dateOfBirthError");
let email = document.querySelector("#email");
let emailError = document.querySelector("#emailError");
let gender = document.querySelector("#gender");
let genderError = document.querySelector("#genderError");
let password = document.querySelector("#password");
let passwordError = document.querySelector("#passwordError");
let showPassword = document.querySelector("#showPassword");
let confirmPassword = document.querySelector("#confirmPassword");
let confirmPasswordError = document.querySelector("#confirmPasswordError");
let showConfirmPassword = document.querySelector("#showConfirmPassword");
let verificationType = document.querySelector("#verificationType");
let verificationTypeError = document.querySelector("#verificationTypeError");
let lastFourDigits = document.querySelector("#lastFourDigits");
let lastFourDigitsError = document.querySelector("#lastFourDigitsError")


// All Regex Patterns
let namePattern = /^[a-zA-Z ]+$/;
let usernamePattern = /^[a-zA-Z0-9_]{3,20}$/;
let phoneNumberPattern = /^03[0-9]{9}$/;
let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
let addressPattern = /^[a-zA-Z0-9\s,./#-]{5,150}$/;
let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
let dobPattern = /^(19|20)\d{2}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/; 
let genderPattern = /^(?!$|Select gender$).*$/i;
let verificationTypePattern = /^(?!$|Select verification type$).*$/i;
let lastFourDigitsPattern = /^[0-9]{4}$/;



// Add addEventListener and preventDefault 
registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    ishas = true;

    // first name 
    if (!namePattern.test(firstName.value)) {
        if (firstName.value === "") {
            firstError.textContent = "First name is required"
        }
        else {
            firstError.textContent = "Enter the valid input"
        }
        ishas = false;
    }
    else {
        firstError.textContent = ""

    }


    // Second name 
    if (!namePattern.test(lastName.value)) {
        if (lastName.value === "") {
            lastNameError.textContent = "First name is required"
        }
        else {
            lastNameError.textContent = "Enter the valid input"
        }
        ishas = false;
    }
    else {
        lastNameError.textContent = ""

    }


    // Username
    if (!usernamePattern.test(username.value)) {
        if (username.value === "") {
            usernameError.textContent = "Username  is required"
        }
        else {
            usernameError.textContent = "Enter the valid input"
        }
        ishas = false;
    }
    else {
        usernameError.textContent = ""
    }

    // Phone Number
    if (!phoneNumberPattern.test(phoneNumber.value)) {
        if (phoneNumber.value === "") {
            phoneNumberError.textContent = "Phone Number is required"
        }
        else {
            phoneNumberError.textContent = "Enter the valid input"
        }
        ishas = false;
    }
    else {
        phoneNumberError.textContent = ""
    }


    // Address 
    if (!addressPattern.test(address.value)) {
        if (address.value === "") {
            addressError.textContent = "Address is required"
        }
        else {
            addressError.textContent = "Enter the valid input"
        }
        ishas = false;
    }
    else {
        addressError.textContent = ""
    }

    // Date of Birth 
    if (!dobPattern.test(dateOfBirth.value)) {
        if (dateOfBirth.value === "") {
            dateOfBirthError.textContent = "Date of Birth is required"
        }
        else {
            dateOfBirthError.textContent = "Enter the valid input"
        }
        ishas = false;
    }
    else {
        dateOfBirthError.textContent = ""
    }


    // Email Address
    if (!emailPattern.test(email.value)) {
        if (email.value === "") {
            emailError.textContent = "Email Address is required"
        }
        else {
            emailError.textContent = "Enter the valid input"
        }
        ishas = false;
    }
    else {
        emailError.textContent = ""
    }


    // Gender
    if (!genderPattern.test(gender.value)) {
        if (gender.value === "") {
            genderError.textContent = " gender is required"
        }
        else {
            genderError.textContent = "Enter the valid input"

        }
        ishas = false;
    }
    else {
        genderError.textContent = ""
    }



    // Password
    if (!passwordPattern.test(password.value)) {
        if (password.value === "") {
            passwordError.textContent = "Password is required"
        }
        else {
            passwordError.textContent = "Enter the valid input"
        }
        ishas = false;
    }
    else {
        passwordError.textContent = ""
    }


    // Confirm Password
    if (confirmPassword.value === "") {
        confirmPasswordError.textContent = "Confirm Password is required"
        ishas = false;
    }
    else if (confirmPassword.value !== password.value) {
        confirmPasswordError.textContent = "Passwords do not match"
        ishas = false;
    }
    else {
        confirmPasswordError.textContent = ""
    }


    // Verification Type
    if (!verificationTypePattern.test(verificationType.value)) {
        if (verificationType.value === "") {
            verificationTypeError.textContent = " Verification Type is required"
            
        }
        else {
            verificationTypeError.textContent = "Enter the valid input"

        }
        ishas = false;
    }
    else {
        verificationTypeError.textContent = ""
    }



    // Last Four Digits
    if (!lastFourDigitsPattern.test(lastFourDigits.value)) {
        if (lastFourDigits.value === "") {
            lastFourDigitsError.textContent = "Last Four Digits is required"
        }
        else {
            lastFourDigitsError.textContent = "Enter the valid input"
        } 
        ishas = false;
    }
    else {
        lastFourDigitsError.textContent = ""
    }
    if (ishas === true) {
        registerForm.reset()
  }

   
})



// Show / Hide Password
showPassword.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text"
        showPassword.textContent = "Hide"
    }
    else {
        password.type = "password"
        showPassword.textContent = "Show"
    }
})


// Show / Hide Confirm Password
showConfirmPassword.addEventListener("click", function () {
    if (confirmPassword.type === "password") {
        confirmPassword.type = "text"
        showConfirmPassword.textContent = "Hide"
    }
    else {
        confirmPassword.type = "password"
        showConfirmPassword.textContent = "Show"
    }
})
// remove error
password.addEventListener("input", function () {
    if (passwordPattern.test(password.value)) {
        passwordError.textContent = ""
    }
})


// Confirm Password Match 
confirmPassword.addEventListener("input", function () {
    if (confirmPassword.value !== "" && confirmPassword.value === password.value) {
        confirmPasswordError.textContent = ""
    }
})