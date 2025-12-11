const translations = {
    pt: {
        nav_home: "Home",
        nav_about: "Sobre",
        nav_skills: "Skills",
        nav_projects: "Projetos",
        nav_contact: "Contato",

        home_title: "Olá, eu sou o Gui Viana",
        home_subtitle: "Desenvolvedor de softwares.",

        about_title: "Sobre",
        about_text: "Texto Sobre",

        skills_title: "Skills",
        skills_text: "Adicionar Skills",

        projects_title: "Projetos",
        projects_text: "Adicionar Projetos",

        contact_title: "Contato",
        contact_text: "Informações de Contato",

        contact_name_label: "Nome",
        contact_email_label: "Email",
        contact_message_label: "Mensagem",
        contact_submit: "Enviar",

        footer_text: "© " + new Date().getFullYear() + "Made by VianaDev"
    },

    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_skills: "Skills",
        nav_projects: "Projects",
        nav_contact: "Contact",

        home_title: "Hi, I'm Gui Viana",
        home_subtitle: "Software developer.",

        about_title: "About",
        about_text: "Add Text",

        skills_title: "Skills",
        skills_text: "Add Text",

        projects_title: "Projects",
        projects_text: "Add Text",

        contact_title: "Contact",
        contact_text: "Add Text",

        contact_name_label: "Name",
        contact_email_label: "Email",
        contact_message_label: "Message",
        contact_submit: "Send",

        footer_text: "© " + new Date().getFullYear() + "Made by VianaDev"
    }
};

function getInitialLanguage() {
    const stored = window.localStorage.getItem("siteLang");
    if (stored === "pt" || stored === "en") return stored;

    const browserLang = navigator.language || navigator.userLanguage || "pt-BR";
    if (browserLang.toLowerCase().startsWith("en")) return "en";
    return "pt";
}

function applyTranslations(lang) {
    const dict = translations[lang] || translations.pt;
    const elements = document.querySelectorAll("[data-i18n]");

    elements.forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });
}

function updateLang(lang) {
    if (!translations[lang]) return;
    window.localStorage.setItem("siteLang", lang);
    applyTranslations(lang);
}
