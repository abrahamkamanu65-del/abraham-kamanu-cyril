// ABRAHAM CYRIL PORTFOLIO

// Smooth page navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function(event) {

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});


// Welcome message
const helloButton = document.getElementById("hello");

const message = document.getElementById("message");

if (helloButton && message) {

    helloButton.addEventListener("click", function() {

        message.textContent =
            "Welcome! Thank you for visiting ABRAHAM CYRIL's official website.";

    });

}

// Scroll to Top Button

const topButton = document.createElement("button");

topButton.textContent = "↑";

topButton.id = "scrollTop";

document.body.appendChild(topButton);

topButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});
// Hide Website Preloader

window.addEventListener("load", function() {

    const preloader = document.getElementById("preloader");

    if (preloader) {
        setTimeout(function() {
            preloader.style.opacity = "0";
            preloader.style.visibility = "hidden";
        }, 800);
    }

});