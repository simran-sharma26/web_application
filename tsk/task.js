// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Explore button scroll to Features section
const exploreBtn = document.getElementById("explore-btn");

exploreBtn.addEventListener("click", () => {
    document.getElementById("features").scrollIntoView({
        behavior: "smooth"
    });
});

// Smooth scroll for navbar links
const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: "smooth"
        });

        // mobile menu close after click
        navLinks.classList.remove("show");
    });
});

// Contact form validation and message
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        formMessage.textContent = "Please fill all the fields!";
        formMessage.style.color = "yellow";
        return;
    }

    formMessage.textContent = "Your message has been sent successfully!";
    formMessage.style.color = "lightgreen";

    contactForm.reset();
});