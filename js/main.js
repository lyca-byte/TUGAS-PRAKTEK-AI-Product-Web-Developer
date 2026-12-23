
document.addEventListener("DOMContentLoaded", () => {
    initializeNavigation();
    initializeFooter();
});


/* ========================================
   NAVIGATION
======================================== */

function initializeNavigation() {
    const navLinks = document.querySelectorAll(
        '.navbar-menu .nav-link[href^="#"]'
    );

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    if (!navLinks.length || !sections.length) {
        return;
    }

    const observerOptions = {
        root: null,
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            const activeSectionId = entry.target.id;

            navLinks.forEach((link) => {
                const isActive =
                    link.getAttribute("href") === `#${activeSectionId}`;

                link.classList.toggle("active", isActive);

                if (isActive) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        });
    }, observerOptions);

    sections.forEach((section) => {
        observer.observe(section);
    });
}


/* ========================================
   FOOTER
======================================== */

function initializeFooter() {
    const yearElement = document.getElementById("current-year");

    if (!yearElement) {
        return;
    }

    yearElement.textContent = new Date().getFullYear();
}
