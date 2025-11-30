const registerButton = document.getElementById('register');
const loginButton = document.getElementById('login');
const container = document.getElementById('container');

registerButton.onclick = function(){
	 container.className = 'active';
};
loginButton.onclick = function(){
		container.className = 'close';
};

// Get references to the form elements
const loginEmailInput = document.getElementById('loginEmail');
const loginPasswordInput = document.getElementById('loginPassword');
const loginSubmitButton = document.getElementById('loginSubmit');
const rememberMeCheckbox = document.getElementById('rememberMe'); // Added this line

const registerNameInput = document.getElementById('registerName');
const registerEmailInput = document.getElementById('registerEmail');
const registerPasswordInput = document.getElementById('registerPassword');
const registerSubmitButton = document.getElementById('registerSubmit');

// Check for logged-in user on page load
window.addEventListener('load', () => {
    if (localStorage.getItem('loggedInUser') || sessionStorage.getItem('loggedInUser')) {
        window.location.href = 'main.html';
    }
});

// Function to handle user registration
function handleRegister(event) {
    event.preventDefault(); // Prevent default form submission

    const name = registerNameInput.value;
    const email = registerEmailInput.value;
    const password = registerPasswordInput.value;

    if (!name || !email || !password) {
        alert('Please fill in all registration fields.');
        return;
    }

    const acceptTermsCheckbox = document.getElementById('acceptTerms');
    if (!acceptTermsCheckbox.checked) {
        alert('You must accept the terms and conditions to register.');
        return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if user with this email already exists
    const userExists = users.some(user => user.email === email);
    if (userExists) {
        alert('User with this email already exists. Please try logging in or use a different email.');
        return;
    }

    // Add new user
    users.push({ name, email, password, active: true, subscription: null });
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration successful! You can now log in.');
    // Optionally, clear the form or switch to login view
    registerNameInput.value = '';
    registerEmailInput.value = '';
    registerPasswordInput.value = '';
    container.className = 'close'; // Switch to login view
}

// Function to handle user login
function handleLogin(event) {
    event.preventDefault(); // Prevent default form submission

    const email = loginEmailInput.value;
    const password = loginPasswordInput.value;

    if (!email || !password) {
        alert('Please enter both email and password.');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Find user by email and check password
    const user = users.find(user => user.email === email && user.password === password);

    if (user && user.active === false) {
        alert('This account has been deactivated. Contact the administrator.');
        return;
    }

    if (user) {
        alert('Login successful!');
        // Store user data for profile page
        localStorage.setItem('user', JSON.stringify(user));

        if (rememberMeCheckbox.checked) { // Added this check
            localStorage.setItem('loggedInUser', JSON.stringify(user)); // Store logged-in user info persistently
            localStorage.setItem('rememberedEmail', email); // Store the email
        } else {
             // If 'Remember Me' is not checked, explicitly remove any previously stored session and remembered email
             sessionStorage.setItem('loggedInUser', JSON.stringify(user));
             localStorage.removeItem('rememberedEmail');
        }
        window.location.href = 'index.html'; // Redirect to index page
    } else {
        alert('Invalid email or password.');
    }
}

// On page load, check if an email was remembered
window.addEventListener('load', () => {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        loginEmailInput.value = rememberedEmail;
        rememberMeCheckbox.checked = true;
    }
});

// Attach event listeners to the submit buttons
registerSubmitButton.addEventListener('click', handleRegister);
loginSubmitButton.addEventListener('click', handleLogin);