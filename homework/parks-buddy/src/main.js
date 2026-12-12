import * as map from "./map.js";
import * as ajax from "./ajax.js";
import * as storage from './storage.js';
import { writeFavData } from "./park-viewer.js";

// I. Variables & constants
// NB - it's easy to get [longitude,latitude] coordinates with this tool: http://geojson.io/
const lnglatNYS = [-75.71615970715911, 43.025810763917775];
const lnglatUSA = [-98.5696, 39.8282];


let geojson;
let favoriteIds;
let currentParkId;

let favoriteBtn;
let removeBtn;

// helper functions
const getFeatureById = (ID) =>{
	if(geojson){
		return geojson.features.find(({ id }) => id == ID)
	}
	else{
		console.log("GeoJSON is null!")
	}
}

const createFavoriteElement = (id) =>{
	const feature = getFeatureById(id);
	const a = document.createElement("a");
	a.className = "panel-block";
	a.id = feature.id;
	a.onclick = () =>{
		showFeatureDetails(a.id);
		map.setZoomLevel(8);
		map.flyTo(feature.geometry.coordinates);
	};

	a.innerHTML = `
		<span class="panel-icon">
			<i class="fas fa-map-pin"></i>
		</span>
		${feature.properties.title}
	`;

	return a;
}

// checks if the current id is favorited
const isFavorited = (id) => {
	if(favoriteIds.length > 0){
		return favoriteIds.includes(id);
	}
	return false;
}

// II. Functions
const setupUI = () => {
	// NYS Zoom 5.2
	document.querySelector("#btn1").onclick = () =>{
		map.setZoomLevel(5.2);
		map.setPitchAndBearing(0,0);
		map.flyTo(lnglatNYS);
	}

	// NYS isometric view
	document.querySelector("#btn2").onclick = () =>{
		map.setZoomLevel(5.5);
		map.setPitchAndBearing(45,0);
		map.flyTo(lnglatNYS);
	}

	// World zoom 0
	document.querySelector("#btn3").onclick = () =>{
		map.setZoomLevel(3);
		map.setPitchAndBearing(0,0);
		map.flyTo(lnglatUSA);
	}

	// favorite button
	favoriteBtn = document.querySelector("#btn-favorite");
	document.querySelector("#btn-favorite").onclick = (e) =>{
		if(!favoriteIds.includes(currentParkId)){
			favoriteIds.push(currentParkId);
			console.log("favorites: " + favoriteIds);
			storage.write("favorites", favoriteIds);
			writeFavData(currentParkId, false);
		};

		removeBtn.disabled = e.target.disabled;
		e.target.disabled = !e.target.disabled;

		refreshFavorites();
	}
	favoriteBtn.style.display = "none";
	favoriteBtn.disabled = false;

	// unfavorite button
	removeBtn = document.querySelector("#btn-remove");
	document.querySelector("#btn-remove").onclick = (e) =>{
		if(favoriteIds.includes(currentParkId)){
			favoriteIds.pop(currentParkId);
			console.log(`removed ${currentParkId} from favorites. current favorites: ${favoriteIds}`);
			storage.write("favorites", favoriteIds);
			writeFavData(currentParkId, true);
		}

		favoriteBtn.disabled = e.target.disabled;
		e.target.disabled = !e.target.disabled;

		refreshFavorites();
	}
	removeBtn.style.display = "none";
	removeBtn.disabled = true;

	//refreshFavorites();
	loadFavorites();
}

// shows the details of a pin when the user clicks on it in the map
// or in favorites
const showFeatureDetails = (id) => {
	console.log(`showFeatureDetails - id=${id}`);
	currentParkId = id;

	const feature = getFeatureById(id);

	// assigning details to html elements
	// title
	document.querySelector("#details-1").innerHTML = `Info for ${feature.properties.title}`;

	// quick info left box
	document.querySelector("#details-2").innerHTML = `
		<ul>
			<li><b>Address:</b> ${feature.properties.address}</li>
			<li><b>Phone:</b> <a href="tel:${feature.properties.phone}">${feature.properties.phone}</a></li>
			<li><b>Website:</b> <a href="${feature.properties.url}">${feature.properties.url}</a></li>
		</ul>
	`;

	favoriteBtn.style.display = "inline-block";
	removeBtn.style.display = "inline-block";

	if(isFavorited(id)){
		favoriteBtn.disabled = true;
		removeBtn.disabled = false;
	}
	else{
		favoriteBtn.disabled = false;
		removeBtn.disabled = true;
	}


	// extended info right box
	document.querySelector("#details-3").innerHTML = `${feature.properties.description}`;
};

// loads favorites from local storage 
const loadFavorites = () =>{
	if(Array.isArray(storage.read("favorites"))){
		favoriteIds = storage.read("favorites");
		refreshFavorites();
	}
	else{
		favoriteIds = [];
		storage.write("favorites", favoriteIds);
	}
}

const refreshFavorites = () =>{
	const favoritesContainer = document.querySelector("#favorites-list");
	favoritesContainer.innerHTML = "";

	for (const id of favoriteIds){
		favoritesContainer.appendChild(createFavoriteElement(id))
	}
}

const init = () => {
	map.initMap(lnglatNYS);
	ajax.downloadFile("data/parks.geojson", (str) =>{
		geojson = JSON.parse(str);
		console.log(geojson);
		map.addMarkerstoMap(geojson, showFeatureDetails);
		setupUI();
	})
};

init();