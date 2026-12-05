/* ==========================================================================
   TD Lashes & Beauty House — Interactive Scripts & Editable RM Price Menu
   ========================================================================== */

const SALON_CONFIG = {
  brandName: 'TD Lashes & Beauty House',
  whatsappNumber: '60107908865', // Malaysia +60 10-790 8865
  displayPhone: '010-790 8865',
  email: 'contactus@tdlasherbeauty.com',
  address: 'Lot F37B, First Floor, Subang Parade (beside Parkson), Subang Jaya',
};

/**
 * Editable Sample RM Price Menu
 * Update service names, descriptions, durations, or RM rates right here.
 */
const SERVICE_MENU = [
  // Eyelash Extensions
  {
    category: 'lashes',
    name: 'Classic Natural Lash Extension',
    duration: '90 mins',
    price: 'RM 118',
    description: 'One-to-one lightweight silk lashes tailored for an effortless, everyday mascara look.',
  },
  {
    category: 'lashes',
    name: 'Korean Wispy / Wet-Look Set',
    duration: '105 mins',
    price: 'RM 158',
    description: 'Soft textured spikes and delicate curls designed to brighten and elongate the eyes.',
  },
  {
    category: 'lashes',
    name: '3D–5D Soft Volume Set',
    duration: '120 mins',
    price: 'RM 188',
    description: 'Feather-light handmade fans for fuller, lush dimension without weighing down natural lashes.',
  },
  {
    category: 'lashes',
    name: 'Keratin Lash Lift & Tint',
    duration: '60 mins',
    price: 'RM 108',
    description: 'Gentle lift and nourishing keratin conditioning for your natural lashes, lasting 6–8 weeks.',
  },

  // Nail Treatments
  {
    category: 'nails',
    name: 'Classic Gel Manicure',
    duration: '60 mins',
    price: 'RM 78',
    description: 'Detailed cuticle care, nail shaping, single-colour Japanese/Korean gel polish, and nourishing oil.',
  },
  {
    category: 'nails',
    name: 'Signature Nail Art / French Chrome',
    duration: '90 mins',
    price: 'RM 128',
    description: 'Custom hand-painted minimalist art, cat-eye shimmer, or ultra-fine rose-gold French tips.',
  },
  {
    category: 'nails',
    name: 'Spa Gel Pedicure',
    duration: '75 mins',
    price: 'RM 98',
    description: 'Warm botanical foot soak, gentle heel buffing, cuticle grooming, relaxing massage, and gel finish.',
  },
  {
    category: 'nails',
    name: 'Soft Gel Nail Extensions',
    duration: '105 mins',
    price: 'RM 148',
    description: 'Natural-looking length enhancement with structured apex support and your choice of gel shade.',
  },

  // Hair Styling
  {
    category: 'hair',
    name: 'Signature Wash, Cut & Blow-Dry',
    duration: '60 mins',
    price: 'RM 75',
    description: 'Personalised face-framing haircut finished with a smooth, bouncy salon blowout.',
  },
  {
    category: 'hair',
    name: 'Korean Soft Waves & Event Styling',
    duration: '60 mins',
    price: 'RM 95',
    description: 'Polished loose curls, sleek chignon, or half-up styling for dinners, ROM, and celebrations.',
  },
  {
    category: 'hair',
    name: 'Glossy Keratin / Moisture Hair Spa',
    duration: '75 mins',
    price: 'RM 168',
    description: 'Deep restorative treatment to tame humidity frizz and restore silky shine for Malaysian weather.',
  },
  {
    category: 'hair',
    name: 'Custom Hair Colouring',
    duration: '150 mins',
    price: 'From RM 198',
    description: 'Luminous brunettes, warm ash tones, or grey coverage tailored to complement your skin tone.',
  },

  // Makeup Services
  {
    category: 'makeup',
    name: 'Soft Glam Dinner & Event Makeup',
    duration: '75 mins',
    price: 'RM 188',
    description: 'Long-wearing, humidity-proof radiant base and tailored eye & lip look for evening events.',
  },
  {
    category: 'makeup',
    name: 'ROM / Engagement Makeup & Hair',
    duration: '120 mins',
    price: 'RM 388',
    description: 'Complete luminous bridal-style makeup and romantic hair styling designed for photography.',
  },
  {
    category: 'makeup',
    name: 'Express Day / Photoshoot Makeup',
    duration: '50 mins',
    price: 'RM 138',
    description: 'Fresh, camera-ready complexion and subtle definition ideal for corporate portraits or daytime events.',
  },
  {
    category: 'makeup',
    name: 'Bridal Trial & Consultation',
    duration: '120 mins',
    price: 'RM 280',
    description: 'One-on-one session with our lead artist to design your bespoke wedding day beauty look.',
  },
];

function buildWhatsAppUrl(message) {
  return `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/* ==========================================================================
   Render Filterable RM Price Menu
   ========================================================================== */

function renderMenu(filterCategory = 'all') {
  const menuGrid = document.getElementById('price-menu-grid');
  if (!menuGrid) return;

  const items =
    filterCategory === 'all'
      ? SERVICE_MENU
      : SERVICE_MENU.filter((item) => item.category === filterCategory);

  menuGrid.innerHTML = items
    .map((item) => {
      const waMessage = `Hi ${SALON_CONFIG.brandName}, I would like to book "${item.name}" (${item.price}). Could you let me know your available slots at Subang Parade?`;
      return `
        <article class="menu-item">
          <div class="menu-item__info">
            <div class="menu-item__top">
              <h3 class="menu-item__name">${item.name}</h3>
              <span class="menu-item__duration">· ${item.duration}</span>
            </div>
            <p class="menu-item__desc">${item.description}</p>
          </div>
          <div class="menu-item__right">
            <span class="menu-item__price">${item.price}</span>
            <a
              class="menu-item__book"
              href="${buildWhatsAppUrl(waMessage)}"
              target="_blank"
              rel="noopener noreferrer"
            >Book</a>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   Initialize Interactive Controls
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky header subtle elevation on scroll
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile navigation drawer
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Filterable RM Price Menu
  renderMenu('all');
  const tabs = document.querySelectorAll('.menu-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderMenu(tab.dataset.category || 'all');
    });
  });

  // 4. Gallery Lightbox
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.gallery-card').forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      const title = card.dataset.caption || img?.alt || '';
      if (!lightbox || !lightboxImg || !img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      if (lightboxCaption) lightboxCaption.textContent = title;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });

  // 5. WhatsApp Appointment Builder Form
  const bookingForm = document.getElementById('whatsapp-booking-form');
  const dateInput = document.getElementById('booking-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('booking-name')?.value.trim() || 'Guest';
      const service = document.getElementById('booking-service')?.value || 'Beauty Service';
      const date = document.getElementById('booking-date')?.value || 'Flexible date';
      const time = document.getElementById('booking-time')?.value || 'Any available time';
      const notes = document.getElementById('booking-notes')?.value.trim();

      const lines = [
        `Hi ${SALON_CONFIG.brandName}, I would like to book an appointment at Subang Parade:`,
        `• Name: ${name}`,
        `• Service: ${service}`,
        `• Preferred Date: ${date}`,
        `• Preferred Time: ${time}`,
      ];
      if (notes) lines.push(`• Notes: ${notes}`);

      window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
    });
  }

  // 6. Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // 7. Dynamic Footer Year
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
