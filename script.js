// Bakery item data stored in an object
const bakeryItems = {
    Cupcake: "🧁 Great choice! Our cupcakes are baked fresh every day and are a customer favorite.",
    Croissant: "🥐 Excellent pick! Our buttery croissants are one of our most popular pastries.",
    Cookie: "🍪 Yum! Fresh-baked cookies are perfect with a cup of coffee or milk.",
    Muffin: "🫐 Nice choice! Our blueberry muffins are baked fresh every morning.",
    Cake: "🎂 Great selection! Our cakes are perfect for birthdays, celebrations, or a sweet treat.",
    "Signature Loaf": "🍞 Fantastic choice! Our Signature Loaf is made with locally sourced ingredients and baked fresh daily."
};

// Favorite Treat Selector
function selectTreat(treat) {

    document.getElementById("favoriteResult").textContent =
        bakeryItems[treat];

    localStorage.setItem("favoriteTreat", treat);
}

// Load saved treat
function loadFavoriteTreat() {

    const savedTreat =
        localStorage.getItem("favoriteTreat");

    if (savedTreat && bakeryItems[savedTreat]) {
        document.getElementById("favoriteResult").textContent =
            bakeryItems[savedTreat];
    }
}

// Run as soon as page loads
document.addEventListener("DOMContentLoaded", loadFavoriteTreat);