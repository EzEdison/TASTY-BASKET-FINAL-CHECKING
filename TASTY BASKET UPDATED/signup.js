import { app, auth } from './register.js';
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const signupForm = document.getElementById('signupForm');
const errorMessage = document.getElementById('errorMessage');

// Initialize Firestore
const db = getFirestore(app);

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Reset error message
    errorMessage.style.display = 'none';
    errorMessage.innerText = '';

    // Basic validation
    if (password !== confirmPassword) {
        errorMessage.innerText = "Passwords do not match.";
        errorMessage.style.display = 'block';
        return;
    }

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Assign role based on email
        const userRole = email.toLowerCase() === 'admin@gmail.com' ? 'admin' : 'customer';

        // Create a document for the new user in Firestore
        await setDoc(doc(db, "users", user.uid), {
            email: user.email,
            createdAt: new Date(),
            role: userRole
        });

        // Signup successful
        alert(`Account created successfully for ${user.email}! You can now log in.`);
        window.location.href = 'login.html'; // Redirect to login page
    } catch (error) {
        console.error("Signup Error:", error);
        let friendlyMessage = "An error occurred during sign-up. Please try again.";
        if (error.code === 'auth/email-already-in-use') {
            friendlyMessage = "This email address is already in use.";
        } else if (error.code === 'auth/weak-password') {
            friendlyMessage = "Password is too weak. It must be at least 6 characters long.";
        }
        errorMessage.innerText = friendlyMessage;
        errorMessage.style.display = 'block';
    }
});