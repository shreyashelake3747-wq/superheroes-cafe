
// Automatically display current year
document.getElementById("year").textContent =
    new Date().getFullYear();


// Mobile navigation
const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("open");

});


// Close mobile navigation after clicking a link
navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");

    });

});


// Menu filtering
const filterButtons = document.querySelectorAll(".filter-btn");

const foodCards = document.querySelectorAll(".food-card");


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all buttons
        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        // Add active class to selected button
        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        // Show matching food items
        foodCards.forEach(function (card) {

            if (
                selectedCategory === "all" ||
                card.dataset.category === selectedCategory
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});
