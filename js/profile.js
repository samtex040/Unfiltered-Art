document.addEventListener("DOMContentLoaded", function () {
    // Menü-Button für Hamburger-Menü
    const menuButton = document.getElementById('menu-button');
    const navMenu = document.getElementById('nav-menu');
    if (menuButton && navMenu) {
        menuButton.addEventListener('click', function () {
            navMenu.classList.toggle('open');
        });
    }

    // Akkordeon für Steckbrief
    document.querySelectorAll('.accordion-btn').forEach(function (button) {
        button.addEventListener('click', function () {
            const content = this.nextElementSibling;
            content.style.display = content.style.display === 'block' ? 'none' : 'block';
        });
    });

    // Kontaktformular mit Bestätigungsbox
    const form = document.querySelector(".contact form");
    if (form) {
        const messageBox = document.createElement("div");
        messageBox.classList.add("message-box");
        form.parentNode.insertBefore(messageBox, form.nextSibling);

        form.addEventListener("submit", function (event) {
            event.preventDefault(); // Verhindert das Neuladen der Seite

            const formData = new FormData(form);

            fetch("kontakt.php", {
                method: "POST",
                body: formData
            })
            .then(response => response.text())
            .then(data => {
                messageBox.textContent = "Nachricht erfolgreich gesendet!";
                messageBox.classList.add("success");
                messageBox.style.display = "block";
                form.reset();
            })
            .catch(error => {
                messageBox.textContent = "Fehler beim Senden der Nachricht!";
                messageBox.classList.add("error");
                messageBox.style.display = "block";
            });

            setTimeout(() => {
                messageBox.style.display = "none";
                messageBox.classList.remove("success", "error");
            }, 5000); // Nachricht nach 5 Sekunden ausblenden
        });
    }
});
