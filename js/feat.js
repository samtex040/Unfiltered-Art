document.addEventListener("DOMContentLoaded", () => {
    console.log("Script geladen!");

    // Hamburger-Menü
    const menuButton = document.getElementById('menu-button');
    const navMenu = document.getElementById('nav-menu');
    if (menuButton && navMenu) {
        menuButton.addEventListener('click', () => {
            console.log("Hamburger-Menü geklickt");
            navMenu.classList.toggle('open');
        });
    } else {
        console.error("Fehler: menu-button oder nav-menu nicht gefunden!");
    }

    // Smooth Scrolling & Link-Aktivierung
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            console.log(`Ziel ID: ${targetId}`);
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                history.pushState(null, null, targetId);
                document.querySelectorAll('a').forEach(link => link.classList.remove('active'));
                this.classList.add('active');
            } else {
                console.error(`Fehler: Ziel ${targetId} nicht gefunden!`);
            }
        });
    });

    // Karten-Drehung
    function toggleDetails(element) {
        element.classList.toggle('open');
    }
    window.toggleDetails = toggleDetails; // global verfügbar machen
});