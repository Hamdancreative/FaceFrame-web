let cameraStream = null;
let isCameraActive = false;
let faceDetectionInterval = null;

async function openCameraScanner() {
    document.getElementById('camera-modal').classList.add('active');
    
    try {
        await startCamera();
    } catch (error) {
        console.error('Camera error:', error);
        // Fallback to simulated camera for mobile
        startSimulatedCamera();
    }
}

async function startCamera() {
    // Check if getUserMedia is available
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('getUserMedia is not supported in this browser');
    }

    const video = document.getElementById('camera-video');
    const status = document.getElementById('camera-status');
    const instruction = document.getElementById('camera-instruction');
    
    try {
        // Request camera access
        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: 'user',
                width: { ideal: 1280 },
                height: { ideal: 720 }
            },
            audio: false
        });
        
        video.srcObject = cameraStream;
        isCameraActive = true;
        
        status.textContent = 'Camera Active';
        instruction.textContent = 'Position your face in the circle';
        
        // Start face detection simulation
        startFaceDetection();
        
    } catch (error) {
        if (error.name === 'NotAllowedError') {
            showNotification('Camera access was denied. Please allow camera permissions in your browser settings.', 'error');
        } else if (error.name === 'NotFoundError') {
            showNotification('No camera found on your device.', 'error');
        } else if (error.name === 'NotSupportedError') {
            showNotification('Camera is not supported on this device.', 'error');
        } else {
            showNotification('Error accessing camera: ' + error.message, 'error');
        }
        // Fallback to simulated camera
        startSimulatedCamera();
    }
}

function startSimulatedCamera() {
    const video = document.getElementById('camera-video');
    const status = document.getElementById('camera-status');
    const instruction = document.getElementById('camera-instruction');
    
    // Hide real video element
    video.style.display = 'none';
    
    // Create simulated camera view
    const cameraView = document.querySelector('.camera-view');
    const simulatedView = document.createElement('div');
    simulatedView.className = 'simulated-camera';
    simulatedView.innerHTML = `
        <div class="camera-placeholder">
            <i class='bx bx-camera'></i>
            <p>Camera Simulation</p>
        </div>
    `;
    
    cameraView.appendChild(simulatedView);
    
    status.textContent = 'Camera Simulation';
    instruction.textContent = 'This is a camera simulation for demo purposes';
    
    // Start face detection simulation
    startFaceDetection();
}

function startFaceDetection() {
    let detectionProgress = 0;
    const matchElement = document.getElementById('face-match-percent');
    const status = document.getElementById('camera-status');
    const instruction = document.getElementById('camera-instruction');
    const captureBtn = document.getElementById('capture-btn');
    
    // Reset button state
    captureBtn.disabled = true;
    captureBtn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i><span>Detecting Face...</span>';
    
    faceDetectionInterval = setInterval(() => {
        // Simulate face detection progress
        detectionProgress += Math.random() * 15;
        
        if (detectionProgress >= 100) {
            detectionProgress = 100;
            clearInterval(faceDetectionInterval);
            
            // Face detected successfully
            status.textContent = 'Face Detected!';
            instruction.textContent = 'Face recognized successfully';
            matchElement.textContent = '100%';
            
            // Enable capture button
            captureBtn.disabled = false;
            captureBtn.innerHTML = '<i class="bx bx-camera"></i><span>Capture Face</span>';
            
            // Add success visual feedback
            const faceGuide = document.querySelector('.face-guide');
            if (faceGuide) {
                faceGuide.style.borderColor = '#10B981';
            }
            
        } else {
            matchElement.textContent = Math.round(detectionProgress) + '%';
            
            // Update instructions based on progress
            if (detectionProgress < 30) {
                instruction.textContent = 'Move face into the circle';
            } else if (detectionProgress < 60) {
                instruction.textContent = 'Keep your face steady';
            } else if (detectionProgress < 90) {
                instruction.textContent = 'Analyzing facial features...';
            }
        }
    }, 200);
}

function captureFace() {
    const video = document.getElementById('camera-video');
    const canvas = document.getElementById('camera-canvas');
    const captureBtn = document.getElementById('capture-btn');
    const status = document.getElementById('camera-status');
    
    // Show capturing state
    captureBtn.disabled = true;
    captureBtn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i><span>Processing...</span>';
    status.textContent = 'Processing face data...';
    
    // Capture image from video (if real camera is active)
    if (isCameraActive && video.srcObject) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext('2d');
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
    }
    
    // Simulate processing time
    setTimeout(() => {
        // Stop camera
        stopCamera();
        
        // Close camera modal
        closeCamera();
        
        // Start the scanning process with captured face
        startFaceScanWithCapture();
        
        showNotification('Face captured successfully! Searching for your photos...', 'success');
        
    }, 1500);
}

function startFaceScanWithCapture() {
    // Show files screen
    showScreen('files');
    
    // Update scanner status
    const scanner = document.querySelector('.modern-scanner');
    if (scanner) {
        scanner.classList.remove('scanner-complete');
        scanner.classList.add('scanner-scanning');
    }
    
    updateScannerStatus('Processing...', 'Analyzing captured face', 0);
    
    // Simulate photo matching process
    let matchProgress = 0;
    const matchInterval = setInterval(() => {
        matchProgress += Math.random() * 12 + 3; // 3-15% per interval
        
        if (matchProgress >= 100) {
            matchProgress = 100;
            clearInterval(matchInterval);
            completeFaceScan();
        }
        
        updateScannerStatus('Finding Photos...', getScanDescription(matchProgress), matchProgress);
    }, 300);
}

function stopCamera() {
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => {
            track.stop();
        });
        cameraStream = null;
    }
    
    if (faceDetectionInterval) {
        clearInterval(faceDetectionInterval);
        faceDetectionInterval = null;
    }
    
    isCameraActive = false;
}

function closeCamera() {
    stopCamera();
    document.getElementById('camera-modal').classList.remove('active');
    
    // Reset camera UI
    document.getElementById('face-match-percent').textContent = '0%';
    document.getElementById('camera-status').textContent = 'Position your face in the frame';
    document.getElementById('camera-instruction').textContent = 'Make sure your face is well lit and centered';
    
    const captureBtn = document.getElementById('capture-btn');
    captureBtn.disabled = false;
    captureBtn.innerHTML = '<i class="bx bx-camera"></i><span>Capture Face</span>';
    
    // Reset face guide
    const faceGuide = document.querySelector('.face-guide');
    if (faceGuide) {
        faceGuide.style.borderColor = 'var(--primary)';
    }
    
    // Remove simulated camera if it exists
    const simulatedView = document.querySelector('.simulated-camera');
    if (simulatedView) {
        simulatedView.remove();
    }
    
    // Show real video element again
    const video = document.getElementById('camera-video');
    video.style.display = 'block';
}

// Update the existing face scanner functions
function updateScannerStatus(status, description, progress) {
    const statusElement = document.getElementById('scanner-status');
    const descriptionElement = document.getElementById('scanner-description');
    const percentElement = document.getElementById('match-percent');
    
    if (statusElement) statusElement.textContent = status;
    if (descriptionElement) descriptionElement.textContent = description;
    if (percentElement) percentElement.textContent = `${Math.round(progress)}%`;
}

function getScanDescription(progress) {
    if (progress < 25) return 'Processing face data...';
    if (progress < 50) return 'Searching in photo database...';
    if (progress < 75) return 'Matching facial features...';
    return 'Finalizing results...';
}

function completeFaceScan() {
    const scanner = document.querySelector('.modern-scanner');
    if (!scanner) return;
    
    // Add success animation
    scanner.classList.remove('scanner-scanning');
    scanner.classList.add('scanner-complete');
    
    // Add checkmark to face icon
    const faceIcon = document.querySelector('.face-icon');
    if (faceIcon && !faceIcon.querySelector('.success-check')) {
        faceIcon.innerHTML += `
            <div class="success-check">
                <i class='bx bx-check'></i>
            </div>
        `;
    }
    
    updateScannerStatus('Photos Found!', '24 matching photos ready to view', 100);
    
    // Load photos after a brief delay
    setTimeout(() => {
        loadPhotos();
        showNotification('Face scan completed! Found 24 photos matching your profile.', 'success');
    }, 1000);
}

// Handle page visibility changes
document.addEventListener('visibilitychange', function() {
    if (document.hidden && isCameraActive) {
        stopCamera();
    }
});

// Handle beforeunload to clean up camera
window.addEventListener('beforeunload', function() {
    if (isCameraActive) {
        stopCamera();
    }
});