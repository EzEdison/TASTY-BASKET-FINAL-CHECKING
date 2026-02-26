import { auth } from './register.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";

document.addEventListener('DOMContentLoaded', () => {
    const loginNavItem = document.getElementById('login-nav-item');
    const logoutNavItem = document.getElementById('logout-nav-item');
    const logoutLink = logoutNavItem ? logoutNavItem.querySelector('a') : null;

    // Listen for auth state changes to update UI
    onAuthStateChanged(auth, (user) => {
        if (user) {
            // User is signed in
            if (loginNavItem) loginNavItem.style.display = 'none';
            if (logoutNavItem) logoutNavItem.style.display = 'list-item';
        } else {
            // User is signed out
            if (loginNavItem) loginNavItem.style.display = 'list-item';
            if (logoutNavItem) logoutNavItem.style.display = 'none';
        }
    });

    // Add logout functionality
    if (logoutLink) {
        logoutLink.addEventListener('click', async (e) => {
            e.preventDefault();
            try {
                await signOut(auth);
                alert('You have been logged out successfully.');
                // Redirect to home page after logout. The onAuthStateChanged listener will also fire.
                window.location.href = 'index.html';
            } catch (error) {
                console.error("Logout Error:", error);
                alert('Failed to log out. Please try again.');
            }
        });
    }
});