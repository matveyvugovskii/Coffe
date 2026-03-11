/* Script for Філіжанка */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Data
    const MENU_DATA = [
        {
            title: "Кава",
            icon: "coffee",
            items: [
                { name: "Еспресо", price: 40 },
                { name: "Американо", price: 45 },
                { name: "Капучино", price: 60 },
                { name: "Лате", price: 65 },
                { name: "Бразиліано", price: 70 },
            ]
        },
        {
            title: "Десерти",
            icon: "cake",
            items: [
                { name: "Panna Cotta", price: 95 },
                { name: "Чізкейк", price: 100 },
                { name: "Тістечка", price: 90 },
            ]
        },
        {
            title: "Спеціальності",
            icon: "utensils-crossed",
            items: [
                { name: "Венські вафлі", price: 110, description: "З фруктами та вершками" },
            ]
        }
    ];

    const GALLERY_IMAGES = [
        { url: "./images/gallery-1.jpg", fallback: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1000", title: "Наш інтер'єр" },
        { url: "./images/gallery-2.jpg", fallback: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1000", title: "Ароматна кава" },
        { url: "./images/tiramisu.jpg", fallback: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=1000", title: "Смачні десерти" },
        { url: "./images/Photo.jpg", fallback: "https://images.unsplash.com/photo-1559925393-8be0ec418cd9?auto=format&fit=crop&q=80&w=1000", title: "Затишна атмосфера" },
        { url: "./images/gallery-5.jpg", fallback: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=1000", title: "Ранкова кава" },
        { url: "./images/wafle.jpg", fallback: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=1000", title: "Венські вафлі" },
    ];

    const REVIEWS = [
        { name: "Олена", text: "Чудове місце — одна з найперших кав’ярень міста. Завжди приємно повертатися.", rating: 5 },
        { name: "Максим", text: "Гарна атмосфера та дуже смачна кава. Чізкейк просто неймовірний!", rating: 5 },
        { name: "Ірина", text: "Затишне кафе з європейською атмосферою. Ідеально для ранкової кави.", rating: 4 },
    ];

    // Inject Menu
    const menuContainer = document.getElementById('menu-container');
    MENU_DATA.forEach((category, idx) => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'bg-[#F5F2ED]/50 p-8 rounded-3xl border border-[#8B5E3C]/10 hover:shadow-xl transition-all duration-500 group reveal';
        categoryDiv.style.transitionDelay = `${idx * 0.1}s`;
        
        categoryDiv.innerHTML = `
            <div class="flex items-center gap-4 mb-8">
                <div class="p-4 bg-[#2C1B18] text-[#F5F2ED] rounded-2xl group-hover:bg-[#C5A059] transition-colors duration-500">
                    <i data-lucide="${category.icon}" class="w-6 h-6"></i>
                </div>
                <h3 class="text-3xl font-serif font-bold text-[#2C1B18]">${category.title}</h3>
            </div>
            <div class="space-y-6">
                ${category.items.map(item => `
                    <div class="flex flex-col gap-1">
                        <div class="flex justify-between items-baseline gap-4">
                            <span class="text-lg font-serif font-bold text-[#2C1B18]">${item.name}</span>
                            <div class="flex-1 border-b border-dotted border-[#8B5E3C]/30"></div>
                            <span class="text-[#C5A059] font-bold">${item.price} грн</span>
                        </div>
                        ${item.description ? `<span class="text-xs text-[#4B3621]/60 italic">${item.description}</span>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
        menuContainer.appendChild(categoryDiv);
    });

    // Inject Gallery
    const galleryContainer = document.getElementById('gallery-container');
    GALLERY_IMAGES.forEach((img, idx) => {
        const imgDiv = document.createElement('div');
        imgDiv.className = 'relative aspect-square rounded-2xl overflow-hidden cursor-pointer group reveal';
        imgDiv.style.transitionDelay = `${idx * 0.1}s`;
        imgDiv.innerHTML = `
            <img src="${img.url}" alt="${img.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" onerror="this.src='${img.fallback}'">
            <div class="absolute inset-0 bg-[#2C1B18]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div class="text-center p-6">
                    <p class="text-white font-serif text-2xl mb-2">${img.title}</p>
                    <div class="w-12 h-1 bg-[#C5A059] mx-auto rounded-full"></div>
                </div>
            </div>
        `;
        imgDiv.onclick = () => openLightbox(idx);
        galleryContainer.appendChild(imgDiv);
    });

    // Inject Reviews
    const reviewsContainer = document.getElementById('reviews-container');
    REVIEWS.forEach((review, idx) => {
        const reviewDiv = document.createElement('div');
        reviewDiv.className = 'bg-white p-10 rounded-3xl shadow-sm border border-[#8B5E3C]/5 flex flex-col justify-between reveal';
        reviewDiv.style.transitionDelay = `${idx * 0.1}s`;
        
        let stars = '';
        for(let i=0; i<5; i++) {
            stars += `<i data-lucide="star" class="w-4 h-4 ${i < review.rating ? 'fill-[#C5A059] text-[#C5A059]' : 'text-gray-200'}"></i>`;
        }

        reviewDiv.innerHTML = `
            <div>
                <div class="flex gap-1 mb-6">${stars}</div>
                <p class="text-[#4B3621] italic text-lg leading-relaxed mb-8">"${review.text}"</p>
            </div>
            <div class="flex items-center gap-4">
                <div class="w-12 h-12 bg-[#8B5E3C]/10 rounded-full flex items-center justify-center text-[#2C1B18] font-bold font-serif">
                    ${review.name[0]}
                </div>
                <span class="font-bold text-[#2C1B18]">${review.name}</span>
            </div>
        `;
        reviewsContainer.appendChild(reviewDiv);
    });

    // Re-initialize Lucide for injected icons
    lucide.createIcons();

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');

    mobileMenuToggle.onclick = () => {
        const isHidden = mobileMenu.classList.contains('hidden');
        if (isHidden) {
            mobileMenu.classList.remove('hidden');
            mobileMenu.classList.add('flex');
            menuIcon.setAttribute('data-lucide', 'x');
        } else {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
            menuIcon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    };

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.onclick = () => {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
            menuIcon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        };
    });

    // Reveal on Scroll
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    function openLightbox(idx) {
        const clickedImg = galleryContainer.children[idx].querySelector('img');
        lightboxImg.src = clickedImg.src;
        lightboxCaption.textContent = GALLERY_IMAGES[idx].title;
        lightbox.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    lightboxClose.onclick = () => {
        lightbox.classList.add('hidden');
        document.body.style.overflow = 'auto';
    };

    lightbox.onclick = (e) => {
        if (e.target === lightbox) {
            lightbox.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    };
});
