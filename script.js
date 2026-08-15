"use strict";
// ==============================================
// DATA (mock sermons and events)
// ==============================================
const sermons = [
    {
        title: "The Fountain of Grace",
        speaker: "Pastor John",
        date: "August 10, 2025",
        description: "Exploring how God's grace restores and transforms our lives."
    },
    {
        title: "Restoration in Christ",
        speaker: "Pastor Mary",
        date: "August 17, 2025",
        description: "Finding complete restoration through faith in Jesus."
    },
    {
        title: "Living Water",
        speaker: "Pastor David",
        date: "August 24, 2025",
        description: "Drawing from the well of salvation that never runs dry."
    },
    {
        title: "Hope Renewed",
        speaker: "Pastor Sarah",
        date: "August 31, 2025",
        description: "Renewing our hope in God's promises for the future."
    }
];
const events = [
    {
        title: "Sunday Worship",
        date: "Every Sunday at 10:00 AM",
        location: "Main Sanctuary",
        description: "Join us for a time of praise, prayer, and powerful teaching."
    },
    {
        title: "Youth Restoration Night",
        date: "Fridays at 6:00 PM",
        location: "Youth Center",
        description: "A gathering for teens with games, worship, and fellowship."
    },
    {
        title: "Community Outreach",
        date: "September 5, 2025",
        location: "Various locations",
        description: "Serving our neighbourhood through practical acts of kindness."
    }
];
// ==============================================
// RENDER FUNCTIONS
// ==============================================
function renderSermons() {
    const container = document.getElementById('sermonsGrid');
    if (!container)
        return;
    container.innerHTML = sermons.map((sermon, index) => `
    <div class="card" data-delay="${index * 100}">
      <h3>${sermon.title}</h3>
      <div class="date">${sermon.date} · ${sermon.speaker}</div>
      <p>${sermon.description}</p>
    </div>
  `).join('');
}
function renderEvents() {
    const container = document.getElementById('eventsGrid');
    if (!container)
        return;
    container.innerHTML = events.map((event, index) => `
    <div class="card" data-delay="${index * 100}">
      <h3>${event.title}</h3>
      <div class="date">${event.date} · ${event.location}</div>
      <p>${event.description}</p>
    </div>
  `).join('');
}
// ==============================================
// SCROLL ANIMATIONS (Intersection Observer)
// ==============================================
function setupScrollAnimations() {
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = parseInt(el.dataset.delay || '0');
                setTimeout(() => {
                    el.classList.add('visible');
                }, delay);
                observer.unobserve(el);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -30px 0px'
    });
    cards.forEach(card => observer.observe(card));
}
// ==============================================
// HEADER SCROLL EFFECT
// ==============================================
function setupHeaderScroll() {
    const header = document.getElementById('header');
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            header?.classList.add('scrolled');
        }
        else {
            header?.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });
}
// ==============================================
// MOBILE MENU TOGGLE
// ==============================================
function setupMobileMenu() {
    const toggleBtn = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');
    if (toggleBtn && nav) {
        toggleBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
        const links = nav.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
            });
        });
    }
}
// ==============================================
// DONATION BUTTON
// ==============================================
function setupDonateButton() {
    const donateBtn = document.getElementById('donateBtn');
    if (donateBtn) {
        donateBtn.addEventListener('click', () => {
            alert('🙏 Thank you for your generosity!\nThis is a demo. In a real site, you would be redirected to a secure payment page.');
        });
    }
}
// ==============================================
// INIT
// ==============================================
document.addEventListener('DOMContentLoaded', () => {
    renderSermons();
    renderEvents();
    setupScrollAnimations();
    setupHeaderScroll();
    setupMobileMenu();
    setupDonateButton();
});
