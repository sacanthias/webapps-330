// I : constants and variables

// Initialize Firebase
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getDatabase, ref, set, push, onValue, increment } from  "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDNG_HPTA1nNBwMSvjxJkU3jzG7sAjhN2Y",
  authDomain: "high-scores-a66ba.firebaseapp.com",
  databaseURL: "https://high-scores-a66ba-default-rtdb.firebaseio.com",
  projectId: "high-scores-a66ba",
  storageBucket: "high-scores-a66ba.firebasestorage.app",
  messagingSenderId: "450458768292",
  appId: "1:450458768292:web:87c9392772b5d8f7e12731"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// database and reference constants
const db = getDatabase();

const parks = {
  "p79"   : "Letchworth State Park",
  "p20"   : "Hamlin Beach State Park",
  "p180"  : "Brookhaven State Park",
  "p35"   : "Allan H. Treman State Marine Park",
  "p118"  : "Stony Brook State Park",
  "p142"  : "Watkins Glen State Park",
  "p62"   : "Taughannock Falls State Park",
  "p84"   : "Selkirk Shores State Park",
  "p43"   : "Chimney Bluffs State Park",
  "p200"  : "Shirley Chisholm State Park",
  "p112"  : "Saratoga Spa State Park"
};



// II: Functions
const favoritesChanged = (snapshot) => {
    parkList.innerHTML = "";    // clears whatever is currently in parkList
    snapshot.forEach(fav => {
        const childKey = fav.key;
        const childData = fav.val();
        console.log(childKey,childData);
        parkList.innerHTML += 
            `<li>${childData.userId} - ${childData.game} - ${childData.score}</li>`;
    });
}

export const writeFavData = (parkId, decrement) => {
  
  const favsRef = ref(db, 'favorite-parks/' + parkId);
  let parkName = parks[parkId];
  // checks if the decrement checkbox is checked and acts accordingly
  if(decrement){
    set(favsRef, {
      name: parkName,
      likes: increment(-1) // "increments" by a negative number, i.e., decrements
    });

    if(favsRef.likes < 0){
      set(favsRef, {
        name: parkName,
        likes: 0
      });
    }
    console.log(`decremented ${parkId} by 1`)
  }
  else{
    set(favsRef, {
      name: parkName,
      likes: increment(1)
    });
    console.log(`incremented ${parkId} by 1`);
  }
}

const init = () => {
  console.log(app); // makes sure that firebase is loaded
  const favsRef = ref(db, 'favorite-parks/');

  const parkList = document.querySelector("#viewParks");

  onValue(favsRef, favoritesChanged);
  document.querySelector("#btn-submit").onclick = () =>{
    writeFavData(document.querySelector("#search-input").value, document.querySelector("#is-decremented").checked);
  }
}