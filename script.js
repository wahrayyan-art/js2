const SHOP_EMAIL = 'your.email@example.com'; // change this to an address an adult agrees to show

const form = document.getElementById('form');
const nameBox = document.getElementById('name');
const emailBox = document.getElementById('email');
const messageBox = document.getElementById('message');
const greetingEl = document.getElementById('greeting');
const themeToggle = document.getElementById('themeToggle');

// Time-of-day greeting for Little Bean Cafe
function setGreeting() {
    const hour = new Date().getHours();
    let message = '';

    if (hour < 12) {
        message = 'Good morning! Welcome to Little Bean Cafe.';
    } else if (hour < 17) {
        message = 'Good afternoon! Ready for a treat at Little Bean Cafe?';
    } else {
        message = 'Good evening! Cozy up with an order from Little Bean Cafe.';
    }

    if (greetingEl) {
        greetingEl.textContent = message;
    }
}

setGreeting();

// Optional Day/Night toggle button
if (themeToggle) {
    themeToggle.addEventListener('click', function () {
        document.body.classList.toggle('day-mode');
        themeToggle.textContent = document.body.classList.contains('day-mode') ? 'Night' : 'Day';
    });
}

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const nameValue = nameBox.value.trim();
    const emailValue = emailBox.value.trim();
    const orderValue = messageBox.value.trim();

    const nameOk = nameValue.length >= 2;
    const emailOk = emailValue.includes('@') && emailValue.includes('.');
    const orderOk = orderValue.length >= 10;

    nameBox.classList.toggle('is-invalid', !nameOk);
    nameBox.classList.toggle('is-valid', nameOk);

    emailBox.classList.toggle('is-invalid', !emailOk);
    emailBox.classList.toggle('is-valid', emailOk);

    messageBox.classList.toggle('is-invalid', !orderOk);
    messageBox.classList.toggle('is-valid', orderOk);

    if (!nameOk || !emailOk || !orderOk) {
        return;
    }

    const subject = encodeURIComponent(`Little Bean Cafe Order from ${nameValue}`);
    const body = encodeURIComponent(
        `Name: ${nameValue}\nEmail: ${emailValue}\n\nOrder:\n${orderValue}`
    );

    window.location.href = `mailto:${SHOP_EMAIL}?subject=${subject}&body=${body}`;
});