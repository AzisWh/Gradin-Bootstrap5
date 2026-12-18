'use strict';

const MARKETPLACE_DATA = {
  tokopedia: {
    storeName: 'HYDROVA Official Store on Tokopedia',
    note: 'Full color lineup, three daily capacities, and one-year warranty coverage.',
  },
  bukalapak: {
    storeName: 'HYDROVA Official Store on Bukalapak',
    note: 'Everyday stainless steel collection with verified official warranty support.',
  },
  shopee: {
    storeName: 'HYDROVA Official Store on Shopee',
    note: 'Complete bottle series, gift packaging options, and seasonal bundles.',
  },
  lazada: {
    storeName: 'HYDROVA Official Store on Lazada',
    note: 'Insulated reusable bottles across all signature matte and brushed finishes.',
  },
  blibli: {
    storeName: 'HYDROVA Official Store on Blibli',
    note: 'Curated core collection backed by our one-year product warranty.',
  },
};

const INFO_MODALS = {
  blog: {
    eyebrow: 'HYDROVA JOURNAL',
    title: 'Stories Coming Soon',
    description:
      'Our editorial journal on material craft, daily hydration habits, and low-waste living is currently being prepared for launch.',
    details: [
      'Care guide for matte powder-coated stainless steel bottles',
      'Choosing the right capacity for commuting, work, and travel',
      'Inside the double-wall insulation process',
    ],
    actionLabel: 'Browse Product Features',
    actionHref: '#products',
  },
  careers: {
    eyebrow: 'CAREERS AT HYDROVA',
    title: 'Join Our Studio',
    description:
      'HYDROVA is a fictional brand concept created for a frontend evaluation. No open roles are currently listed.',
    details: [
      'Studio Location: Jakarta Selatan (Illustrative)',
      'General Inquiries: +62 21 5550 1840',
    ],
    actionLabel: 'View Contact Details',
    actionHref: '#contact',
  },
  privacy: {
    eyebrow: 'LEGAL',
    title: 'Privacy Policy',
    description:
      'This static showcase page does not collect, store, or share personal information, cookies, or tracking analytics.',
    details: [
      'No user accounts or form submissions are processed on this site',
      'All product imagery is served locally from the project directory',
    ],
  },
  terms: {
    eyebrow: 'LEGAL',
    title: 'Terms and Conditions',
    description:
      'HYDROVA is a fictional reusable bottle brand created strictly for frontend design and engineering demonstration.',
    details: [
      'Product warranty statements and awards shown are illustrative brand copy',
      'Marketplace channels represent planned retail touchpoints with no live checkout',
    ],
  },
  facebook: {
    eyebrow: 'SOCIAL CHANNEL',
    title: 'HYDROVA on Facebook',
    description:
      'Connect with our fictional brand showcase handle for community stories and collection updates.',
    details: [
      'Page Handle: HYDROVA Official',
      'Illustrative social profile (no external account linked)',
    ],
  },
  instagram: {
    eyebrow: 'SOCIAL CHANNEL',
    title: 'HYDROVA on Instagram',
    description:
      'Follow our fictional brand showcase handle for studio photography and new colorway previews.',
    details: [
      'Profile Handle: @hydrova.official',
      'Illustrative social profile (no external account linked)',
    ],
  },
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky header scroll shadow
  const header = document.getElementById('site-header');
  const updateHeaderShadow = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  updateHeaderShadow();
  window.addEventListener('scroll', updateHeaderShadow, { passive: true });

  // 2. Overlay mobile dropdown navigation (zero hero layout shift)
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-nav-menu');
  const iconMenu = toggleBtn ? toggleBtn.querySelector('.icon-menu') : null;
  const iconClose = toggleBtn ? toggleBtn.querySelector('.icon-close') : null;

  const setMenuOpen = (isOpen) => {
    if (!toggleBtn || !mobileMenu) return;
    mobileMenu.hidden = !isOpen;
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
    if (iconMenu) iconMenu.classList.toggle('d-none', isOpen);
    if (iconClose) iconClose.classList.toggle('d-none', !isOpen);
  };

  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', () => {
      setMenuOpen(mobileMenu.hidden);
    });

    mobileMenu.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('mousedown', (event) => {
      if (!mobileMenu.hidden && header && !header.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileMenu.hidden) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 576 && !mobileMenu.hidden) {
        setMenuOpen(false);
      }
    });
  }

  // 3. Bootstrap 5 Modal population for Marketplace & Info items
  const modalEl = document.getElementById('hydrovaInfoModal');
  const modalEyebrow = document.getElementById('hydrovaModalEyebrow');
  const modalTitle = document.getElementById('hydrovaModalTitle');
  const modalDesc = document.getElementById('hydrovaModalDesc');
  const modalDetails = document.getElementById('hydrovaModalDetails');
  const modalAction = document.getElementById('hydrovaModalAction');

  const bsModal =
    modalEl && typeof window.bootstrap !== 'undefined'
      ? new window.bootstrap.Modal(modalEl)
      : null;

  const openInfoModal = (content) => {
    if (!content || !modalEl) return;

    if (modalEyebrow) modalEyebrow.textContent = content.eyebrow;
    if (modalTitle) modalTitle.textContent = content.title;
    if (modalDesc) modalDesc.textContent = content.description;

    if (modalDetails) {
      modalDetails.innerHTML = '';
      if (content.details && content.details.length > 0) {
        content.details.forEach((detail) => {
          const li = document.createElement('li');
          const dot = document.createElement('span');
          dot.className = 'hydrova-modal-dot';
          dot.setAttribute('aria-hidden', 'true');
          const text = document.createElement('span');
          text.textContent = detail;
          li.appendChild(dot);
          li.appendChild(text);
          modalDetails.appendChild(li);
        });
        modalDetails.hidden = false;
      } else {
        modalDetails.hidden = true;
      }
    }

    if (modalAction) {
      if (content.actionLabel && content.actionHref) {
        modalAction.textContent = content.actionLabel;
        modalAction.setAttribute('href', content.actionHref);
        modalAction.hidden = false;
      } else {
        modalAction.hidden = true;
      }
    }

    if (bsModal) {
      bsModal.show();
    }
  };

  if (modalAction && bsModal) {
    modalAction.addEventListener('click', () => {
      bsModal.hide();
    });
  }

  document.querySelectorAll('[data-modal-key]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const key = trigger.getAttribute('data-modal-key');
      if (key && INFO_MODALS[key]) {
        openInfoModal(INFO_MODALS[key]);
      }
    });
  });

  document.querySelectorAll('[data-marketplace]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const id = trigger.getAttribute('data-marketplace');
      const channel = id ? MARKETPLACE_DATA[id] : null;
      if (!channel) return;

      openInfoModal({
        eyebrow: 'MARKETPLACE AVAILABILITY',
        title: channel.storeName,
        description: `${channel.note} HYDROVA is a fictional brand showcase, so no external checkout URL is linked.`,
        details: [
          'Available colors: Forest Green, Sage, Warm Cream, Terracotta, Matte Black, Brushed Steel',
          'Capacities: Compact, Everyday Medium, and Large',
          'Includes one-year illustrative product warranty',
        ],
        actionLabel: 'Explore Product Features',
        actionHref: '#products',
      });
    });
  });

  // 4. AOS scroll-reveal initialization (fade-up only, respects reduced motion)
  if (typeof window.AOS !== 'undefined') {
    window.AOS.init({
      once: true,
      duration: 600,
      easing: 'ease-out-cubic',
      offset: 48,
      disable: () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  }
});
