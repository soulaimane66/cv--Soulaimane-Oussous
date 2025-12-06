document.addEventListener("DOMContentLoaded", () => {
    const sectionButtons = document.querySelectorAll("[data-section]");
    const sections = document.querySelectorAll(".cv-section");
    const darkToggle = document.getElementById("darkToggle");

    /* ---------- SECTIONS SWITCH + ANIMATION ---------- */
    function showSection(name) {
        sections.forEach(sec => {
            if (sec.id === "section-" + name) {
                sec.classList.remove("d-none");
                // relancer l'animation
                sec.style.animation = "none";
                // trigger reflow
                void sec.offsetWidth;
                sec.style.animation = "";
            } else {
                sec.classList.add("d-none");
            }
        });

        if (name === "competences") {
            animateSkills();
        }
    }

    sectionButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.dataset.section;

            // activer le bon bouton (header + tabs)
            sectionButtons.forEach(b => b.classList.remove("active"));
            sectionButtons.forEach(b => {
                if (b.dataset.section === target) {
                    b.classList.add("active");
                }
            });

            showSection(target);
        });
    });

    // animation des barres de compétences
    function animateSkills() {
        const bars = document.querySelectorAll("#section-competences .progress-bar");
        bars.forEach(bar => {
            const target = bar.getAttribute("data-width");
            bar.style.width = "0%";
            setTimeout(() => {
                bar.style.width = target + "%";
            }, 150);
        });
    }

    // au chargement, on anime la première fois si formation ≠ competences
    // si tu veux lancer dès le départ :
    // animateSkills();

    /* ---------- DARK MODE ---------- */
    function applySavedTheme() {
        const saved = localStorage.getItem("theme");
        if (saved === "dark") {
            document.body.classList.add("dark");
            if (darkToggle) darkToggle.textContent = "☀️";
        } else {
            document.body.classList.remove("dark");
            if (darkToggle) darkToggle.textContent = "🌙";
        }
    }

    if (darkToggle) {
        darkToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark");
            const isDark = document.body.classList.contains("dark");
            localStorage.setItem("theme", isDark ? "dark" : "light");
            darkToggle.textContent = isDark ? "☀️" : "🌙";
        });
    }

    applySavedTheme();

    /* ---------- INIT ---------- */
    // assure que la section formation est affichée au départ
    showSection("formation");
});
