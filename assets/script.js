
(() => {

    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');

    const mobileNav = window.matchMedia('(max-width: 600px)');

    /* =====================================
       MOBILE MAIN NAVIGATION
    ===================================== */

    function collapseAllMenus() {

        if (!nav) return;

        nav.querySelectorAll('.nav-dropdown.open, .submenu.open')
            .forEach(menu => menu.classList.remove('open'));

        nav.querySelectorAll('.nav-drop-btn, .submenu-toggle')
            .forEach(button => button.setAttribute('aria-expanded', 'false'));
    }

    toggle?.addEventListener('click', () => {

        const isOpen = nav.classList.toggle('open');

        toggle.setAttribute('aria-expanded', String(isOpen));

        if (!isOpen) {
            collapseAllMenus();
        }
    });

    /* =====================================
       TOP LEVEL VU ASSIGNMENTS
    ===================================== */

    nav?.querySelectorAll('.nav-drop-btn').forEach(button => {

        button.addEventListener('click', () => {

            const parent = button.closest('.nav-dropdown');
            const isOpen = !parent.classList.contains('open');

            parent.classList.toggle('open', isOpen);

            button.setAttribute('aria-expanded', String(isOpen));

            if (!isOpen) {
                collapseChildMenus(parent);
            }

            scheduleMenuPosition();
        });
    });

    /* =====================================
       NESTED SUBMENUS
    ===================================== */

    function collapseChildMenus(parent) {

        parent.querySelectorAll('.submenu.open').forEach(submenu => {

            submenu.classList.remove('open');

            submenu.querySelector(':scope > .submenu-toggle')
                ?.setAttribute('aria-expanded', 'false');
        });
    }

    nav?.querySelectorAll('.submenu-toggle').forEach(button => {

        button.addEventListener('click', () => {

            const parent = button.closest('.submenu');
            const isOpen = !parent.classList.contains('open');

            // Close other menus at the same level.
            const siblings = parent.parentElement.querySelectorAll(':scope > .submenu');

            siblings.forEach(sibling => {

                if (sibling !== parent) {

                    sibling.classList.remove('open');

                    sibling.querySelector(':scope > .submenu-toggle')
                        ?.setAttribute('aria-expanded', 'false');

                    collapseChildMenus(sibling);
                }
            });

            parent.classList.toggle('open', isOpen);

            button.setAttribute('aria-expanded', String(isOpen));

            if (!isOpen) {
                collapseChildMenus(parent);
            }

            scheduleMenuPosition();
        });
    });

    /* =====================================
       CLOSE MOBILE NAV ONLY ON REAL LINKS
    ===================================== */

    nav?.addEventListener('click', event => {

        const link = event.target.closest('a');

        if (!link || !nav.contains(link)) return;

        const href = link.getAttribute('href');

        // Parent menu buttons are not links.
        // Real links close the mobile navigation.
        if (href && href.trim() !== '#' && mobileNav.matches) {

            nav.classList.remove('open');

            toggle?.setAttribute('aria-expanded', 'false');

            collapseAllMenus();
        }
    });

    /* =====================================
       DESKTOP AUTOMATIC MENU POSITIONING
    ===================================== */

    function positionMenus() {

        if (!nav || mobileNav.matches) return;

        // Position the main dropdown.
        nav.querySelectorAll('.nav-dropdown').forEach(dropdown => {

            const panel = dropdown.querySelector(':scope > .dropdown-menu');

            dropdown.classList.remove('align-right');

            if (!panel || getComputedStyle(panel).display === 'none') {
                return;
            }

            const rect = panel.getBoundingClientRect();

            if (rect.right > window.innerWidth - 12) {
                dropdown.classList.add('align-right');
            }
        });

        // Position each nested submenu independently.
        nav.querySelectorAll('.submenu').forEach(submenu => {

            const panel = submenu.querySelector(':scope > .submenu-content');

            submenu.classList.remove('opens-left');

            if (!panel || getComputedStyle(panel).display === 'none') {
                return;
            }

            const rect = panel.getBoundingClientRect();

            if (rect.right > window.innerWidth - 12) {
                submenu.classList.add('opens-left');
            }
        });
    }

    function scheduleMenuPosition() {
        window.requestAnimationFrame(positionMenus);
    }

    nav?.querySelectorAll('.nav-dropdown, .submenu').forEach(menu => {

        menu.addEventListener('pointerenter', scheduleMenuPosition);

        menu.addEventListener('focusin', scheduleMenuPosition);
    });

    window.addEventListener('resize', scheduleMenuPosition);

    /* =====================================
       COURSE SEARCH AND FILTERS
    ===================================== */

    const search = document.getElementById('courseSearch');
    const filters = document.querySelectorAll('.filter');
    const cards = [...document.querySelectorAll('.course-card')];
    const noResults = document.getElementById('noResults');

    let activeFilter = 'All';

    function filterCourses() {

        const term = (search?.value || '').trim().toLowerCase();

        let visible = 0;

        cards.forEach(card => {

            const matchesCategory =
                activeFilter === 'All' ||
                card.dataset.category === activeFilter;

            const matchesTerm =
                (card.dataset.search + ' ' + card.innerText)
                    .toLowerCase()
                    .includes(term);

            const show = matchesCategory && matchesTerm;

            card.hidden = !show;

            if (show) visible++;
        });

        if (noResults) {
            noResults.hidden = visible !== 0;
        }
    }

    filters.forEach(button => {

        button.addEventListener('click', () => {

            filters.forEach(item => item.classList.remove('active'));

            button.classList.add('active');

            activeFilter = button.dataset.filter;

            filterCourses();
        });
    });

    search?.addEventListener('input', filterCourses);

    /* =====================================
       FOOTER YEAR
    ===================================== */

    const year = document.getElementById('year');

    if (year) {
        year.textContent = new Date().getFullYear();
    }

})();
