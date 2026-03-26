// Sign Up and Sign In functionality with localStorage

const signUpBtn = document.getElementById("signUpBtn");
const signInBtn = document.getElementById("signInBtn");
const signUpEmail = document.getElementById("signUpEmail");
const signUpPassword = document.getElementById("signUpPassword");
const signInEmail = document.getElementById("signInEmail");
const signInPassword = document.getElementById("signInPassword");
const errorMessage = document.getElementById("errorMessage");
const successMessage = document.getElementById("successMessage");
const goToTasksBtn = document.getElementById("goToTasksBtn");

signUpBtn.addEventListener("click", () => {
    const email = signUpEmail.value.trim();
    const password = signUpPassword.value.trim();

    if (email && password) {
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userPassword", password);
        alert("Sign Up Successful!");
        clearFields();
    } else {
        alert("Please enter a valid email and password.");
    }
});

signInBtn.addEventListener("click", () => {
    const email = signInEmail.value.trim();
    const password = signInPassword.value.trim();

    const storedEmail = localStorage.getItem("userEmail");
    const storedPassword = localStorage.getItem("userPassword");

    if (email === storedEmail && password === storedPassword) {
        successMessage.style.display = "block";
        errorMessage.style.display = "none";
    } else {
        errorMessage.style.display = "block";
    }
});

goToTasksBtn.addEventListener("click", () => {
    window.location.href = "tasks.html"; // Go to the tasks page
});

function clearFields() {
    signUpEmail.value = '';
    signUpPassword.value = '';
    signInEmail.value = '';
    signInPassword.value = '';
}