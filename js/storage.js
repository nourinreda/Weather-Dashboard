const favStar = document.getElementById("favStar");


let currentCity = "";

function setCurrentCity(name){
    currentCity = name;
    updateStarState();
}


favStar.addEventListener("click", () => {

    if(!currentCity) return;

    let favs = JSON.parse(localStorage.getItem("favs")) || [];

    if(favs.includes(currentCity)){
        // remove
        favs = favs.filter(c => c !== currentCity);
    } else {
        // add
        favs.push(currentCity);
    }

    localStorage.setItem("favs", JSON.stringify(favs));
    updateStarState();
    refreshFavSection();

});


function updateStarState(){

    let favs = JSON.parse(localStorage.getItem("favs")) || [];

    if(favs.includes(currentCity)){
        favStar.classList.remove("fa-regular");
        favStar.classList.add("fa-solid");
        favStar.style.color = "rgba(255,212,59,1)";
    }
    else{
        favStar.classList.remove("fa-solid");
        favStar.classList.add("fa-regular");
        favStar.style.color = "";
    }
}


function refreshFavSection(){
    favCities.innerHTML = "";
    GetFavCities();
}