document.addEventListener("DOMContentLoaded", () => {
    const initialLang = getInitialLanguage();
    applyTranslations(initialLang);
    setActiveLangButton(initialLang);

    const langButtons = document.querySelectorAll("[data-lang-switch]");
    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const lang = btn.getAttribute("data-lang-switch");
            updateLang(lang);
            setActiveLangButton(lang);
        });
    });

    setupSectionObserver();
    setupMobileMenu();
});

document.addEventListener("DOMContentLoaded", () => {
    const initialLang = getInitialLanguage();
    applyTranslations(initialLang);
    setActiveLangButton(initialLang);

    const langButtons = document.querySelectorAll("[data-lang-switch]");
    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const lang = btn.getAttribute("data-lang-switch");
            updateLang(lang);
            setActiveLangButton(lang);
        });
    });

    setupNavClickActiveState();
    setupSectionObserver();
    setupMobileMenu();
});

function setupNavClickActiveState() {
    const navLinks = document.querySelectorAll(".header-nav .nav-item");
    if (!navLinks.length) return;

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.forEach((l) => l.classList.remove("nav-item-active"));
            link.classList.add("nav-item-active");
        });
    });
}

function setActiveLangButton(lang) {
    const buttons = document.querySelectorAll("[data-lang-switch]");
    buttons.forEach((btn) => {
        const btnLang = btn.getAttribute("data-lang-switch");
        if (btnLang === lang) {
            btn.classList.add("lang-dot-active");
        } else {
            btn.classList.remove("lang-dot-active");
        }
    });
}

function setupMobileMenu() {
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".header-nav");
    if (!menuToggle || !nav) return;

    menuToggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("is-open");
        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.toggle("ri-menu-line", !isOpen);
            icon.classList.toggle("ri-close-line", isOpen);
        }
    });

    const navLinks = nav.querySelectorAll(".nav-item");
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("is-open");
            const icon = menuToggle.querySelector("i");
            if (icon) {
                icon.classList.add("ri-menu-line");
                icon.classList.remove("ri-close-line");
            }
        });
    });
}

function setupSectionObserver() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".header-nav .nav-item");
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const id = entry.target.id;
                setActiveNavItem(id, navLinks);
            });
        },
        {
            root: null,
            threshold: 0.2
        }
    );
    sections.forEach((section) => observer.observe(section));
}

function setActiveNavItem(activeSectionId, navLinks) {
    navLinks.forEach((link) => {
        const href = link.getAttribute("href") || "";
        const targetId = href.startsWith("#") ? href.slice(1) : "";
        if (targetId === activeSectionId) {
            link.classList.add("nav-item-active");
        } else {
            link.classList.remove("nav-item-active");
        }
    });
}
