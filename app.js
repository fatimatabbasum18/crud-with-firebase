import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyCzjUYvFxF-kWcyA-smli96VKphfXjdIYs",
  authDomain: "fir-crud-30f32.firebaseapp.com",
  projectId: "fir-crud-30f32",
  storageBucket: "fir-crud-30f32.firebasestorage.app",
  messagingSenderId: "235240333846",
  appId: "1:235240333846:web:5ff05d4183b0b5d586cb37",
  measurementId: "G-0J9PHGFVEP"
};


// Firebase initialize
const app = initializeApp(firebaseConfig);

// Firestore database
const db = getFirestore(app);


// Form
const studentForm = document.getElementById("studentForm");


// CREATE
studentForm.addEventListener("submit", async (e) => {

  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const course = document.getElementById("course").value;

  try {

    await addDoc(collection(db, "students"), {
      name: name,
      email: email,
      course: course
    });

    alert("Student Firebase mein add ho gaya! ✅");

    studentForm.reset();

  } catch (error) {

    console.error("Firebase Error:", error);

    alert("Student add nahi hua ❌");

  }

});