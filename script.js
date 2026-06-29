document.addEventListener('DOMContentLoaded', () => {
  initSmoothScroll();
  initTableFilter();
  initOrderModal();
  initContactForm();
  initSocialAlerts();
});

// smooth scroll with sticky header offset
function initSmoothScroll() {
  const header = document.querySelector('header');
  const links = document.querySelectorAll('.nav-link, .btn-contact-nav, .hero-actions a');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      
      if (targetId && targetId.startsWith('#') && targetId.length > 1) {
        e.preventDefault();
        const target = document.querySelector(targetId);
        
        if (target) {
          const offset = header.offsetHeight;
          const pos = target.offsetTop - offset;

          window.scrollTo({
            top: pos,
            behavior: 'smooth'
          });
        }
      }
    });
  });
}

// search filter for arrangements table
function initTableFilter() {
  const input = document.getElementById('tableSearch');
  const rows = document.querySelectorAll('.responsive-table tbody tr:not(.no-results-row)');
  const noResults = document.querySelector('.no-results-row');

  if (!input) return;

  input.addEventListener('input', () => {
    const val = input.value.toLowerCase().trim();
    let visibleRows = 0;

    rows.forEach(row => {
      const text = row.textContent.toLowerCase();
      
      if (text.includes(val)) {
        row.style.display = '';
        visibleRows++;
      } else {
        row.style.display = 'none';
      }
    });

    if (noResults) {
      noResults.style.display = visibleRows === 0 ? 'table-row' : 'none';
    }
  });
}

// modal details dynamic loading
function initOrderModal() {
  const modal = document.getElementById('orderModal');
  const nameEl = document.getElementById('modalArrangementName');
  const flowersEl = document.getElementById('modalFlowers');
  const occasionEl = document.getElementById('modalOccasion');
  const priceEl = document.getElementById('modalPrice');
  const imgEl = document.getElementById('modalProductImg');
  const closeBtn = document.getElementById('closeModalBtn');
  const triggerBtns = document.querySelectorAll('.btn-order-table, .gallery-link, .btn-primary');

  if (!modal) return;

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      let name = 'Bespoke Bouquet Design';
      let flowers = 'Fresh garden roses, seasonal lilies & mixed foliage';
      let occasion = 'Custom Request';
      let price = 'Starting at LKR 15,000';
      let imgSrc = 'assets/roses.png';
      
      // parse details from table row
      const row = btn.closest('tr');
      if (row) {
        name = row.cells[0].textContent.trim();
        flowers = row.cells[1].textContent.trim();
        occasion = row.cells[2].textContent.trim();
        price = row.cells[3].textContent.trim();
        
        if (name.includes('Rose')) {
          imgSrc = 'assets/roses.png';
        } else if (name.includes('Orchid')) {
          imgSrc = 'assets/orchids.png';
        } else if (name.includes('Lily') || name.includes('Lilies')) {
          imgSrc = 'assets/lilies.png';
        } else if (name.includes('Wildflower') || name.includes('Meadows') || name.includes('Bouquet')) {
          imgSrc = 'assets/bouquets.jpg';
        } else {
          imgSrc = 'assets/hero-bg.png';
        }
      } else {
        // parse details from gallery card
        const card = btn.closest('.gallery-card');
        if (card) {
          name = card.querySelector('h3').textContent.trim();
          flowers = card.querySelector('p').textContent.trim();
          
          const badge = card.querySelector('.gallery-card-badge');
          occasion = badge ? badge.textContent.trim() : 'Signature Collection';
          
          price = card.querySelector('.price-tag').textContent.replace('From ', '').trim();
          imgSrc = card.querySelector('.gallery-img-container img').getAttribute('src');
        }
      }

      nameEl.textContent = name;
      flowersEl.textContent = flowers;
      occasionEl.textContent = occasion;
      priceEl.textContent = price;
      if (imgEl) {
        imgEl.setAttribute('src', imgSrc);
        imgEl.setAttribute('alt', name);
      }

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const hideModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', hideModal);
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      hideModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      hideModal();
    }
  });
}

// contact form submission mock handler
function initContactForm() {
  const form = document.getElementById('contactForm');
  const wrapper = document.querySelector('.contact-form-wrapper');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;

    if (!name || !email || !message) return;

    wrapper.style.transition = 'opacity 0.3s ease';
    wrapper.style.opacity = '0';

    setTimeout(() => {
      wrapper.innerHTML = `
        <div style="text-align: center; padding: 2rem 0; animation: fade-in-up 0.5s ease-out;">
          <div style="font-size: 4rem; color: var(--color-gold); margin-bottom: 1.5rem;">✦</div>
          <h3 style="font-family: var(--font-title); font-size: 2rem; color: var(--color-primary-dark); margin-bottom: 1rem;">Message Sent!</h3>
          <p style="color: var(--color-text-muted); margin-bottom: 2rem;">Thank you, <strong>${name}</strong>. We will get back to you at <strong>${email}</strong> soon.</p>
          <button id="resetFormBtn" class="btn-primary" style="border: none; cursor: pointer;">Send Another Message</button>
        </div>
      `;
      wrapper.style.opacity = '1';

      document.getElementById('resetFormBtn').addEventListener('click', () => {
        location.reload();
      });
    }, 300);
  });
}

// show toast for not yet updated links
function initSocialAlerts() {
  const socialLinks = document.querySelectorAll('.social-circle');
  socialLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showNotificationToast('Social media channels are not updated yet.');
    });
  });
}

// custom bottom toast overlay
function showNotificationToast(msg) {
  let toast = document.getElementById('toastNotification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotification';
    toast.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      background: #1e392a;
      color: #fdfbf7;
      padding: 1rem 2rem;
      border-radius: 50px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.15);
      z-index: 3000;
      font-family: 'Outfit', sans-serif;
      font-weight: 500;
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.3s, transform 0.3s;
      border: 1px solid #d4af37;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
  }, 3000);
}
