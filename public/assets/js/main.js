(() => {
    'use strict';

    const initCarousel = (trackId, prevId, nextId) => {
        const track = document.getElementById(trackId);
        const prev = document.getElementById(prevId);
        const next = document.getElementById(nextId);

        if (!track || !prev || !next) return;

        const getStep = () => {
            const item = track.querySelector('.carousel-item, .test-card');
            const gap = parseInt(getComputedStyle(track).gap, 10) || 20;
            return item ? item.getBoundingClientRect().width + gap : 300;
        };

        next.addEventListener('click', () => {
            track.scrollBy({ left: getStep(), behavior: 'smooth' });
        });

        prev.addEventListener('click', () => {
            track.scrollBy({ left: -getStep(), behavior: 'smooth' });
        });

        let startX = 0;
        let startScroll = 0;
        let dragging = false;

        const onStart = (x) => {
            startX = x;
            startScroll = track.scrollLeft;
            dragging = true;
            track.classList.add('dragging');
        };

        const onMove = (x) => {
            if (!dragging) return;
            track.scrollLeft = startScroll - (x - startX);
        };

        const onEnd = () => {
            dragging = false;
            track.classList.remove('dragging');
        };

        track.addEventListener('mousedown', (e) => onStart(e.pageX));
        track.addEventListener('mousemove', (e) => onMove(e.pageX));
        track.addEventListener('mouseup', onEnd);
        track.addEventListener('mouseleave', onEnd);

        track.addEventListener('touchstart', (e) => {
            onStart(e.touches[0].clientX);
        }, { passive: true });

        track.addEventListener('touchmove', (e) => {
            onMove(e.touches[0].clientX);
        }, { passive: true });

        track.addEventListener('touchend', onEnd);

                let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                track.classList.remove('dragging');
            }, 150);
        });
    };

    const initReveal = () => {
        const targets = document.querySelectorAll('.test-card, .carousel-item, .cta-left, .cta-right');

        if (!('IntersectionObserver' in window)) {
            targets.forEach((el) => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            });
            return;
        }

        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                io.unobserve(entry.target);
            });
        }, { threshold: 0.12 });

        targets.forEach((el) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(24px)';
            el.style.transition = 'opacity .7s ease, transform .7s ease';
            io.observe(el);
        });
    };

    const initMobileNav = () => {
        const toggle = document.querySelector('.nav-toggle');
        const links = document.querySelector('.nav-links');
        if (!toggle || !links) return;

        const closeMenu = () => {
            links.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        };

        const openMenu = () => {
            links.classList.add('open');
            toggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        };

        toggle.addEventListener('click', () => {
            const isOpen = links.classList.contains('open');
            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        links.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', closeMenu);
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeMenu();
        });
    };

    document.addEventListener('DOMContentLoaded', () => {
        initCarousel('carousel', 'prev', 'next');
        initCarousel('testCarousel', 'testPrev', 'testNext');
        initReveal();
        initMobileNav();
    });
})();
