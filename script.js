// 1. Toggle Mode
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeBtn.querySelector('i').className = isDark ? 'fas fa-moon' : 'fas fa-sun';
});

// 2. Reveal Animation on Scroll
const reveal = () => {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            el.classList.add("active");
        }
    });
};
window.addEventListener("scroll", reveal);

// 3. Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    nav.style.padding = window.scrollY > 50 ? '10px 0' : '20px 0';
    nav.style.boxShadow = window.scrollY > 50 ? '0 5px 20px rgba(0,0,0,0.1)' : 'none';
});

// 4. BARU: Animasi Saat Foto Hobi Ditekan
const hobbyContainers = document.querySelectorAll('.hobby-img-container');

hobbyContainers.forEach(container => {
    container.addEventListener('click', () => {
        // Tambahkan class untuk memicu animasi CSS
        container.classList.add('clicked');
        
        // Hapus class setelah animasi selesai (300ms) agar bisa diulang
        setTimeout(() => {
            container.classList.remove('clicked');
        }, 300);
    });
});

// Run reveal on load
reveal();