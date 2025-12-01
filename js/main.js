let currentScreen = 'home';
let selectedPaymentMethod = 'mpesa';
let likedPhotos = new Set();

// Navigation function
function showScreen(screenName) {
    console.log('Showing screen:', screenName);
    
    // Hide all screens
    document.querySelectorAll('.app-screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected screen
    const targetScreen = document.getElementById(`${screenName}-screen`);
    if (targetScreen) {
        targetScreen.classList.add('active');
        
        // Activate corresponding nav item
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            if (item.getAttribute('onclick') === `showScreen('${screenName}')`) {
                item.classList.add('active');
            }
        });
        
        currentScreen = screenName;
        
        // Load content based on screen
        if (screenName === 'files') {
            loadPhotos();
        } else if (screenName === 'messages') {
            loadMessages();
        }
    }
}

function switchSegment(segment) {
    // Remove active class from all segment buttons
    document.querySelectorAll('.segment-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Activate clicked segment
    event.target.classList.add('active');
    
    // Filter photos based on segment
    filterPhotos(segment);
}

function filterPhotos(segment) {
    const photos = document.querySelectorAll('.photo-item');
    
    photos.forEach(photo => {
        const type = photo.getAttribute('data-type');
        
        switch(segment) {
            case 'all':
                photo.style.display = 'block';
                break;
            case 'photos':
                photo.style.display = type === 'photo' ? 'block' : 'none';
                break;
            case 'videos':
                photo.style.display = type === 'video' ? 'block' : 'none';
                break;
        }
    });
}

function loadPhotos() {
    const photosGrid = document.getElementById('photos-grid');
    if (!photosGrid) return;
    
    // Sample photos data
    const photos = [
        { id: 1, url: 'https://picsum.photos/300/400?random=1', type: 'photo', liked: false },
        { id: 2, url: 'https://picsum.photos/300/400?random=2', type: 'photo', liked: true },
        { id: 3, url: 'https://picsum.photos/300/400?random=3', type: 'video', liked: false },
        { id: 4, url: 'https://picsum.photos/300/400?random=4', type: 'photo', liked: false },
        { id: 5, url: 'https://picsum.photos/300/400?random=5', type: 'photo', liked: false },
        { id: 6, url: 'https://picsum.photos/300/400?random=6', type: 'video', liked: false }
    ];
    
    photosGrid.innerHTML = photos.map(photo => `
        <div class="photo-item" data-type="${photo.type}" data-id="${photo.id}">
            <img src="${photo.url}" alt="Photo ${photo.id}">
            <div class="photo-overlay">
                <button class="like-btn ${photo.liked ? 'liked' : ''}" onclick="toggleLike(${photo.id})">
                    <i class='bx ${photo.liked ? 'bxs-heart' : 'bx-heart'}'></i>
                </button>
                <button class="download-btn" onclick="openPaymentModal('${photo.url}')">
                    Download
                </button>
            </div>
        </div>
    `).join('');
}

function toggleLike(photoId) {
    const likeBtn = document.querySelector(`.photo-item[data-id="${photoId}"] .like-btn`);
    const icon = likeBtn.querySelector('i');
    
    if (likedPhotos.has(photoId)) {
        likedPhotos.delete(photoId);
        likeBtn.classList.remove('liked');
        icon.className = 'bx bx-heart';
    } else {
        likedPhotos.add(photoId);
        likeBtn.classList.add('liked');
        icon.className = 'bx bxs-heart';
        
        // Simulate sending like to photographer
        setTimeout(() => {
            console.log(`Like sent to photographer for photo ${photoId}`);
        }, 500);
    }
}

function openPaymentModal(photoUrl) {
    document.getElementById('payment-photo').src = photoUrl;
    document.getElementById('payment-modal').classList.add('active');
    
    // Prevent right-click and drag
    const photoPreview = document.querySelector('.photo-preview');
    photoPreview.addEventListener('contextmenu', preventAction);
    photoPreview.addEventListener('dragstart', preventAction);
}

function closePaymentModal() {
    document.getElementById('payment-modal').classList.remove('active');
    
    // Remove event listeners
    const photoPreview = document.querySelector('.photo-preview');
    photoPreview.removeEventListener('contextmenu', preventAction);
    photoPreview.removeEventListener('dragstart', preventAction);
}

function preventAction(e) {
    e.preventDefault();
    return false;
}

function selectPayment(method) {
    selectedPaymentMethod = method;
    
    // Update UI
    document.querySelectorAll('.payment-method').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

function processPayment() {
    const name = document.getElementById('payer-name').value.trim();
    const phone = document.getElementById('payer-phone').value.trim();
    
    if (!name) {
        alert('Please enter your full name');
        return;
    }
    
    if (!phone) {
        alert('Please enter your phone number');
        return;
    }
    
    // Show processing state
    const btn = document.querySelector('.modal-footer .btn-primary');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i><span>Processing...</span>';
    btn.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        alert(`Payment successful! STK push sent to ${phone}. You will receive your photo shortly.`);
        closePaymentModal();
        
        // Reset form
        document.getElementById('payer-name').value = '';
        document.getElementById('payer-phone').value = '';
        
        // Reset button
        btn.innerHTML = originalText;
        btn.disabled = false;
    }, 3000);
}

function loadMessages() {
    const messagesList = document.getElementById('messages-list');
    if (!messagesList) return;
    
    // Sample messages
    const messages = [
        { text: 'Hi! I found some great photos of you from the event. Would you like to see them?', sender: 'photographer', time: '2 hours ago' },
        { text: 'Yes, please! How can I access them?', sender: 'user', time: '1 hour ago' },
        { text: 'You can use the face scanner on the app to find all photos where you appear automatically.', sender: 'photographer', time: '45 minutes ago' }
    ];
    
    messagesList.innerHTML = messages.map(msg => `
        <div class="message ${msg.sender === 'user' ? 'sent' : 'received'}">
            <p>${msg.text}</p>
            <small>${msg.time}</small>
        </div>
    `).join('');
}

function sendMessage() {
    const input = document.getElementById('message-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    const messagesList = document.getElementById('messages-list');
    
    // Add user message
    messagesList.innerHTML += `
        <div class="message sent">
            <p>${message}</p>
            <small>Just now</small>
        </div>
    `;
    
    // Clear input
    input.value = '';
    
    // Scroll to bottom
    messagesList.scrollTop = messagesList.scrollHeight;
    
    // Simulate photographer reply
    setTimeout(() => {
        messagesList.innerHTML += `
            <div class="message received">
                <p>Thanks for your message! I'll get back to you shortly with more photo details.</p>
                <small>Just now</small>
            </div>
        `;
        messagesList.scrollTop = messagesList.scrollHeight;
    }, 1000);
}

function contactPhotographer() {
    showScreen('messages');
}

function notMe() {
    if (confirm('If these are not your photos, please contact the photographer for assistance. Would you like to message them now?')) {
        contactPhotographer();
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class='bx ${type === 'success' ? 'bx-check-circle' : type === 'error' ? 'bx-error-circle' : 'bx-info-circle'}'></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class='bx bx-x'></i>
        </button>
    `;
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--surface);
                border: 1px solid var(--border);
                border-left: 4px solid var(--success);
                border-radius: 12px;
                padding: 16px;
                display: flex;
                align-items: center;
                gap: 12px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                z-index: 10000;
                animation: slideInRight 0.3s ease;
                max-width: 400px;
            }
            
            .notification-error {
                border-left-color: var(--error);
            }
            
            .notification-warning {
                border-left-color: var(--warning);
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 8px;
                flex: 1;
            }
            
            .notification-content i {
                font-size: 20px;
                color: var(--success);
            }
            
            .notification-error .notification-content i {
                color: var(--error);
            }
            
            .notification-warning .notification-content i {
                color: var(--warning);
            }
            
            .notification-close {
                background: none;
                border: none;
                color: var(--text-secondary);
                cursor: pointer;
                padding: 4px;
                border-radius: 4px;
            }
            
            .notification-close:hover {
                background: var(--surface-light);
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Camera function
function openCameraScanner() {
    document.getElementById('camera-modal').classList.add('active');
    startCamera();
}

// Prevent screenshot attempts
document.addEventListener('keydown', function(e) {
    if (e.key === 'PrintScreen' || (e.ctrlKey && e.key === 'p')) {
        e.preventDefault();
        alert('Screenshots are disabled for photo protection.');
    }
});

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - initializing app');
    
    // Make sure home screen is active
    const homeScreen = document.getElementById('home-screen');
    if (homeScreen) {
        homeScreen.classList.add('active');
    }
    
    // Initialize navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        if (item.onclick && item.onclick.toString().includes('showScreen(\'home\')')) {
            item.classList.add('active');
        }
    });
    
    // Load initial data
    loadPhotos();
    loadMessages();
    
    console.log('App initialized successfully');
});

// Simple camera function for demo
function startCamera() {
    const video = document.getElementById('camera-video');
    const status = document.getElementById('camera-status');
    
    status.textContent = 'Camera starting...';
    
    // Simulate camera access
    setTimeout(() => {
        status.textContent = 'Position your face in the circle';
        document.getElementById('capture-btn').disabled = false;
        
        // Simulate face detection
        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            document.getElementById('face-match-percent').textContent = progress + '%';
            
            if (progress >= 100) {
                clearInterval(interval);
                status.textContent = 'Face detected! Ready to capture.';
            }
        }, 200);
    }, 1000);
}

function captureFace() {
    const status = document.getElementById('camera-status');
    const btn = document.getElementById('capture-btn');
    
    btn.disabled = true;
    btn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i><span>Processing...</span>';
    status.textContent = 'Processing face data...';
    
    setTimeout(() => {
        closeCamera();
        showNotification('Face captured successfully! Searching for your photos...', 'success');
        
        // Simulate finding photos
        setTimeout(() => {
            showScreen('files');
            loadPhotos();
            showNotification('Found 24 photos matching your face!', 'success');
        }, 1500);
    }, 2000);
}

function closeCamera() {
    document.getElementById('camera-modal').classList.remove('active');
    
    // Reset camera UI
    document.getElementById('face-match-percent').textContent = '0%';
    document.getElementById('camera-status').textContent = 'Position your face in the frame';
    const btn = document.getElementById('capture-btn');
    btn.disabled = true;
    btn.innerHTML = '<i class="bx bx-camera"></i><span>Capture Face</span>';
}