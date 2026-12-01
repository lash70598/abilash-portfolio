
/* =========================================
   KASTURI ABHILASH - PORTFOLIO JAVASCRIPT
========================================= */

// Mobile navigation
const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");

if (menuBtn && navbar) {
    menuBtn.addEventListener("click", () => {
        navbar.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
}

// Close mobile menu after clicking a navigation link
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        if (navbar) {
            navbar.classList.remove("active");
        }

        if (menuBtn) {
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });
});

// Automatically update footer year
const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// Highlight active navigation link while scrolling
const sections = document.querySelectorAll("section[id]");

if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute("id");

                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${currentId}`
                    );
                });
            }
        });
    }, {
        threshold: 0.25,
        rootMargin: "-80px 0px -35% 0px"
    });

    sections.forEach(section => observer.observe(section));
}

// Check profile image
const profileImage = document.querySelector(".profile-pic");

if (profileImage) {
    profileImage.addEventListener("error", () => {
        console.warn(
            "Profile image not found. Check that profile.jpg is uploaded to the repository."
        );
    });
}

// Reveal sections when they enter the screen
const revealElements = document.querySelectorAll(
    ".education-card, .skill-card, .interest-card, .project-card"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
}
