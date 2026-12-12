// I : constants and variables

// Initialize Firebase
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getDatabase, ref, set, get, update, onValue } from  "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";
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


let parkList;
let favsRef;

// II: Functions
const populateSelect = () =>{
  const selector = document.querySelector("#park-selector");

  let bigString = "";

  for(let park in parks){
    let option = `<option class="dropdown-item" value="${park}">${parks[park]}</option>`

    bigString += option;
  }

  selector.innerHTML = bigString;
}

const favoritesChanged = (snapshot) => {
    parkList.innerHTML = "";    // clears whatever is currently in parkList
    snapshot.forEach(fav => {
        const childKey = fav.key;
        const childData = fav.val();
        console.log(childKey,childData);
        parkList.innerHTML += 
            `<div class="card">
              <div class="card-header">
                <span class="card-header-icon"><i class="fas fa-tree"></i></span>
                <h2 class="card-header-title">${childData.name}</h2>
              <div>
              <div class="card-content">
                <p>Likes: ${childData.likes}</p>
              </div>
            </div>`;
    });
}

export const writeFavData = (parkId, decrement) => {
  const favsRef = ref(db, 'favorite-parks/' + parkId);
  let name = parks[parkId];

  // checks if the decrement checkbox is checked and acts accordingly
  get(favsRef).then(snapshot => {
    let favorite;
    if (snapshot.exists()) {
      // if it's already in "favorites/" - update the number of likes
      favorite = snapshot.val();
      console.log("found - current values=",favorite);
      let likes;

      // checks if decrementing likes
      if(decrement){
        likes = favorite.likes - 1;
        if(likes < 0) likes = 0;
      }
      else{
        likes = favorite.likes + 1;
      }

      const newData = {
        name,
        likes
      };

      const updates = {};
      updates['favorite-parks/' + parkId] = newData;
      update(ref(db), updates);
    } 
    else {
      // if it does not exist, add to "mostFavorited/"
      console.log(`No favorite of key='${name}' found`);
      console.log("favorite=",favorite);
      set(favsRef, {
        name,
        likes: 1
      });
    }
  }).catch((error) => {
    console.error(error);
  });
}

export const viewerInit = () => {
  console.log(app); // makes sure that firebase is loaded
  favsRef = ref(db, 'favorite-parks/');

  parkList = document.querySelector("#view-parks");

  // populate select doesnt seem to work when app is being used from index.html,
  // unsure as to why since index.html doesnt reference this script
  // except for the writeFavData() function. never had this problem before
  // 
  populateSelect();

  onValue(favsRef, favoritesChanged);
  document.querySelector("#btn-submit").onclick = () =>{
    writeFavData(document.querySelector("#park-selector").value, document.querySelector("#is-decremented").checked);
  }
}

// i had issues where the above init function would load whilst on the index page
// this below checks if this pathname is equal to the park-viewer page
if(window.location.pathname == "/belgrave-n-hw4/favorite-parks-viewer.html") viewerInit();