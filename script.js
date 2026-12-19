
// MENU NAVIGASI HP
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");
});

// Tutup menu setelah link diklik
document.querySelectorAll("#navMenu a").forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
    });
});

// TAHUN FOOTER
document.getElementById("year").textContent = new Date().getFullYear();
