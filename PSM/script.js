
/* =========================================
   PSM TECH - COMPLETE WEBSITE JAVASCRIPT
   Version 1.0
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-links");
    const navLinks = document.querySelectorAll(".nav-links a");

    function closeMenu() {
        if (!menuToggle || !navMenu) return;

        menuToggle.classList.remove("active");
        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");

        document.body.classList.remove("menu-open");
    }

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navMenu.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            document.body.classList.toggle("menu-open", isOpen);
        });

        navLinks.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    }


    /* =====================================
       2. ACTIVE NAVIGATION
    ===================================== */

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    navLinks.forEach(link => {

        const linkPage = new URL(
            link.href,
            window.location.href
        ).pathname.split("/").pop();

        if (linkPage === currentPage) {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        }
    });


    /* =====================================
       3. SCROLL REVEAL ANIMATIONS
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".service-card, " +
        ".feature-card, " +
        ".portfolio-card, " +
        ".about-content, " +
        ".about-image, " +
        ".contact-info, " +
        ".contact-form-wrapper, " +
        ".section-heading"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }
                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal");

            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    /* =====================================
       4. CONTACT FORM SERVICE SELECTION
    ===================================== */

    const serviceSelect = document.querySelector("#service");

    if (serviceSelect) {

        const urlParams = new URLSearchParams(
            window.location.search
        );

        const requestedService = urlParams.get("service");

        if (requestedService) {

            const options = Array.from(serviceSelect.options);

            const matchingOption = options.find(option => {

                return option.value.toLowerCase() ===
                    requestedService.toLowerCase();

            });

            if (matchingOption) {
                serviceSelect.value = matchingOption.value;
            }
        }
    }


    /* =====================================
       5. CONTACT FORM VALIDATION
    ===================================== */

    const contactForm = document.querySelector("#contact-form");
    const formStatus = document.querySelector("#form-status");

    if (contactForm) {

        contactForm.addEventListener("submit", async event => {

            event.preventDefault();

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                return;
            }

            const submitButton = contactForm.querySelector(
                'button[type="submit"]'
            );

            const originalText = submitButton
                ? submitButton.textContent
                : "";

            const formData = new FormData(contactForm);

            const enquiry = Object.fromEntries(
                formData.entries()
            );

            if (formStatus) {
                formStatus.textContent = "";
            }

            /*
               BACKEND CONNECTION

               Replace the URL below with your actual
               form backend endpoint when configured.

               Until then, this code validates the form
               but does not send or store enquiries.
            */

            const FORM_ENDPOINT = "";

            if (!FORM_ENDPOINT) {

                if (formStatus) {
                    formStatus.textContent =
                        "Your form is ready, but online submissions " +
                        "are not configured yet. Please contact us " +
                        "through our official email.";
                }

                console.log("PSM Tech enquiry preview:", enquiry);

                return;
            }

            try {

                if (submitButton) {
                    submitButton.disabled = true;
                    submitButton.textContent = "Sending...";
                }

                const response = await fetch(FORM_ENDPOINT, {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },

                    body: JSON.stringify(enquiry)

                });

                if (!response.ok) {
                    throw new Error("Unable to submit enquiry.");
                }

                if (formStatus) {
                    formStatus.textContent =
                        "Thank you! Your enquiry has been submitted successfully.";
                }

                contactForm.reset();

            } catch (error) {

                console.error("Form submission error:", error);

                if (formStatus) {
                    formStatus.textContent =
                        "Something went wrong. Please try again later.";
                }

            } finally {

                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = originalText;
                }

            }

        });
    }


    /* =====================================
       6. CURRENT YEAR AUTOMATICALLY
    ===================================== */

    const yearElements = document.querySelectorAll(
        "[data-current-year]"
    );

    yearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });


    /* =====================================
       7. SMOOTH INTERNAL NAVIGATION
    ===================================== */

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    internalLinks.forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                history.replaceState(null, "", targetId);
            }
        });
    });


    /* =====================================
       8. FOOTER YEAR FALLBACK
    ===================================== */

    console.log(
        "%cPSM TECH",
        "color:#168BFF;font-size:24px;font-weight:bold;"
    );

    console.log(
        "Innovate. Develop. Transform."
    );

});