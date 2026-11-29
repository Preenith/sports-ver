// Authentication functions for SportConnect

function checkAuth() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));
    
    const authButtons = document.getElementById('authButtons');
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');
    const adminLink = document.getElementById('adminLink');
    
    if (token && user) {
        if (authButtons) authButtons.classList.add('d-none');
        if (authButtons) authButtons.classList.remove('d-flex');
        if (userMenu) userMenu.classList.remove('d-none');
        if (userMenu) userMenu.classList.add('d-flex');
        if (userName) userName.textContent = user.name || 'User';
        if (adminLink && user.role === 'admin') adminLink.style.display = 'block';
    } else {
        if (authButtons) authButtons.classList.remove('d-none');
        if (authButtons) authButtons.classList.add('d-flex');
        if (userMenu) userMenu.classList.add('d-none');
        if (userMenu) userMenu.classList.remove('d-flex');
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('rememberMe');
    window.location.href = 'index.html';
}

function getToken() {
    return localStorage.getItem('token');
}

function getUser() {
    return JSON.parse(localStorage.getItem('user'));
}

function isAuthenticated() {
    return !!localStorage.getItem('token');
}

function isAdmin() {
    const user = getUser();
    return user && user.role === 'admin';
}
