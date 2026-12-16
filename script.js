
// ==========================================
// PORTFOLIO: LOAD HTML SECTIONS
// ==========================================

document.addEventListener("DOMContentLoaded", async () => {

    const sectionFiles = [
        {
            file: "sections/about_page.html",
            ids: ["about", "services"]
        },
        {
            file: "sections/projects_page.html",
            ids: ["projects"]
        },
        {
            file: "sections/experience_page.html",
            ids: ["experience"]
        },
        {
            file: "sections/contact_page.html",
            ids: ["contact"]
        }
    ];

    // Load HTML files and extract their sections
    for (const item of sectionFiles) {

        try {
            const response = await fetch(item.file);

            if (!response.ok) {
                throw new Error(
                    `Gagal memuat ${item.file}: ${response.status}`
                );
            }

            const html = await response.text();

            const parser = new DOMParser();

            const documentHTML = parser.parseFromString(
                html,
                "text/html"
            );

            item.ids.forEach(id => {

                const originalSection =
                    documentHTML.querySelector(`#${id}`);

                const placeholder =
                    document.querySelector(
                        `#sections-container #${id}`
                    );

                if (originalSection && placeholder) {

                    const newSection =
                        document.importNode(originalSection, true);

                    placeholder.replaceWith(newSection);

                } else {
                    console.error(
                        `Section #${id} tidak ditemukan.`
                    );
                }

            });

        } catch (error) {
            console.error(error);
        }

    }

    // ======================================
    // NAVIGATION: SMOOTH SCROLL
    // ======================================

    const navLinks = document.querySelectorAll(
        '.nav-link[href^="#"]'
    );

    const menuToggle = document.querySelector(".menu-toggle");
    const navContainer = document.querySelector(".nav-links");

    navLinks.forEach(link => {

        link.addEventListener("click", event => {

            const target = document.querySelector(link.getAttribute("href"));

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            navContainer?.classList.remove("open");

            menuToggle?.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

    // ======================================
    // ACTIVE NAVIGATION ON SCROLL
    // ======================================

    const allSections = document.querySelectorAll(
        "main section[id]"
    );

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navLinks.forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${currentId}`
                    );

                });

            }

        });

    }, {
        threshold: 0.25
    });

    allSections.forEach(section => {
        observer.observe(section);
    });

    // ======================================
    // MOBILE NAVIGATION
    // ======================================

    menuToggle?.addEventListener("click", () => {

        const isOpen =
            navContainer.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    // ======================================
    // FOOTER YEAR
    // ======================================

    const year = document.querySelector("#year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    console.log("Portfolio sections successfully loaded.");

});
