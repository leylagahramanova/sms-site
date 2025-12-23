// FAQ accordion
const faqItems = document.querySelectorAll('.resources-item-wrapper');
const resourcesList = document.querySelector('.resources-items');

faqItems.forEach(item => {
    const desc = item.querySelector('.description');
    desc.style.overflow = 'hidden';
    desc.style.transition = 'max-height 0.4s ease';
    desc.style.maxHeight = '0';

    item.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');

        // If clicking on an already open item, close it
        if (isOpen) {
            item.classList.remove('active');
            desc.style.maxHeight = '0';
        } else {
            // Close all other items
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.description').style.maxHeight = '0';
            });
            // Open the clicked item
            item.classList.add('active');
            desc.style.maxHeight = desc.scrollHeight + 'px';
        }

        if (resourcesList) {
            const hasActive = Array.from(faqItems).some(i => i.classList.contains('active'));
            resourcesList.classList.toggle('scrollable', hasActive);
        }
    });
});

// Mobile menu toggle
window.toggleMenu = function () {
    const hamburger = document.querySelector('.hamburger');
    const close = document.querySelector('.close-btn');
    const menu = document.querySelector('.menu');
    const overlay = document.querySelector('.overlay');

    if (!hamburger || !close || !menu || !overlay) return;

    menu.classList.toggle('show');
    hamburger.classList.toggle('non-active');
    close.classList.toggle('active');
    overlay.classList.toggle('show');
};

// Tariff carousel (mobile)
const track = document.getElementById("track");
const dots = document.querySelectorAll(".dot");

let index = 0;

function updateDots() {
    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}

function nextSlide() {
    if (index < 3) {
        index++;
        track.style.transform = `translateX(-${index * 310}px)`;
        updateDots();
    }
}

function prevSlide() {
    if (index > 0) {
        index--;
        track.style.transform = `translateX(-${index * 310}px)`;
        updateDots();
    }
}

// Expose functions globally for onclick handlers
window.nextSlide = nextSlide;
window.prevSlide = prevSlide;

// Handle dot clicks
dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        index = i;
        track.style.transform = `translateX(-${index * 310}px)`;
        updateDots();
    });
});

// Reset carousel on window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && track) {
        track.style.transform = '';
        index = 0;
        updateDots();
    }
});

// Nav-link active state
let nav = document.getElementById("navlinks");
let navlinkss = nav.getElementsByClassName("nav-link");
for (let i = 0; i < navlinkss.length; i++) {
    navlinkss[i].addEventListener("click", function () {
        let current = document.getElementsByClassName("active");
        current[0].className = current[0].className.replace(" active", "");
        this.className += " active";
    });
}