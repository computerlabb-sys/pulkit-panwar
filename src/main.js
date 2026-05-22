/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Import Tailwind stylesheet
import './index.css';

// Portfolio dataset
const PORTFOLIO_DATA = [
  {
    id: 'p1',
    title: 'Avenue Branding',
    subtitle: 'High-end storefront identity and minimal physical signage.',
    category: 'Branding',
    year: '2026',
    client: 'Avenue Retail Corp',
    services: 'Physical Identity, Creative Direction',
    description: 'A comprehensive branding solution designed for a modern creative shopfront. The approach utilizes raw industrial materials and crisp, custom typography aligned in high contrast to draw visual attention in upscale retail environments.',
    imageUrl: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e01a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p2',
    title: 'Business Card Design I',
    subtitle: 'Premium tactile cards with high-contrast minimalist paper textures.',
    category: 'Print & Identity',
    year: '2026',
    client: 'Esoteric Studio',
    services: 'Print Design, Paper Engineering',
    description: 'We developed standard modern stationery featuring custom black-and-white debossed typography on recycled cotton paper. The texture provides a deep tactile feel, making every introduction an unforgettable physical experience.',
    imageUrl: './src/assets/images/business_cards_1779425653128.png'
  },
  {
    id: 'p3',
    title: 'Eside Logomark',
    subtitle: 'Symmetric concrete tiles displaying a balanced historic logotype.',
    category: 'Identity',
    year: '2025',
    client: 'Eside Paris',
    services: 'Typography, Brand Strategy',
    description: 'A geometric typographic design crafted to echo Paris industrial architecture. The characters of ESIDE are constructed using proportional grids, allowing seamless scaling from corporate letterheads to engraved physical installations.',
    imageUrl: 'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p4',
    title: 'Ideas Desktop Workspace',
    subtitle: 'Minimal notebook digital design with focus on key editorial spaces.',
    category: 'Digital Web',
    year: '2026',
    client: 'Ideas Hub Inc',
    services: 'Web Design, Interaction Guide',
    description: 'An interactive web portal and responsive editorial dashboard focusing on readability. The visual layouts use ample negative space and generous margins, celebrating simple grids and typographic breathing rooms.',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p5',
    title: 'Stationery Packaging Card',
    subtitle: 'Bold packaging wrap with gold and dark matte textures.',
    category: 'Packaging',
    year: '2025',
    client: 'Vanguard Botanics',
    services: 'Product Form, Box Layout',
    description: 'A botanical perfume case built with zero plastics. The cardboard wrap uses raw craft paper textures paired with hot-foil gold leaf lettering to capture high-end status and natural eco-friendliness.',
    imageUrl: 'https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p6',
    title: 'UI Dashboard Smartphone Mockup',
    subtitle: 'Vibrant waves and dark layout UI for active trackers.',
    category: 'UI / UX Mobile',
    year: '2026',
    client: 'Apex Analytics',
    services: 'Interface Design, App Prototyping',
    description: 'A sleek smartphone application tracking spatial sound fields. The design utilizes deep blue background tones combined with vibrant glowing sine waves to represent complex digital audio variables in real-time.',
    imageUrl: './src/assets/images/mockup_smartphone_1779425673861.png'
  },
  {
    id: 'p7',
    title: 'Vibrant Business Card Stack',
    subtitle: 'Bright solar-yellow edge paint card mockup set.',
    category: 'Branding & Print',
    year: '2026',
    client: 'Solstice Agency',
    services: 'Color Consultation, Brand Collateral',
    description: 'These corporate cards display edge-painted elements reflecting solar energy. Striking the perfect balance between neon details and absolute black velvet paper, this layout sets a stunning graphic standard.',
    imageUrl: 'https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p8',
    title: 'Minimalist Workspace Frame',
    subtitle: 'Clean white desk layout featuring high contrast creative posters.',
    category: 'Web Mockup',
    year: '2026',
    client: 'Atelier Berlin',
    services: 'Poster Design, Gallery Curation',
    description: 'An art gallery poster mockup representing balance and structure. Utilizing bold Swiss Bauhaus typography grids, this poster design acts as a vibrant accent piece in modern minimalist design workshops.',
    imageUrl: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p9',
    title: 'Professional Desktop Typing',
    subtitle: 'Creative hands typing on an ergonomic keyboard workstation.',
    category: 'Creative Direction',
    year: '2025',
    client: 'Kinetix Labs',
    services: 'Workspace Strategy, UX Audit',
    description: 'A study of developer workspaces and ergonomic productivity. We audited standard typing rhythms, visual height ratios, and high-frequency key locations to optimize the overall design of digital workflows.',
    imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800'
  }
];

// App State
let visibleCount = 6;
let activeLightboxIndex = 0;

// Gather DOM Elements
const openMenuBtn = document.getElementById('open-menu-btn');
const closeMenuBtn = document.getElementById('close-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const portfolioGrid = document.getElementById('portfolio-grid');
const loadMoreBtn = document.getElementById('load-more-btn');
const loadMoreSpinner = document.getElementById('load-more-spinner');

// Lightbox Elements
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
const lightboxNextBtn = document.getElementById('lightbox-next-btn');
const lightboxMobilePrev = document.getElementById('lightbox-mobile-prev');
const lightboxMobileNext = document.getElementById('lightbox-mobile-next');
const lightboxMetaIndex = document.getElementById('lightbox-meta-index');
const lightboxDisplayImg = document.getElementById('lightbox-display-img');
const lightboxDisplayCategory = document.getElementById('lightbox-display-category');
const lightboxDisplayYear = document.getElementById('lightbox-display-year');
const lightboxDisplayTitle = document.getElementById('lightbox-display-title');
const lightboxDisplayDesc = document.getElementById('lightbox-display-desc');
const lightboxDisplayClient = document.getElementById('lightbox-display-client');
const lightboxDisplayServices = document.getElementById('lightbox-display-services');

// Contact Form Elements
const contactForm = document.getElementById('contact-form');
const formSuccessToast = document.getElementById('form-success-toast');

/**
 * Hamburguer Menu Controller
 */
function toggleMobileMenu() {
  if (!mobileMenu) return;
  const isClosed = mobileMenu.classList.contains('translate-x-full');
  if (isClosed) {
    mobileMenu.classList.remove('translate-x-full');
  } else {
    mobileMenu.classList.add('translate-x-full');
  }
}

if (openMenuBtn) {
  openMenuBtn.addEventListener('click', toggleMobileMenu);
}
if (closeMenuBtn) {
  closeMenuBtn.addEventListener('click', toggleMobileMenu);
}

// Close menu when links are clicked
const menuLinks = document.querySelectorAll('#menu-nav-links a');
menuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (mobileMenu) mobileMenu.classList.add('translate-x-full');
  });
});

/**
 * Render Portfolio Grid Items
 */
function renderPortfolio() {
  if (!portfolioGrid) return;
  portfolioGrid.innerHTML = '';

  const itemsToRender = PORTFOLIO_DATA.slice(0, visibleCount);

  itemsToRender.forEach((project, index) => {
    const card = document.createElement('div');
    card.setAttribute('id', `project-card-${project.id}`);
    card.className = 'group cursor-pointer relative bg-[#181c33]/40 overflow-hidden border border-gray-900/40 select-none fade-in rounded-sm';
    
    card.innerHTML = `
      <!-- Card Image -->
      <div id="card-img-container-${project.id}" class="aspect-[4/3] w-full overflow-hidden bg-[#13162a]">
        <img id="card-image-${project.id}" 
             src="${project.imageUrl}" 
             alt="${project.title}" 
             referrerpolicy="no-referrer"
             class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 group-hover:blur-[1px]" />
      </div>

      <!-- Static subtle bottom title line -->
      <div id="card-info-strip-${project.id}" class="p-5 flex justify-between items-center bg-[#181c33]/70 border-t border-gray-900/50">
        <div id="card-meta-${project.id}">
          <h4 id="card-title-${project.id}" class="font-display font-medium text-lg text-white group-hover:text-[#fddb27] transition-colors leading-tight">${project.title}</h4>
          <p id="card-cat-${project.id}" class="text-xs text-gray-500 font-mono mt-1 uppercase tracking-wider">${project.category}</p>
        </div>
        <div id="card-icon-${project.id}" class="text-gray-400 group-hover:text-[#fddb27] group-hover:translate-x-1 transition-all">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path>
          </svg>
        </div>
      </div>

      <!-- Graphic Hover Overlay Frame (for high-fidelity desktop experience) -->
      <div id="card-hover-overlay-${project.id}" class="absolute inset-0 bg-[#13162a]/90 flex flex-col justify-between p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm">
        <p id="hover-index-${project.id}" class="font-mono text-xs text-[#fddb27] font-semibold tracking-widest">0${index + 1} / 09</p>
        <div id="hover-contents-${project.id}" class="space-y-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
          <span id="hover-category-${project.id}" class="font-mono text-[10px] tracking-widest text-[#fddb27] uppercase font-bold bg-[#13162a]/80 py-1 px-2 border border-[#fddb27]/30">${project.category}</span>
          <h5 id="hover-title-${project.id}" class="font-display font-bold text-2xl text-white tracking-tight pt-1">${project.title}</h5>
          <p id="hover-desc-${project.id}" class="text-xs text-gray-400 line-clamp-2">${project.subtitle}</p>
        </div>
        <div id="hover-action-${project.id}" class="flex items-center justify-between text-xs font-mono border-t border-gray-800 pt-3">
          <span class="text-gray-500 font-mono">view case study</span>
          <span class="text-[#fddb27] font-semibold">&larr; hover &rarr;</span>
        </div>
      </div>
    `;

    // Click to open lightbox
    card.addEventListener('click', () => {
      openLightbox(index);
    });

    portfolioGrid.appendChild(card);
  });

  // Toggle load more button visibility
  if (loadMoreBtn) {
    if (visibleCount >= PORTFOLIO_DATA.length) {
      loadMoreBtn.classList.add('hidden');
    } else {
      loadMoreBtn.classList.remove('hidden');
    }
  }
}

/**
 * Load More Button Action
 */
if (loadMoreBtn) {
  loadMoreBtn.addEventListener('click', () => {
    if (loadMoreSpinner) loadMoreSpinner.classList.remove('hidden');
    loadMoreBtn.disabled = true;

    // Simulate clean, physical delay of 750ms for realistic loading feeling
    setTimeout(() => {
      visibleCount = Math.min(visibleCount + 3, PORTFOLIO_DATA.length);
      renderPortfolio();
      if (loadMoreSpinner) loadMoreSpinner.classList.add('hidden');
      loadMoreBtn.disabled = false;
    }, 750);
  });
}

/**
 * Lightbox Manager
 */
function openLightbox(index) {
  activeLightboxIndex = index;
  updateLightboxContent();

  if (!lightboxModal) return;
  lightboxModal.classList.remove('translate-y-full', 'opacity-0', 'pointer-events-none');
}

function closeLightbox() {
  if (!lightboxModal) return;
  lightboxModal.classList.add('translate-y-full', 'opacity-0', 'pointer-events-none');
}

function updateLightboxContent() {
  const p = PORTFOLIO_DATA[activeLightboxIndex];
  if (!p) return;

  if (lightboxMetaIndex) lightboxMetaIndex.textContent = `PROJECT 0${activeLightboxIndex + 1} OF 09`;
  if (lightboxDisplayImg) {
    lightboxDisplayImg.style.opacity = '0';
    setTimeout(() => {
      lightboxDisplayImg.src = p.imageUrl;
      lightboxDisplayImg.alt = p.title;
      lightboxDisplayImg.style.opacity = '1';
    }, 150);
  }
  if (lightboxDisplayCategory) lightboxDisplayCategory.textContent = p.category;
  if (lightboxDisplayYear) lightboxDisplayYear.textContent = p.year;
  if (lightboxDisplayTitle) lightboxDisplayTitle.textContent = p.title;
  if (lightboxDisplayDesc) lightboxDisplayDesc.textContent = p.description;
  if (lightboxDisplayClient) lightboxDisplayClient.textContent = p.client;
  if (lightboxDisplayServices) lightboxDisplayServices.textContent = p.services;
}

function prevProject() {
  activeLightboxIndex = (activeLightboxIndex - 1 + PORTFOLIO_DATA.length) % PORTFOLIO_DATA.length;
  updateLightboxContent();
}

function nextProject() {
  activeLightboxIndex = (activeLightboxIndex + 1) % PORTFOLIO_DATA.length;
  updateLightboxContent();
}

// Bind lightbox actions
if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', prevProject);
if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', nextProject);
if (lightboxMobilePrev) lightboxMobilePrev.addEventListener('click', prevProject);
if (lightboxMobileNext) lightboxMobileNext.addEventListener('click', nextProject);

// Keyboard controls
window.addEventListener('keydown', (e) => {
  if (lightboxModal && !lightboxModal.classList.contains('translate-y-full')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevProject();
    if (e.key === 'ArrowRight') nextProject();
  }
});

/**
 * Contact Form Controller
 */
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('form-submit-btn');
    if (!submitBtn) return;

    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Sending...</span>`;

    // Simulate 1.2s realistic submission delay
    setTimeout(() => {
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      if (formSuccessToast) {
        formSuccessToast.classList.remove('hidden');
        formSuccessToast.classList.add('flex');
        
        // Auto-scroll slightly to review the alert
        formSuccessToast.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Auto hide success badge after 6 seconds
        setTimeout(() => {
          formSuccessToast.classList.add('hidden');
          formSuccessToast.classList.remove('flex');
        }, 6000);
      }
    }, 1200);
  });
}

// Initial Booting
renderPortfolio();
