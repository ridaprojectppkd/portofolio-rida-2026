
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
    // TESTIMONIALS: AUTO-SLIDE CAROUSEL
    // ======================================

    const testimonialViewport = document.querySelector(
        ".testimonial-viewport"
    );
    const testimonialTrack = document.querySelector(
        ".testimonial-track"
    );

    if (testimonialViewport && testimonialTrack) {

        const previousButton = document.querySelector(
            ".testimonial-prev"
        );
        const nextButton = document.querySelector(
            ".testimonial-next"
        );
        let slideTimer;
        let isAnimating = false;
        let dragStartX = 0;
        let dragDistance = 0;

        const getSlideDistance = () => {
            const card = testimonialTrack.querySelector(
                ".testimonial-card"
            );
            const gap = parseFloat(
                getComputedStyle(testimonialTrack).gap
            ) || 0;

            return (card?.getBoundingClientRect().width || 0) + gap;
        };

        const moveNext = () => {
            if (isAnimating) return;

            isAnimating = true;
            testimonialTrack.style.transition = "transform .65s ease";
            testimonialTrack.style.transform =
                `translateX(-${getSlideDistance()}px)`;

            testimonialTrack.addEventListener("transitionend", () => {
                testimonialTrack.appendChild(
                    testimonialTrack.firstElementChild
                );
                testimonialTrack.style.transition = "none";
                testimonialTrack.style.transform = "translateX(0)";
                testimonialTrack.offsetHeight;
                isAnimating = false;
            }, { once: true });
        };

        const movePrevious = () => {
            if (isAnimating) return;

            const lastCard = testimonialTrack.lastElementChild;
            testimonialTrack.style.transition = "none";
            testimonialTrack.prepend(lastCard);
            testimonialTrack.style.transform =
                `translateX(-${getSlideDistance()}px)`;
            testimonialTrack.offsetHeight;
            testimonialTrack.style.transition = "transform .65s ease";
            testimonialTrack.style.transform = "translateX(0)";
            isAnimating = true;

            testimonialTrack.addEventListener("transitionend", () => {
                isAnimating = false;
            }, { once: true });
        };

        const stopAutoSlide = () => {
            window.clearInterval(slideTimer);
        };

        const startAutoSlide = () => {
            stopAutoSlide();
            slideTimer = window.setInterval(moveNext, 3800);
        };

        previousButton?.addEventListener("click", () => {
            movePrevious();
            startAutoSlide();
        });

        nextButton?.addEventListener("click", () => {
            moveNext();
            startAutoSlide();
        });

        testimonialViewport.addEventListener("mouseenter", stopAutoSlide);
        testimonialViewport.addEventListener("mouseleave", startAutoSlide);
        testimonialViewport.addEventListener("focusin", stopAutoSlide);
        testimonialViewport.addEventListener("focusout", startAutoSlide);

        testimonialViewport.addEventListener("pointerdown", event => {
            dragStartX = event.clientX;
            dragDistance = 0;
            testimonialViewport.classList.add("is-dragging");
            testimonialViewport.setPointerCapture(event.pointerId);
            stopAutoSlide();
        });

        testimonialViewport.addEventListener("pointermove", event => {
            if (!testimonialViewport.hasPointerCapture(event.pointerId)) {
                return;
            }

            dragDistance = event.clientX - dragStartX;
        });

        testimonialViewport.addEventListener("pointerup", event => {
            testimonialViewport.classList.remove("is-dragging");
            testimonialViewport.releasePointerCapture(event.pointerId);

            if (Math.abs(dragDistance) > 45) {
                dragDistance < 0 ? moveNext() : movePrevious();
            }

            startAutoSlide();
        });

        startAutoSlide();
    }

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
