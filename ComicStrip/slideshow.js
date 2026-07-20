// JavaScript for the slideshow functionality
// Below is an array of the comic image file paths.
// If I wanted to make this section longer I could add more images.
let comicArray = [
    "./Images/img_1.png",
    "./Images/img_2.png",
    "./Images/img_3.png",
    "./Images/img_4.png",
    "./Images/img_5.png",
    "./Images/img_6.png",
];
// Keeping track of the current index or comic that is being displayed.
let currentIndex = 0;
// Update image source by returning the index of the comicArray.
function viewComic(index) {
    const imgElement = document.getElementById("comicImage");
    imgElement.src = comicArray[index];
}
// Click on the next button to get the next comic in the array.
function nextComic() {
    currentIndex = (currentIndex + 1) % comicArray.length;
    viewComic(currentIndex);
}
// Click on the previous button to get the previous comic in the array.
function prevComic() {
    currentIndex = (currentIndex - 1 + comicArray.length) % comicArray.length;
    viewComic(currentIndex);
}
// This starts the comic or slideshow at the firt image.
viewComic(currentIndex);