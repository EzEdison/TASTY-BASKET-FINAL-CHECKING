// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-analytics.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDjV4QKnBCsE7ttkhdU30zdr1yJ0srBO5Y",
    authDomain: "cake-shop-5fe36.firebaseapp.com",
    projectId: "cake-shop-5fe36",
    storageBucket: "cake-shop-5fe36.firebasestorage.app",
    messagingSenderId: "295880646825",
    appId: "1:295880646825:web:6c7bea1a093903452bc9b8",
    measurementId: "G-69683XB86R"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const auth = getAuth(app);

  export { app, auth, analytics };