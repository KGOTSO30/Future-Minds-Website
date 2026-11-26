document.addEventListener('DOMContentLoaded', () => {
    // Sticky navbar scroll shadow
    const navbar = document.querySelector('.glass-nav');
    if (navbar) {
        const updateNav = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 12);
        };
        updateNav();
        window.addEventListener('scroll', updateNav, { passive: true });
    }

    // Mobile menu toggle
    const menuBtn = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
        });
    }

    // Highlight active navigation link
    const currentPath = window.location.pathname.replace(/index\.html$/, '');
    document.querySelectorAll('[data-nav-link]').forEach(link => {
        const linkPath = link.getAttribute('href');
        const isMatch = linkPath === '/'
            ? currentPath === '/'
            : currentPath.startsWith(linkPath);

        if (isMatch) {
            link.classList.remove('text-slate-600');
            link.classList.add('text-indigo-600', 'font-semibold');
        }
    });

    // Portfolio category filter
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length && projectCards.length) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => {
                    btn.classList.remove('active');
                    btn.classList.add('border-slate-300', 'text-slate-700');
                });

                button.classList.add('active');
                button.classList.remove('border-slate-300', 'text-slate-700');

                const filter = button.dataset.filter;
                projectCards.forEach(card => {
                    const show = filter === 'all' || card.dataset.category === filter;
                    if (show) {
                        card.style.display = 'block';
                        requestAnimationFrame(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        });
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(12px)';
                        setTimeout(() => { card.style.display = 'none'; }, 240);
                    }
                });
            });
        });
    }

    // Scoped FAQ accordion
    document.querySelectorAll('.faq-toggle').forEach(button => {
        button.addEventListener('click', () => {
            const content = button.nextElementSibling;
            const icon = button.querySelector('.faq-icon');
            if (content) content.classList.toggle('hidden');
            if (icon) icon.classList.toggle('rotate-180');
        });
    });

    // Inline form feedback handler
    document.querySelectorAll('form[data-ajax-form]').forEach(form => {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const status = form.querySelector('.form-status');
            if (status) {
                status.textContent = 'Thank you! Your inquiry has been received—we will reply within 1 business day.';
                status.classList.remove('hidden');
            }
            form.reset();
        });
    });

    // Scroll reveal animation
    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealEls.forEach(el => observer.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('is-visible'));
    }
});