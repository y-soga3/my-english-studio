import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB__gjK9EzjwJy3l_8_mC1lNhCL_imu0ec",
  authDomain: "my-english-studio-ai-tutor.firebaseapp.com",
  projectId: "my-english-studio-ai-tutor",
  storageBucket: "my-english-studio-ai-tutor.firebasestorage.app",
  messagingSenderId: "775935859079",
  appId: "1:775935859079:web:23e742811b6099ce999b22",
  measurementId: "G-87XKMEPSQZ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const form = document.getElementById("auth-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("form-message");
const buttons = form.querySelectorAll("button");

const friendlyErrors = {
  "auth/wrong-password": "That password doesn’t look right. Please try again.",
  "auth/invalid-credential": "That email and password don't match. If you are new, please click 'Create account'.",
  "auth/user-not-found": "We couldn’t find an account with that email. Try creating an account.",
  "auth/email-already-in-use": "An account already uses that email. Try logging in instead.",
  "auth/weak-password": "Please choose a stronger password with at least 6 characters.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/too-many-requests": "Too many attempts. Please wait a little and try again.",
  "auth/network-request-failed": "We couldn’t connect. Check your internet connection and try again."
};

function showMessage(text) {
  message.textContent = text;
  message.hidden = false;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.hidden = true;

  const action = event.submitter?.value;
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  buttons.forEach((button) => {
    button.disabled = true;
    button.textContent = button.value === action ? "Please wait…" : button.value === "login" ? "Log in" : "Create account";
  });

  try {
    let userCredential;
    if (action === "signup") {
      userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        email: user.email,
        createdAt: serverTimestamp(),
        lastLoginAt: serverTimestamp(),
      });
    } else {
      userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        email: user.email,
        lastLoginAt: serverTimestamp(),
      }, { merge: true });
    }
    window.location.href = "index.html";
  } catch (error) {
    showMessage(friendlyErrors[error.code] || "Something went wrong. Please try again.");
  } finally {
    buttons.forEach((button) => {
      button.disabled = false;
      button.textContent = button.value === "login" ? "Log in" : "Create account";
    });
  }
});
