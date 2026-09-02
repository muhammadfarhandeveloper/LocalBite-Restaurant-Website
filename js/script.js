const carousel = document.querySelector(".carousel");
const cards = document.querySelectorAll(".carousel article");
const previousBtn = document.querySelector(".slider-buttons button:first-child");
const nextBtn = document.querySelector(".slider-buttons button:last-child");

const scrollAmount = 300;

//-sf Food Carousel Next button
nextBtn.addEventListener("click", () => {
    carousel.scrollBy({
        left: scrollAmount,
        behavior: "smooth"
    });
});

//-sf Food Carousel Previous button
previousBtn.addEventListener("click", () => {
    carousel.scrollBy({
        left: -scrollAmount,
        behavior: "smooth"
    });
});