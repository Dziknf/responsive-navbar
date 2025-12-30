document.addEventListener("DOMContentLoaded", () => {
    const mobileNav = document.getElementById('mobile-nav');
    const navItems = document.querySelectorAll('.nav-item');
    let lastScroll = 0;

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navItems.forEach(i => {
                i.classList.remove('text-white');
                i.classList.add('text-blue-200');
            });
            this.classList.remove('text-blue-200');
            this.classList.add('text-white');
        });
    });

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            mobileNav.classList.remove('nav-hidden');
            return;
        }

        if (currentScroll > lastScroll && !mobileNav.classList.contains('nav-hidden')) {
            mobileNav.classList.add('nav-hidden');
        } else if (currentScroll < lastScroll && mobileNav.classList.contains('nav-hidden')) {
            mobileNav.classList.remove('nav-hidden');
        }
        lastScroll = currentScroll;
    });
});