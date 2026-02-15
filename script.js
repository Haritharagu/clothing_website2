document.addEventListener('DOMContentLoaded', () => {

    // Register GSAP plugins (if needed, but core is enough for this)

    // 1. Initial Reveal Animations
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.logo, .menu-trigger, nav li', {
        y: -20,
        opacity: 0,
        stagger: 0.1,
        duration: 1
    })
        .from('.hero-title .line', {
            y: 100,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            skewY: 5
        }, "-=0.5")
        .from('.contact-info', {
            x: -50,
            opacity: 0,
            duration: 1
        }, "-=0.8")
        .from('.contact-form-wrapper', {
            x: 50,
            opacity: 0,
            duration: 1
        }, "-=1");

    // 2. Custom Cursor
    const cursor = document.querySelector('.cursor');
    const links = document.querySelectorAll('a, button, input, textarea, select');

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1,
            ease: 'power2.out'
        });
    });

    links.forEach(link => {
        link.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
        link.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
    });

    // 3. Form Input Animations (Micro-interactions)
    const inputs = document.querySelectorAll('input, textarea, select');

    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            gsap.to(input.previousElementSibling, { // Label
                color: '#fff',
                duration: 0.3
            });
        });

        input.addEventListener('blur', () => {
            if (!input.value) {
                gsap.to(input.previousElementSibling, {
                    color: '#f0f0f0', // Back to default
                    duration: 0.3
                });
            }
        });
    });
});
