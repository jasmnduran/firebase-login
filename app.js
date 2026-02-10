import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
 getAuth,
 createUserWithEmailAndPassword,
 signInWithEmailAndPassword,
 signOut,
 onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
 getFirestore,
 doc,
 setDoc,
 getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyBt1ToX30JJIe4n1jMss8LVDpBaVfWtOsc",
  authDomain: "chemystery-77d3f.firebaseapp.com",
  projectId: "chemystery-77d3f",
  storageBucket: "chemystery-77d3f.firebasestorage.app",
  messagingSenderId: "499169108103",
  appId: "1:499169108103:web:4ca359096e04f46e66d822",
  measurementId: "G-X1W0MMH2Y3"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
window.registerUser = async function () {
  try {
    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    console.log("Creating auth user...");

    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;
    console.log("Auth user created:", user.uid);

    console.log("Writing to Firestore...");

    await setDoc(doc(db, "users", user.uid), {
      firstName,
      lastName,
      email,
      createdAt: new Date()
    });

    console.log("Firestore write successful");

    alert("Registration successful!");
    window.location.href = "index.html";

  } catch (error) {
    console.error("ERROR:", error);
    alert(error.message);
  }
};;window.loginUser = function () {
 const email = document.getElementById("loginEmail").value;
 const password = document.getElementById("loginPassword").value;
 signInWithEmailAndPassword(auth, email, password)
 .then(() => {
 alert("Login successful!");
 window.location.href = "dashboard.html";
 })
 .catch((error) => {
 alert(error.message);
 });
};
onAuthStateChanged(auth, async (user) => {
 if (user && document.getElementById("userInfo")) {
 const docRef = doc(db, "users", user.uid);
 const docSnap = await getDoc(docRef);
 if (docSnap.exists()) {
 const data = docSnap.data();
 document.getElementById("userInfo").innerHTML =
 `<p>Name: ${data.firstName} ${data.lastName}</p>
 <p>Email: ${data.email}</p>`;
 }
 } else if (!user && window.location.pathname.includes("dashboard.html")) {
 window.location.href = "index.html";
 }
});
window.logoutUser = function () {
 signOut(auth).then(() => {
 alert("Logged out successfully!");
 window.location.href = "index.html";
 });
};
