// =================================
// STAYNEST HOTEL - JAVASCRIPT
// =================================


// 1. MOBILE MENU FUNCTIONALITY

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

    });

}


// 2. CLOSE MENU AFTER CLICKING LINKS

const navigationLinks = document.querySelectorAll(".navbar nav a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navLinks) {
            navLinks.classList.remove("active");
        }

    });

});


// 3. AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 4. CONSOLE MESSAGE

console.log("Welcome to StayNest Hotel Website!");
console.log("Website JavaScript loaded successfully.");