const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cards = document.querySelectorAll(".card");
const categoryButtons = document.querySelectorAll(".cat-btn");
function filterCards(searchText, category) {
    let visibleCount = 0;
    cards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchSearch = title.includes(searchText);
        const matchCategory = category === "all" || cardCategory === category;
        if (matchSearch && matchCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });
    const noResults = document.getElementById("noResults");
    if (visibleCount === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }
}
// Mouse Event (Click)
searchBtn.addEventListener("click", () => {
    const text = searchInput.value.trim().toLowerCase();
    filterCards(text, "all");
});
// Keyboard Event (Keyup)
searchInput.addEventListener("keyup", () => {
    const text = searchInput.value.trim().toLowerCase();
    filterCards(text, "all");
});
// Browser Event (Load)
window.addEventListener("load", () => {
    console.log("Page Loaded Successfully");
});
// Category Click Event
categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const category = btn.dataset.category;
        const text = searchInput.value.trim().toLowerCase();
        filterCards(text, category);
    });
});