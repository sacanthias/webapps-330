const apiPath = "https://api.tenrai.org/v1";

const searchClicked = (term) =>{
    // goes through the widgets to create a valid url to search by
    console.log("search button was clicked!");
    // hiding everything
    let home = document.querySelectorAll("div.load-home");
    for(let c of home){
        c.style.display = "none";
    }
    document.querySelector("#resultText").innerHTML = "";
    
    // setting up the api link
    let searchURL = apiPath;

    // assigning
    let limit = document.querySelector("#limit").value;
    let sfw = document.querySelector("#media-sfw").checked;
    let anime = document.querySelector("#media-anime").checked;
    let manga = document.querySelector("#media-manga").checked;

    if(sfw){
        if(anime){
            searchURL += "/anime";
            searchURL += "?q=" + term;
            
            // automatically orders by score/user rating
            searchURL += "&anime_search_query_orderby=score"
        }
        else if(manga){
            searchURL += "/manga";
            searchURL += "?q=" + term;
            searchURL += "&manga_search_query_orderby=score";
            // automatically orders by score/user rating
        }
        else{
            document.querySelector("#resultText").innerHTML = "Please select a medium to sort by!";
            return;
        }
        searchURL += "&sfw";
    }
    else{
        if(anime){
            searchURL += "/anime";
            searchURL += "?q=" + term;
            
            // automatically orders by score/user rating
            searchURL += "&anime_search_query_orderby=score"
        }
        else if(manga){
            searchURL += "/manga";
            searchURL += "?q=" + term;
            // automatically orders by score/user rating
            searchURL += "&manga_search_query_orderby=score";
        }
        else{
            document.querySelector("#resultText").innerHTML = "Please select a medium to sort by!";
            return;
        }
    }

    // adding limit to url
    searchURL += "&limit=" + limit;
    
    console.log(searchURL);
    getData(searchURL, "#search-grid", "results");
    document.querySelector("#result-title").innerHTML = "Results for '" + term + "'";
}

const populate = () =>{
    // seasonal anime
    let seasonalURL = apiPath + "/seasons/now?limit=7";
    getData(seasonalURL, "#seasonal", "aniseason");

    // top manga
    let topMangaURL = apiPath + "/top/manga?limit=7";
    getData(topMangaURL, "#top-manga", "mantop")

    // top anime
    let topAnimeURL = apiPath + "/top/anime?limit=7";
    getData(topAnimeURL, "#top-anime", "anitop");
}

// displays the data
const dataDisplay = (callResult, containerID, classN) =>{
    if(callResult){
        let bigString = "";

        for(let result of callResult){
            console.log(result.toString());
            let image = result.images.jpg.image_url;
            if(!image) image = "images/no-image-found.png";

            let line = `<div class='${classN} card'><div class="card-image"><img src='${image}' /></div>`;
            line += `<div class="card-content"><a target ='_blank' href='${result.url}'>${result.title}</a>
                <p>Rating: ${result.score}<p></div>
                </div>`;

            bigString += line;
        }

        document.querySelector(containerID).innerHTML = bigString;
    }
    else{
        console.log("callResult was undefined");
        return;
    }
}

// xml request code stuff
const getData = (url, containerID, classN) =>{
    // 1 - create a new XHR object
    let xhr = new XMLHttpRequest();

    xhr.onload = (e) =>{
        console.log("data has loaded")
        console.log(e.target.responseText);

        if(!e.target.responseText){
            console.log("response text was undefined");
            return Promise.reject(new Error("rejected!"));;
        }

        let obj = JSON.parse(e.target.responseText);

        if(!obj.data || obj.data.length == 0){
            //document.querySelector("#status").innerHTML = "<b>No results found for '" + displayTerm + "'</b>";
            console.log("no results found.");
            return; //bail out
        }

        let result = obj.data;
        console.log("call result:" + result);
        
        dataDisplay(result, containerID, classN);
    }

    // 4 - open connection & send request
    xhr.open("GET", url, true);
    //console.log("request opened");
    xhr.send();
}

export {populate, searchClicked}