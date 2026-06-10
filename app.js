document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const loginCard = document.getElementById('login-card');
    const loginForm = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailGroup = document.getElementById('group-email');
    const passwordGroup = document.getElementById('group-password');
    const submitBtn = document.getElementById('submit-btn');
    const passwordToggle = document.getElementById('password-toggle');
    const eyeIcon = document.getElementById('eye-icon');
    const toastAlert = document.getElementById('toast-alert');
    const toastMsg = document.getElementById('toast-msg');
    
    // SVGs for Password Toggle
    const eyeOpenSvg = `
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
    `;
    const eyeCloseSvg = `
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
        <line x1="1" y1="1" x2="23" y2="23"></line>
    `;

    // Initialize password toggle icon
    eyeIcon.innerHTML = eyeOpenSvg;

    // Toast Function
    function showToast(message, type = 'success') {
        toastMsg.textContent = message;
        
        // Custom styling based on type
        if (type === 'success') {
            toastAlert.style.borderColor = 'rgba(16, 185, 129, 0.3)';
            toastAlert.style.background = 'rgba(16, 185, 129, 0.15)';
            toastAlert.style.color = 'var(--success-color)';
        } else if (type === 'info') {
            toastAlert.style.borderColor = 'rgba(99, 102, 241, 0.3)';
            toastAlert.style.background = 'rgba(99, 102, 241, 0.15)';
            toastAlert.style.color = 'var(--accent-indigo)';
        }
        
        toastAlert.classList.add('show');
        
        setTimeout(() => {
            toastAlert.classList.remove('show');
        }, 3000);
    }

    // Toggle Password Visibility
    passwordToggle.addEventListener('click', () => {
        const isPassword = passwordInput.getAttribute('type') === 'password';
        passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
        eyeIcon.innerHTML = isPassword ? eyeCloseSvg : eyeOpenSvg;
        passwordToggle.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
    });

    // Validation Functions
    function validateEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(email).toLowerCase());
    }

    function checkEmailValidation() {
        const val = emailInput.value.trim();
        if (val === '') {
            emailGroup.classList.add('invalid');
            document.querySelector('#error-email span').textContent = 'Email address is required.';
            return false;
        } else if (!validateEmail(val)) {
            emailGroup.classList.add('invalid');
            document.querySelector('#error-email span').textContent = 'Please enter a valid email address.';
            return false;
        } else {
            emailGroup.classList.remove('invalid');
            return true;
        }
    }

    function checkPasswordValidation() {
        const val = passwordInput.value;
        if (val === '') {
            passwordGroup.classList.add('invalid');
            document.querySelector('#error-password span').textContent = 'Password is required.';
            return false;
        } else if (val.length < 8) {
            passwordGroup.classList.add('invalid');
            document.querySelector('#error-password span').textContent = 'Password must be at least 8 characters.';
            return false;
        } else {
            passwordGroup.classList.remove('invalid');
            return true;
        }
    }

    // Remove errors on input
    emailInput.addEventListener('input', () => {
        if (emailInput.value.trim() !== '' && validateEmail(emailInput.value.trim())) {
            emailGroup.classList.remove('invalid');
        }
    });

    passwordInput.addEventListener('input', () => {
        if (passwordInput.value.length >= 8) {
            passwordGroup.classList.remove('invalid');
        }
    });

    // Handle Form Submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const isEmailValid = checkEmailValidation();
        const isPasswordValid = checkPasswordValidation();

        if (!isEmailValid || !isPasswordValid) {
            // Shake the card if validation fails
            loginCard.classList.add('error-shake');
            setTimeout(() => {
                loginCard.classList.remove('error-shake');
            }, 500);
            return;
        }

        // Mock Loading State
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            
            // Show successful login toast
            showToast(`Welcome back, ${emailInput.value.split('@')[0]}!`, 'success');
            
            // Optional reset
            loginForm.reset();
            // Trigger floating label state reset
            emailInput.blur();
            passwordInput.blur();
        }, 1500);
    });

    // Mock Actions for social buttons
    document.getElementById('btn-google').addEventListener('click', () => {
        showToast('Connecting to Google...', 'info');
    });

    document.getElementById('btn-github').addEventListener('click', () => {
        showToast('Connecting to GitHub...', 'info');
    });

    // Mock Actions for links
    document.getElementById('forgot-password-link').addEventListener('click', (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        if (email && validateEmail(email)) {
            showToast(`Password reset link sent to ${email}!`, 'success');
        } else {
            showToast('Please enter your email address first.', 'info');
            emailGroup.classList.add('invalid');
            document.querySelector('#error-email span').textContent = 'Enter email to receive reset link.';
            loginCard.classList.add('error-shake');
            setTimeout(() => {
                loginCard.classList.remove('error-shake');
            }, 500);
        }
    });

    document.getElementById('signup-link').addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Sign up registration portal coming soon!', 'info');
    });
});
