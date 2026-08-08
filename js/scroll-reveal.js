/**
 * scroll-reveal.js
 * Cơ chế reveal animation khi scroll, dùng chung cho toàn bộ trang.
 * Quét mọi phần tử có attribute [data-reveal], khi phần tử vào viewport
 * thì gắn class .reveal--visible (CSS lo phần hiệu ứng opacity/transform,
 * JS chỉ toggle class — không tính toán hay animate bằng JS).
 */

const OBSERVER_OPTIONS = {
    threshold: 0.15,
    rootMargin: '0px 0px -10% 0px',
};

export function initScrollReveal() {
    const elements = document.querySelectorAll('[data-reveal]');

    if (!elements.length) return;

    // Nếu trình duyệt không hỗ trợ IntersectionObserver, hiện toàn bộ luôn
    // (fallback an toàn, tránh nội dung bị ẩn vĩnh viễn).
    if (!('IntersectionObserver' in window)) {
        elements.forEach((el) => el.classList.add('reveal--visible'));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal--visible');
                obs.unobserve(entry.target);
            }
        });
    }, OBSERVER_OPTIONS);

    elements.forEach((el) => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}