const sectionIds = [
    'about',
    'projects',
    'skills',
    'process',
    'testimonials',
    'blog',
    'contact',
];

export function initNavbar() {
    const links = sectionIds
        .map((id) => document.querySelector(`.navbar__link[href="#${id}"]`))
        .filter(Boolean);

    const linkById = new Map(sectionIds.map((id, i) => [id, links[i]]));

    const setActiveLink = (id) => {
        links.forEach((link) => link.classList.remove('navbar__link--active'));
        const activeLink = linkById.get(id);
        if (activeLink) {
            activeLink.classList.add('navbar__link--active');
        }
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveLink(entry.target.id);
                }
            });
        },
        {
            rootMargin: '-72px 0px -50% 0px',
        }
    );

    sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
            observer.observe(section);
        }
    });
}