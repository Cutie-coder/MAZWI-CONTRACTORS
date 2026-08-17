// =========================================
// MAZWI CONTRACTORS & PROJECTS (PTY) LTD
// script.js
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const header = document.querySelector("header");
    const navLinks = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("section");
    const form = document.querySelector(".contact form");

    // ===========================
    // Sticky Header
    // ===========================

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {
            header.style.background = "#111";
            header.style.padding = "15px 8%";
            header.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";
        } else {
            header.style.background = "rgba(0,0,0,.75)";
            header.style.padding = "20px 8%";
            header.style.boxShadow = "none";
        }

    });

    // ===========================
    // Smooth Scrolling
    // ===========================

    navLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            const target = this.getAttribute("href");

            if (target.startsWith("#")) {

                e.preventDefault();

                const section = document.querySelector(target);

                if (section) {

                    section.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }

        });

    });

    // ===========================
    // Active Navigation
    // ===========================

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            if (pageYOffset >= sectionTop) {
                current = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }

        });

    });

    // ===========================
    // Counter Animation
    // ===========================

    const counters = document.querySelectorAll(".stat h2");

    let counterStarted = false;

    function animateCounters() {

        if (counterStarted) return;

        const statsSection = document.querySelector(".stats");

        const trigger = statsSection.getBoundingClientRect().top;

        if (trigger < window.innerHeight - 100) {

            counterStarted = true;

            counters.forEach(counter => {

                const number = parseInt(counter.innerText.replace(/\D/g, ""));

                let count = 0;

                const speed = Math.ceil(number / 80);

                const update = () => {

                    count += speed;

                    if (count >= number) {

                        counter.innerText = number + "+";

                    } else {

                        counter.innerText = count + "+";

                        requestAnimationFrame(update);

                    }

                };

                update();

            });

        }

    }

    window.addEventListener("scroll", animateCounters);

    animateCounters();

    // ===========================
    // Scroll Reveal Animation
    // ===========================

    const revealElements = document.querySelectorAll(
        ".feature, .service-card, .project, .reason, .testimonial, .about-content, .about-image"
    );

    revealElements.forEach(el => {

        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
        el.style.transition = "all .8s ease";

    });

    function reveal() {

        revealElements.forEach(el => {

            const top = el.getBoundingClientRect().top;

            if (top < window.innerHeight - 100) {

                el.style.opacity = "1";
                el.style.transform = "translateY(0)";

            }

        });

    }

    window.addEventListener("scroll", reveal);

    reveal();

    // ===========================
    // Contact Form Validation
    // ===========================

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = form.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                input.style.border = "2px solid red";

                valid = false;

            } else {

                input.style.border = "1px solid #ccc";

            }

        });

        if (!valid) {

            alert("Please complete all fields.");

            return;

        }

        alert("Thank you! Your message has been sent.");

        form.reset();

    });

});

// =========================================
// Back To Top Button
// =========================================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topBtn";

document.body.appendChild(topButton);

Object.assign(topButton.style, {
    position: "fixed",
    bottom: "30px",
    right: "30px",
    width: "50px",
    height: "50px",
    border: "none",
    borderRadius: "50%",
    background: "#d4a017",
    color: "#fff",
    fontSize: "22px",
    cursor: "pointer",
    display: "none",
    zIndex: "9999",
    boxShadow: "0 8px 20px rgba(0,0,0,.3)"
});

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ===========================
// Sticky Navbar
// ===========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }
});

// ===========================
// Smooth Scrolling
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        const header = document.querySelector("header");
        const headerHeight = header.offsetHeight;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.pageYOffset -
            headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });
    });
});

// ===========================
// Mobile Navigation
// ===========================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const menuIcon = document.querySelector(".menu-toggle i");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){
        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-times");
    }else{
        menuIcon.classList.remove("fa-times");
        menuIcon.classList.add("fa-bars");
    }

});

// Close menu when a link is clicked

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuIcon.classList.remove("fa-times");
        menuIcon.classList.add("fa-bars");

    });

});

// ===========================
// Contact Form Validation
// ===========================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    // Remove previous error styles
    [name, email, subject, message].forEach(field => {
        field.style.border = "1px solid #ddd";
    });

    // Name validation
    if (name.value.trim().length < 2) {
        alert("Please enter your full name.");
        name.focus();
        name.style.border = "2px solid red";
        return;
    }

    // Email validation
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {
        alert("Please enter a valid email address.");
        email.focus();
        email.style.border = "2px solid red";
        return;
    }

    // Subject validation
    if (subject.value.trim().length < 3) {
        alert("Please enter a subject.");
        subject.focus();
        subject.style.border = "2px solid red";
        return;
    }

    // Message validation
    if (message.value.trim().length < 10) {
        alert("Your message should contain at least 10 characters.");
        message.focus();
        message.style.border = "2px solid red";
        return;
    }

    alert("✅ Thank you! Your message has been submitted successfully.");

    contactForm.reset();

});

// Quote Form Validation

const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {

quoteForm.addEventListener("submit", function(e){

e.preventDefault();

const required = quoteForm.querySelectorAll("[required]");

let valid = true;

required.forEach(field=>{

if(field.value.trim()===""){

field.style.border="2px solid red";

valid=false;

}else{

field.style.border="1px solid #ddd";

}

});

if(!valid){

alert("Please complete all required fields.");

return;

}

alert("Thank you! Your quotation request has been submitted.");

quoteForm.reset();

});

}