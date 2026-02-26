import { app, auth } from './register.js';
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";


const loginForm = document.getElementById('loginForm');
const errorMessage = document.getElementById('errorMessage');

const db = getFirestore(app);

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Reset error message
    errorMessage.style.display = 'none';
    errorMessage.innerText = '';

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Reference to the user's document in Firestore
        const userDocRef = doc(db, "users", user.uid);

        // Update last login timestamp
        await setDoc(userDocRef, { lastLogin: new Date() }, { merge: true });

        // Check user role for redirection
        const userDoc = await getDoc(userDocRef);

        // Login successful
        alert(`Welcome back, ${user.email}!`);

        if (userDoc.exists() && userDoc.data().role === 'admin') {
            sessionStorage.setItem('isAdmin', 'true'); // Set session for admin page access
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'index.html';
        }
    } catch (error) {
        console.error("Login Error:", error);
        errorMessage.innerText = "Invalid email or password. Please try again.";
        errorMessage.style.display = 'block';
    }
});