// MENU BURGER
const burger = document.getElementById("burger");
const nav = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// PROJECTS
const projets = [
    {
        titre: "Portfolio personnel",
        description: "Site web personnel en HTML, CSS et JavaScript",
        technologies: "HTML, CSS, JS",
        lien: "https://sbi-some.github.io/portfolio_Sb/"
    },
    {
        titre: "Web Pharma",
        description: "Application web de vente de produit pharmaceutiques",
        technologies: "JS/ReactJs,PHP/Laravel, PostgreSql",
        lien: "https://wedpharmas.com/"
    },
    {
        titre: "Site/Application de precommande de SIM",
        description: "Application web de precommande de SIM orange en ligne",
        technologies: "JS/ReactJs,PHP/Symfony, MySql",
        lien: "https://www.monnumeroorange.com/"
    },
    {
        titre: "Site de FaceFood",
        description: "Site vitrine pour les publicités  de vente de FaceFood",
        technologies: "JS,PHP/Laravel,MySql",
        lien: "https://github.com/ton-github/portfolio"
    },
];


const container = document.getElementById("projectsContainer");

projets.forEach(p => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
        <h3>${p.titre}</h3>
        <p>${p.description}</p>
        <p><strong>Technologies :</strong> ${p.technologies}</p>
        <a href="${p.lien}" target="_blank" class="btn secondary">Voir le projet</a>
    `;
    container.appendChild(card);
});

// SKILLS ANIMATION
const bars = document.querySelectorAll(".progress");
const skillSection = document.getElementById("skills");
let played = false;

window.addEventListener("scroll", () => {
    if (!played && skillSection.getBoundingClientRect().top < window.innerHeight) {
        bars.forEach(bar => {
            bar.style.width = bar.dataset.value + "%";
            bar.textContent = bar.dataset.value + "%";
        });
        played = true;
    }
});

// SECTION FADE IN
const sections = document.querySelectorAll(".section-hidden");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
            observer.unobserve(entry.target);
        }
    });
},{ threshold: 0.2 });

sections.forEach(s => observer.observe(s));
// ===== FORMULAIRE =====
document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("formMessage").textContent = "Message envoyé avec succès !";
});
