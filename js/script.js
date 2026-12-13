const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = siteNav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    siteNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            siteNav.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
            siteNav.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            menuToggle.focus();
        }
    });
}

const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

const backToTop = document.querySelector("#backToTop");

if (backToTop) {
    const updateBackToTop = () => {
        backToTop.classList.toggle("visible", window.scrollY > 200);
    };

    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
// Reset contact form when the browser restores the page.
window.addEventListener("pageshow", (event) => {
    const navigationEntry = performance.getEntriesByType("navigation")[0];

    if (event.persisted || (navigationEntry && navigationEntry.type === "back_forward")) {
        const contactForm = document.querySelector(".contact-form");

        if (contactForm) {
            contactForm.reset();
        }
    }
});
// CYRAVOX AJAX contact form
const contactForm = document.querySelector("#contactForm");
const contactStatus = document.querySelector("#contactFormStatus");
const contactSubmitButton = document.querySelector("#contactSubmitButton");

if (contactForm && contactStatus && contactSubmitButton) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        contactStatus.textContent = "";
        contactStatus.className = "form-status";
        contactSubmitButton.disabled = true;
        contactSubmitButton.textContent = "Sending...";
        contactForm.setAttribute("aria-busy", "true");

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            let result = {};

            try {
                result = await response.json();
            } catch {
                result = {};
            }

            if (!response.ok) {
                const message = Array.isArray(result.errors)
                    ? result.errors.map((error) => error.message).join(" ")
                    : "We couldn't send your message. Please try again.";

                throw new Error(message);
            }

            contactForm.reset();
            contactStatus.textContent =
                "Thank you for contacting CYRAVOX! Your enquiry has been received. We'll be in touch soon.";
            contactStatus.classList.add("is-success");
            contactStatus.focus();
        } catch (error) {
            contactStatus.textContent =
                error.message || "Something went wrong. Please try again.";
            contactStatus.classList.add("is-error");
            contactStatus.focus();
        } finally {
            contactSubmitButton.disabled = false;
            contactSubmitButton.innerHTML =
                'Send Message <span>&#8599;</span>';
            contactForm.removeAttribute("aria-busy");
        }
    });
}