document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("site-header");
    const navToggle = document.getElementById("nav-toggle");
    const siteNav = document.getElementById("site-nav");

    function setNavOpen(open) {
        if (!header || !navToggle) return;
        header.classList.toggle("nav-is-open", open);
        navToggle.setAttribute("aria-expanded", open ? "true" : "false");
        navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        document.body.classList.toggle("nav-menu-open", open);
    }

    if (navToggle && header && siteNav) {
        navToggle.addEventListener("click", () => {
            setNavOpen(!header.classList.contains("nav-is-open"));
        });
        siteNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => setNavOpen(false));
        });
        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) setNavOpen(false);
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") setNavOpen(false);
        });
    }

    if (header) {
        const onScroll = () => {
            header.classList.toggle("navbar--scrolled", window.scrollY > 24);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
    }

    // Simple smooth scroll and fade-in observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('is-revealed');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll(
        '.service-card, .why-item, .section-heading, .contact-box, .about-img-container, .about-content, .stat-item, .faq-item, .faq-top, .faq-testimonial-visual, .faq-testimonial-copy, .a-feature, .info-block, .footer-col, .footer-bottom-strip'
    );
    cards.forEach((card, index) => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease-out ${index % 3 * 0.1}s`; // Add slight staggered delay
        observer.observe(card);
    });
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                faq.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Open if wasn't active
            if (!isActive) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });
});
