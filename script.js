document.addEventListener("DOMContentLoaded", () => {
    // 1. Entrance Animation Handler
    const entrance = document.getElementById('entrance');
    
    // Memberikan durasi 2 detik untuk memastikan logo emas berdenyut, lalu memudar elegan
    setTimeout(() => {
        entrance.style.opacity = '0';
        entrance.style.visibility = 'hidden';
    }, 2000);

    // 2. Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: hentikan observasi setelah elemen muncul agar animasi tidak berulang
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.15, // Elemen akan muncul saat 15% bagiannya terlihat di layar
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });
});