const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
const products = ["Sourdough Loaf", "Croissant", "Baguette"];
const buttons = document.querySelectorAll(".favorite-btn");
const favoritesList = document.getElementById("favorites-list");
buttons.forEach(function(button, index) {
  if (favorites.includes(products[index])) {
        button.textContent = "Remove from Favorites";
    }   
    button.addEventListener("click", function() {
        if (favorites.includes(products[index])) {
    favorites.splice(favorites.indexOf(products[index]), 1);
    button.textContent = "Add to Favorites";
} else {
    favorites.push(products[index]);
    button.textContent = "Remove from Favorites";
} // Add this closing brace
displayFavorites();
localStorage.setItem("favorites", JSON.stringify(favorites));
});
});

function displayFavorites() {
    if (!favoritesList) {
        return;
    }

    favoritesList.innerHTML = "";

    favorites.forEach(function(product) {
        const li = document.createElement("li");
        li.textContent = product;
        favoritesList.appendChild(li);
    });}
displayFavorites();