

const signInBtn = document.getElementById('signInBtn');
const signUpBtn = document.getElementById('signUpBtn');
const signInForm = document.getElementById('signInForm');
const signUpForm = document.getElementById('signUpForm');

signInBtn.addEventListener('click', () => {
    signInBtn.classList.add('active');
    signUpBtn.classList.remove('active');
    signInForm.classList.remove('d-none');
    signUpForm.classList.add('d-none');
});

signUpBtn.addEventListener('click', () => {
    signUpBtn.classList.add('active');
    signInBtn.classList.remove('active');
    signUpForm.classList.remove('d-none');
    signInForm.classList.add('d-none');
});



/* For pass visible */

// Function to toggle password visibility
function togglePassword(inputId, toggleIconId) {
    const passwordInput = document.getElementById(inputId);
    const toggleIcon = document.getElementById(toggleIconId);
    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";
    toggleIcon.classList.toggle("fa-eye");
    toggleIcon.classList.toggle("fa-eye-slash");
}

// Add event listeners for the sign-in and sign-up password inputs
document.getElementById('toggleSignInPassword').addEventListener('click', () => {
    togglePassword('signInPassword', 'toggleSignInPassword');
});

document.getElementById('toggleSignUpPassword').addEventListener('click', () => {
    togglePassword('signUpPassword', 'toggleSignUpPassword');
    togglePassword('signUpConfirmPassword', 'toggleSignUpConfirmPassword');
});


document.getElementById('toggleSignUpConfirmPassword').addEventListener('click', () => {
    togglePassword('signUpPassword', 'toggleSignUpPassword');
    togglePassword('signUpConfirmPassword', 'toggleSignUpConfirmPassword');
});



