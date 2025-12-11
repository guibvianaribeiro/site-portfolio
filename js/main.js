document.addEventListener("DOMContentLoaded", () => {
    const lang = getInitialLanguage();
    applyTranslations(lang);

    const buttons = document.querySelectorAll("[data-lang-switch]");
    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const lang = btn.getAttribute("data-lang-switch");
            updateLang(lang);
        });
    });
});
