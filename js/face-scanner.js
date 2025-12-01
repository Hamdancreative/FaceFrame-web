let scanProgress = 0;
let scanInterval;

function startFaceScan() {
    // Show files screen
    showScreen('files');
    
    // Reset progress
    scanProgress = 0;
    updateProgressCircle(0);
    
    // Start progress simulation
    scanInterval = setInterval(() => {
        scanProgress += Math.random() * 15;
        if (scanProgress >= 100) {
            scanProgress = 100;
            clearInterval(scanInterval);
            simulateFaceMatch();
        }
        updateProgressCircle(scanProgress);
    }, 200);
}

function updateProgressCircle(progress) {
    const circle = document.querySelector('.progress-ring-circle');
    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;
    
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    circle.style.strokeDashoffset = offset;
    
    document.getElementById('match-percent').textContent = `${Math.round(progress)}%`;
}

function simulateFaceMatch() {
    // Load photos after successful scan
    setTimeout(() => {
        loadPhotos();
        
        // Show success message
        const progressText = document.querySelector('.progress-text span');
        progressText.innerHTML = '<i class="bx bx-check" style="color: #10B981;"></i> Match Found!';
    }, 500);
}

// Add to main.js event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Add screenshot protection for payment modal
    const paymentModal = document.getElementById('payment-modal');
    
    paymentModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closePaymentModal();
        }
    });
    
    // Escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && paymentModal.classList.contains('active')) {
            closePaymentModal();
        }
    });
});