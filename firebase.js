import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
    
  apiKey: "AIzaSyDXtT0T3wQfnqrA2WxfTLc83O-OHGfV4nQ",
  authDomain: "whis-cellular-alchemists.firebaseapp.com",
  projectId: "whis-cellular-alchemists",
  storageBucket: "whis-cellular-alchemists.firebasestorage.app",
  messagingSenderId: "150552098716",
  appId: "1:150552098716:web:e124eb5ef380cc244b7a59"

  
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const reviewsDiv = document.getElementById("reviews");

async function loadReviews() {
  reviewsDiv.innerHTML = "";

  const snapshot = await getDocs(collection(db, "reviews"));

  snapshot.forEach((doc) => {
    const data = doc.data();

    reviewsDiv.innerHTML += `
      <div class="review">
        <h3>${data.name}</h3>
        <p>${data.review}</p>
      </div>
    `;
  });
}

document.getElementById("submit").onclick = async () => {
  const name = document.getElementById("name").value;
  const review = document.getElementById("review").value;

  if (!name || !review) {
    alert("Please fill in both fields.");
    return;
  }

  await addDoc(collection(db, "reviews"), {
    name,
    review
  });

  document.getElementById("name").value = "";
  document.getElementById("review").value = "";

  loadReviews();
};

loadReviews();