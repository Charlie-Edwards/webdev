const birthDate = new Date("2012-06-23T12:29:00+01:00");

function updateAge() {
    const age = (Date.now() - birthDate.getTime()) / 31557600000;

    document.getElementById("age-counter").textContent =
        `I am ${age.toFixed(15)} years old`;

    requestAnimationFrame(updateAge);
}

updateAge();

const url = window.location.hostname;
document.getElementById("url").textContent = url;

const path = window.location.pathname;
document.getElementById("path").textContent = path;