const form = document.getElementById("reviewForm");
const reviewsList = document.getElementById("recentReviewsList");
const reviews = [];

function showReviews() {
    reviewsList.textContent = "";

    if (reviews.length === 0) {
        reviewsList.textContent = "Todavía no hay reseñas guardadas.";
        return;
    }

    for (let i = reviews.length - 1; i >= 0; i--) {
        const card = document.createElement("article");
        card.className = "recent-review";

        const title = document.createElement("h3");
        title.textContent = reviews[i][0];

        const artist = document.createElement("p");
        artist.className = "recent-review-artist";
        artist.textContent = reviews[i][1];

        const review = document.createElement("p");
        review.className = "recent-review-text";
        review.textContent = reviews[i][2];

        card.appendChild(title);
        card.appendChild(artist);
        card.appendChild(review);
        reviewsList.appendChild(card);
    }
}

showReviews();

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const songTitle = form.elements.songTitle.value.trim();
    const artist = form.elements.artist.value.trim();
    const review = form.elements.review.value.trim();

    if (!songTitle || !artist || !review) {
        alert("Rellena todos los campos antes de enviar la reseña.");
        return;
    }

    reviews.push([songTitle, artist, review]);
    form.reset();
    showReviews();
    alert("¡Gracias! Tu reseña se ha guardado.");
});
