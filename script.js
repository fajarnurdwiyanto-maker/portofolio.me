document.addEventListener("DOMContentLoaded", () => {
    // 1. Entrance Animation (Loading Screen Hapus Otomatis)
    const entrance = document.getElementById('entrance');
    
    // Memberikan jeda 1.5 detik agar animasi loading terlihat profesional
    setTimeout(() => {
        entrance.style.opacity = '0';
        entrance.style.visibility = 'hidden';
    }, 1500);

    // 2. Scroll Animation (Elemen Muncul Saat di-Scroll)
    const fadeElements = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });
});