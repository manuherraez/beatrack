var reviewsList = document.getElementById("recentReviewsList");
var reviews = [];

function showReviews() {
    if (reviews.length === 0) {
        reviewsList.innerHTML = "There are no reviews yet.";
        return;
    }

    var contenidoHTML = "";

    for (var i = reviews.length - 1; i >= 0; i--) {
        contenidoHTML += '<article class="recent-review">';
        contenidoHTML += '<h3>' + reviews[i][0] + '</h3>';
        contenidoHTML += '<p class="recent-review-artist">' + reviews[i][1] + '</p>';
        contenidoHTML += '<div class="recent-review-rating">';
        contenidoHTML += '<p class="recent-review-rating-text">Rating: ' +
            reviews[i][3] + ' out of 5</p>';

        for (var j = 1; j <= 5; j++) {
            if (j <= reviews[i][3]) {
                contenidoHTML += '<img src="../media/img/estrella_on.png" alt="">';
            } else {
                contenidoHTML += '<img src="../media/img/estrella_off.png" alt="">';
            }
        }

        contenidoHTML += '</div>';
        contenidoHTML += '<p class="recent-review-text">' + reviews[i][2] + '</p>';
        contenidoHTML += '</article>';
    }

    reviewsList.innerHTML = contenidoHTML;
}

showReviews();

function getRating() {
    var rating = 0;

    for (var i = 1; i <= 5; i++) {
        var ratingInput = document.getElementById("rating" + i);
        if (ratingInput.checked) {
            rating = i;
        }
    }

    return rating;
}

function updateRatingStars() {
    var rating = getRating();

    for (var i = 1; i <= 5; i++) {
        var star = document.getElementById("star" + i);
        if (i <= rating) {
            star.setAttribute("src", "../media/img/estrella_on.png");
        } else {
            star.setAttribute("src", "../media/img/estrella_off.png");
        }
    }
}

function guardarResena() {
    var songTitleInput = document.getElementById("songTitle");
    var artistInput = document.getElementById("artist");
    var reviewInput = document.getElementById("review");

    var songTitle = songTitleInput.value;
    var artist = artistInput.value;
    var review = reviewInput.value;
    var rating = getRating();

    if (songTitle === "" || artist === "" || review === "" || rating === 0) {
        alert("Fill in all fields before submitting the review.");
        return;
    }

    reviews.push([songTitle, artist, review, rating]);

    songTitleInput.value = "";
    artistInput.value = "";
    reviewInput.value = "";

    for (var i = 1; i <= 5; i++) {
        document.getElementById("rating" + i).checked = false;
    }

    updateRatingStars();

    showReviews();
    alert("Thank you! Your review has been saved.");
}

document.getElementById("submitReview").onclick = guardarResena;

for (var i = 1; i <= 5; i++) {
    document.getElementById("rating" + i).onchange = updateRatingStars;
}