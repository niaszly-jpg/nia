
/* DATE AND TIME */

function updateDateTime() {
    const now = new Date();

    const dateOptions = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    const dateElement = document.getElementById("date");
    const clockElement = document.getElementById("clock");

    if (dateElement) {
        dateElement.textContent =
            now.toLocaleDateString("en-MY", dateOptions);
    }

    if (clockElement) {
        clockElement.textContent =
            now.toLocaleTimeString("en-MY");
    }
}

updateDateTime();
setInterval(updateDateTime, 1000);


/* GALLERY PHOTO VIEWER */

let viewerPhotos = [];
let currentViewerPhoto = 0;
let currentZoom = 1;

function getViewerPhotos() {
    viewerPhotos = Array.from(
        document.querySelectorAll(
            '.gallery-page img[onclick="openPhoto(this)"]'
        )
    );
}

function openPhoto(photo) {
    getViewerPhotos();

    currentViewerPhoto = viewerPhotos.indexOf(photo);

    if (currentViewerPhoto === -1) return;

    currentZoom = 1;
    displayViewerPhoto();

    document.getElementById("photo-viewer").classList.add("active");
    document.body.style.overflow = "hidden";
}

function displayViewerPhoto() {
    const viewerImage = document.getElementById("viewer-image");

    viewerImage.src = viewerPhotos[currentViewerPhoto].src;
    viewerImage.style.transform = "scale(" + currentZoom + ")";
}

function moveViewerPhoto(direction) {
    if (viewerPhotos.length === 0) return;

    currentViewerPhoto =
        (currentViewerPhoto + direction + viewerPhotos.length)
        % viewerPhotos.length;

    currentZoom = 1;
    displayViewerPhoto();
}

function zoomPhoto(amount) {
    currentZoom = Math.max(
        0.5,
        Math.min(3, currentZoom + amount)
    );

    displayViewerPhoto();
}

function resetZoom() {
    currentZoom = 1;
    displayViewerPhoto();
}

function closePhoto() {
    document.getElementById("photo-viewer").classList.remove("active");
    document.body.style.overflow = "";
}

function closePhotoOutside(event) {
    if (event.target.id === "photo-viewer") {
        closePhoto();
    }
}
