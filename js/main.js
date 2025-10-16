document.addEventListener("DOMContentLoaded", function () {
    // Menübutton für das Hamburger-Menü
    const menuButton = document.getElementById('menu-button');
    const navMenu = document.getElementById('nav-menu');
    
    if (menuButton && navMenu) {
        menuButton.addEventListener('click', function () {
            navMenu.classList.toggle('open');
        });
    }
});
