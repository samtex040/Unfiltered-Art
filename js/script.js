// Burger-Menü toggle
document.getElementById('menu-button').addEventListener('click', function () {
    var navMenu = document.getElementById('nav-menu');
    if (navMenu.style.display === 'block') {
        navMenu.style.display = 'none';
    } else {
        navMenu.style.display = 'block';
    }
});

// Kontaktformular-Übermittlung
document.getElementById('contact-form').addEventListener('submit', function (event) {
    event.preventDefault();

    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var message = document.getElementById('message').value;

    var responseMessage = document.getElementById('response-message');

    if (name && email && message) {
        responseMessage.textContent = 'Vielen Dank für deine Nachricht! Wir werden uns bald bei dir melden.';
        responseMessage.style.color = 'green';
        document.getElementById('contact-form').reset();
    } else {
        responseMessage.textContent = 'Bitte fülle alle Felder aus.';
        responseMessage.style.color = 'red';
    }
});
