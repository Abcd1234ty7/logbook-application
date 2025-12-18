// Login functionality
document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    const errorMessage = document.getElementById('errorMessage');
    
    // Clear previous error
    errorMessage.classList.remove('show');
    errorMessage.textContent = '';
    
    // Validate inputs
    if (!username || !password || !role) {
        showError('Please fill in all fields');
        return;
    }
    
    // For demo purposes, we'll use client-side validation
    // In production, this should be handled by the backend
    const validCredentials = {
        'principal1': { password: 'password123', role: 'Principal', name: 'John Principal' },
        'admin1': { password: 'password123', role: 'Administrator', name: 'Jane Admin' },
        'ea1': { password: 'password123', role: 'EA', name: 'Bob EA' }
    };
    
    if (validCredentials[username] && 
        validCredentials[username].password === password && 
        validCredentials[username].role === role) {
        
        // Store user session
        sessionStorage.setItem('user', JSON.stringify({
            username: username,
            role: role,
            name: validCredentials[username].name
        }));
        
        // Redirect to logbook page
        window.location.href = 'logbook.html';
    } else {
        showError('Invalid username, password, or role');
    }
});

function showError(message) {
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
}

// Check if user is already logged in
window.addEventListener('DOMContentLoaded', function() {
    const user = sessionStorage.getItem('user');
    if (user) {
        window.location.href = 'logbook.html';
    }
});
