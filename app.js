// Firebase variables
let auth, db;

// Initialize Firebase
(async () => {
  try {
    const firebaseApp = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js");
    const firebaseAuth = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js");
    const firebaseFirestore = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");

    const { initializeApp } = firebaseApp;
    const { 
      getAuth, 
      createUserWithEmailAndPassword, 
      signInWithEmailAndPassword, 
      signOut, 
      onAuthStateChanged 
    } = firebaseAuth;

    const { getFirestore, doc, setDoc, getDoc } = firebaseFirestore;

    const firebaseConfig = {
  apiKey: "AIzaSyBZyFlFmYmPM3gcaHaVvs7lNZ3U3ibFs3Q",
  authDomain: "halal-keeps.firebaseapp.com",
  projectId: "halal-keeps",
  storageBucket: "halal-keeps.firebasestorage.app",
  messagingSenderId: "360718549489",
  appId: "1:360718549489:web:583aa9bd5d211d394a8450"
};
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);

    console.log("Firebase initialized successfully");

    // =========================
    // REGISTER
    // =========================
    const registerBtn = document.getElementById("registerBtn");

    if (registerBtn) {
      registerBtn.addEventListener("click", async () => {
        try {
          const firstName = document.getElementById("firstName").value.trim();
          const lastName = document.getElementById("lastName").value.trim();
          const email = document.getElementById("email").value.trim();
          const password = document.getElementById("password").value.trim();

          if (!firstName || !lastName || !email || !password) {
            alert("Please fill in all fields.");
            return;
          }

          const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
          );

          const user = userCredential.user;

          await setDoc(doc(db, "users", user.uid), {
            firstName,
            lastName,
            email,
            createdAt: new Date()
          });

          alert("Registration successful!");
          window.location.href = "index.html";

        } catch (error) {
          console.error("Registration error:", error);
          alert(error.message);
        }
      });
    }

    // =========================
    // LOGIN
    // =========================
    const loginBtn = document.getElementById("loginBtn");

    if (loginBtn) {
      loginBtn.addEventListener("click", async () => {
        try {
          const email = document.getElementById("loginEmail").value.trim();
          const password = document.getElementById("loginPassword").value.trim();

          await signInWithEmailAndPassword(auth, email, password);

          alert("Login successful!");
          window.location.href = "dashboard.html";

        } catch (error) {
          alert(error.message);
        }
      });
    }

    // =========================
    // AUTH STATE CHECK
    // =========================
    onAuthStateChanged(auth, async (user) => {
      const userInfoDiv = document.getElementById("userInfo");

      if (user && userInfoDiv) {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          userInfoDiv.innerHTML = `
            <p>Name: ${data.firstName} ${data.lastName}</p>
            <p>Email: ${data.email}</p>
          `;
        }
      }

      if (!user && window.location.pathname.includes("dashboard.html")) {
        window.location.href = "index.html";
      }
    });

    // =========================
    // LOGOUT
    // =========================
    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
      logoutBtn.addEventListener("click", async () => {
        await signOut(auth);
        alert("Logged out successfully!");
        window.location.href = "index.html";
      });
    }

  } catch (error) {
    console.error("Firebase initialization failed:", error);
  }
})();