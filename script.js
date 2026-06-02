// --- Menu Data (30+ items) ---
const menuData = [
    { name: 'Espresso', price: 550, category: 'espresso', img: 'url(https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Double Espresso', price: 700, category: 'espresso', img: 'url(https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Americano', price: 650, category: 'espresso', img: 'url(https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Macchiato', price: 600, category: 'espresso', img: 'url(https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Cortado', price: 700, category: 'espresso', img: 'url(https://images.unsplash.com/photo-1534687941688-651ccaafbff8?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Flat White', price: 800, category: 'espresso', img: 'url(https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Cappuccino', price: 750, category: 'espresso', img: 'url(https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=400)' },

    { name: 'Classic Cold Brew', price: 850, category: 'cold-brew', img: 'url(https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Vanilla Sweet Cream', price: 950, category: 'cold-brew', img: 'url(https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Nitro Cold Brew', price: 1100, category: 'cold-brew', img: 'url(https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Coconut Cold Brew', price: 950, category: 'cold-brew', img: 'url(https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Salted Caramel Brew', price: 1000, category: 'cold-brew', img: 'url(https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=400)' },

    { name: 'Caramel Latte', price: 900, category: 'signature', img: 'url(https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Spanish Latte', price: 950, category: 'signature', img: 'url(https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Vanilla Bean Latte', price: 900, category: 'signature', img: 'url(https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Mocha Latte', price: 950, category: 'signature', img: 'url(https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Hazelnut Praline', price: 1050, category: 'signature', img: 'url(https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=400)' },

    { name: 'Classic Matcha Latte', price: 950, category: 'tea', img: 'url(https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Strawberry Matcha', price: 1100, category: 'tea', img: 'url(https://images.unsplash.com/photo-1612528443702-f6741f70a049?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Iced Peach Tea', price: 700, category: 'tea', img: 'url(https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Earl Grey', price: 550, category: 'tea', img: 'url(https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=400)' },

    { name: 'Club Sandwich', price: 1200, category: 'snacks', img: 'url(https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Avocado Toast', price: 1000, category: 'snacks', img: 'url(https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Grilled Chicken Panini', price: 1150, category: 'snacks', img: 'url(https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Butter Croissant', price: 650, category: 'snacks', img: 'url(https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Almond Croissant', price: 750, category: 'snacks', img: 'url(https://images.unsplash.com/photo-1558401391-7899b4bd5bbf?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Chocolate Croissant', price: 750, category: 'snacks', img: 'url(https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Caprese Sandwich', price: 1100, category: 'snacks', img: 'url(https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&q=80&w=400)' },

    { name: 'Tiramisu', price: 1100, category: 'desserts', img: 'url(https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&q=80&w=400)' },
    { name: 'New York Cheesecake', price: 1200, category: 'desserts', img: 'url(https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Fudge Brownie', price: 750, category: 'desserts', img: 'url(https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Lotus Biscoff Cake', price: 1250, category: 'desserts', img: 'url(https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Red Velvet Slice', price: 1100, category: 'desserts', img: 'url(https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&q=80&w=400)' },
    { name: 'Cinnamon Roll', price: 650, category: 'desserts', img: 'url(https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&q=80&w=400)' },
];

// --- State ---
const menuGrid = document.getElementById('menu-grid');
let currentLimit = 8;
let currentFilter = 'all';

function renderMenu(filter, limit) {
    menuGrid.innerHTML = '';
    currentFilter = filter;
    let filtered = filter === 'all' ? menuData : menuData.filter(i => i.category === filter);
    const showMore = document.getElementById('show-more-container');

    if (limit && limit < filtered.length) {
        filtered = filtered.slice(0, limit);
        showMore.style.display = 'block';
    } else {
        showMore.style.display = 'none';
    }

    filtered.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = 'menu-card show fade-in';
        card.style.animationDelay = (idx % 4) * 0.1 + 's';
        card.innerHTML = `
            <div class="card-img" style="background-image:${item.img};"></div>
            <div class="card-info">
                <div class="card-details"><h3>${item.name}</h3><p>Rs ${item.price.toLocaleString()}</p></div>
                <button class="add-btn" onclick="openModal('${item.name}',${item.price})"><span>+</span></button>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    // Loader
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
        setTimeout(() => { document.getElementById('loader').style.display = 'none'; }, 1000);
    }, 1800);

    // Navbar scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Mobile menu
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navbar.classList.toggle('menu-open');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navbar.classList.remove('menu-open');
            document.body.style.overflow = '';
        });
    });

    // Hero parallax
    const heroBg = document.getElementById('hero-bg');
    window.addEventListener('scroll', () => {
        if (window.scrollY < window.innerHeight) {
            heroBg.style.transform = `translate3d(0,${window.scrollY * 0.4}px,0)`;
        }
    });

    // Render menu
    renderMenu('all', currentLimit);

    // Show More
    document.getElementById('show-more-btn').addEventListener('click', () => {
        currentLimit = null;
        renderMenu(currentFilter, currentLimit);
    });

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentLimit = 8;
            renderMenu(btn.getAttribute('data-filter'), currentLimit);
        });
    });

    // FAQ Accordion
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = header.nextElementSibling;
            document.querySelectorAll('.accordion-item').forEach(other => {
                if (other !== item) {
                    other.classList.remove('active');
                    other.querySelector('.accordion-content').style.maxHeight = null;
                }
            });
            item.classList.toggle('active');
            content.style.maxHeight = item.classList.contains('active') ? content.scrollHeight + 'px' : null;
        });
    });

    // Custom Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    if (window.innerWidth > 768) {
        window.addEventListener('mousemove', e => {
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top = e.clientY + 'px';
            cursorOutline.style.left = e.clientX + 'px';
            cursorOutline.style.top = e.clientY + 'px';
            cursorDot.classList.add('visible');
            cursorOutline.classList.add('visible');
        });
        document.querySelectorAll('a,button,.menu-card,.review-card,.accordion-header').forEach(el => {
            el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
        });
    }

    // Scroll Reveal
    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

    // Modal
    const modalOverlay = document.getElementById('modal-overlay');
    const qtySpan = document.getElementById('qty');
    let currentQty = 1;
    let currentPrice = 0;

    window.openModal = function(name, price) {
        document.getElementById('m-item').value = name;
        currentPrice = price;
        currentQty = 1;
        qtySpan.innerText = currentQty;
        document.getElementById('m-flavor').selectedIndex = 0;
        document.getElementById('m-sugar').selectedIndex = 0;
        document.getElementById('m-notes').value = '';
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    document.getElementById('close-modal').addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });

    document.getElementById('qty-minus').addEventListener('click', () => {
        if (currentQty > 1) { currentQty--; qtySpan.innerText = currentQty; }
    });
    document.getElementById('qty-plus').addEventListener('click', () => {
        currentQty++; qtySpan.innerText = currentQty;
    });

    document.getElementById('submit-order').addEventListener('click', () => {
        const name = document.getElementById('m-name').value.trim();
        const phone = document.getElementById('m-phone').value.trim();
        const address = document.getElementById('m-address').value.trim();
        if (!name || !phone || !address) { alert('Please fill in Name, Mobile Number, and Delivery Address.'); return; }

        const item = document.getElementById('m-item').value;
        const flavor = document.getElementById('m-flavor').value;
        const sugar = document.getElementById('m-sugar').value;
        const notes = document.getElementById('m-notes').value.trim();
        const total = currentPrice * currentQty;

        let msg = `*NEW ORDER — EXTRACTION COFFEE* ☕\n\n`;
        msg += `*Customer Details*\nName: ${name}\nMobile: ${phone}\nAddress: ${address}\n\n`;
        msg += `*Order Details*\nItem: ${item}\nQuantity: ${currentQty}\n`;
        if (flavor) msg += `Flavor: ${flavor}\n`;
        msg += `Sugar: ${sugar}\n`;
        if (notes) msg += `Notes: ${notes}\n`;
        msg += `\n*Estimated Total: Rs ${total.toLocaleString()}*`;

        window.open('https://wa.me/923204311880?text=' + encodeURIComponent(msg), '_blank');
        closeModal();
    });
});
