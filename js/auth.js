let currentPhone = '';

function sendOTP() {
    const phoneInput = document.getElementById('phone-input');
    const phone = phoneInput.value.trim();
    
    if (!phone) {
        alert('Please enter your phone number');
        return;
    }
    
    if (phone.length < 10) {
        alert('Please enter a valid phone number');
        return;
    }
    
    currentPhone = phone;
    
    // Show loading state
    const btn = document.querySelector('#phone-auth .btn-primary');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i><span>Sending...</span>';
    btn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        document.getElementById('phone-auth').classList.remove('active');
        document.getElementById('otp-auth').classList.add('active');
        document.getElementById('phone-display').textContent = phone;
        
        // Reset button
        btn.innerHTML = originalText;
        btn.disabled = false;
        
        // Auto-focus first OTP input
        document.querySelector('.otp-input').focus();
    }, 2000);
}

function moveToNext(input) {
    const maxLength = parseInt(input.getAttribute('maxlength'));
    const currentLength = input.value.length;
    
    if (currentLength >= maxLength) {
        const next = input.nextElementSibling;
        if (next && next.classList.contains('otp-input')) {
            next.focus();
        }
    }
}

function verifyOTP() {
    const otpInputs = document.querySelectorAll('.otp-input');
    let otp = '';
    
    otpInputs.forEach(input => {
        otp += input.value;
    });
    
    if (otp.length !== 6) {
        alert('Please enter the complete 6-digit OTP');
        return;
    }
    
    // Show loading state
    const btn = document.querySelector('#otp-auth .btn-primary');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i><span>Verifying...</span>';
    btn.disabled = true;
    
    // Simulate verification
    setTimeout(() => {
        // Success - Show main app
        document.getElementById('auth-screen').classList.remove('active');
        document.getElementById('main-app').classList.add('active');
        document.getElementById('home-screen').classList.add('active');
        
        // Reset button
        btn.innerHTML = originalText;
        btn.disabled = false;
    }, 2000);
}

function resendOTP() {
    alert('OTP has been resent to your phone');
    
    // Clear OTP inputs
    const otpInputs = document.querySelectorAll('.otp-input');
    otpInputs.forEach(input => {
        input.value = '';
    });
    
    // Focus first input
    otpInputs[0].focus();
}