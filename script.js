document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar scroll state + mobile drawer
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const hamburger = document.getElementById('hamburger');
  const mobileOverlay = document.getElementById('mobileOverlay');

  const onScroll = () => {
    navbar?.classList.toggle('is-scrolled', window.scrollY > 16);
    scrollTopBtn?.classList.toggle('visible', window.scrollY > 380);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  if (hamburger && mobileOverlay) {
    hamburger.addEventListener('click', () => {
      const open = mobileOverlay.classList.toggle('is-open');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileOverlay.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileOverlay.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  // 2. Rotating italic word in hero
  const words = ['AI Video Ads', 'Reels & UGC', 'Meta Ad Systems', 'Shopify Stores', 'AI Automation'];
  const wordEl = document.getElementById('rotatingWord');
  let wordIdx = 0;
  if (wordEl) {
    setInterval(() => {
      wordEl.classList.add('is-out');
      setTimeout(() => {
        wordIdx = (wordIdx + 1) % words.length;
        wordEl.textContent = words[wordIdx];
        wordEl.classList.remove('is-out');
      }, 260);
    }, 2800);
  }

  // 3. Orbiting Devicon rings (identical visual geometry to Infinite Club)
  const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';
  const outerIcons = [
    'react/react-original.svg',
    'javascript/javascript-original.svg',
    'php/php-original.svg',
    'nodejs/nodejs-original.svg',
    'threejs/threejs-original.svg',
    'firebase/firebase-plain.svg',
  ];
  const innerIcons = [
    'html5/html5-original.svg',
    'css3/css3-original.svg',
    'wordpress/wordpress-plain.svg',
    'flutter/flutter-original.svg',
  ];

  const fillOrbit = (id, icons) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = icons.map((src, i) => `
      <span class="orbit__slot" style="--a:${(360 / icons.length) * i}deg">
        <span class="orbit__chip"><img src="${DEVICON}/${src}" alt="" loading="lazy"></span>
      </span>
    `).join('');
  };
  fillOrbit('orbitOuter', outerIcons);
  fillOrbit('orbitInner', innerIcons);

  // 4. Angled marquee bands
  const bandWords = ['AI Video Ads', 'UGC Videos', 'Retention Reels', 'Meta Advantage+', '3-Second Hooks', 'WhatsApp AI Bots', 'Shopify & 3D Web', '72h Turnaround'];
  const sparkle = '<svg width="18" height="18" viewBox="0 0 24 24" class="sparkle" aria-hidden="true"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor"/></svg>';
  const fillBand = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const setHtml = `<div class="band__set">${bandWords.map((w) => `<span>${w}${sparkle}</span>`).join('')}</div>`;
    el.innerHTML = setHtml + setHtml;
  };
  fillBand('bandLime');
  fillBand('bandBlue');

  // 5. Colourful tech strip
  const techList = [
    ['react/react-original.svg', 'React', '#61dafb'],
    ['nodejs/nodejs-original.svg', 'Node.js', '#5fa04e'],
    ['javascript/javascript-original.svg', 'JavaScript', '#f7df1e'],
    ['threejs/threejs-original.svg', 'Three.js', '#111827'],
    ['wordpress/wordpress-plain.svg', 'WordPress', '#21759b'],
    ['php/php-original.svg', 'PHP', '#777bb4'],
    ['tailwindcss/tailwindcss-original.svg', 'Tailwind', '#38bdf8'],
    ['flutter/flutter-original.svg', 'Flutter', '#02569b'],
  ];
  const techRow = document.getElementById('techRow');
  if (techRow) {
    techRow.innerHTML = techList.map(([src, name, color]) => `
      <li style="--c:${color}"><img src="${DEVICON}/${src}" alt="" loading="lazy"><span>${name}</span></li>
    `).join('');
  }

  // 6. Dual-row client testimonials marquee
  const reviews1 = [
    ['Rajesh M.', 'Mera Bageecha', 5, 'Got our WooCommerce store done in like 10 days. Clean design, fast loading, and he even helped set up the payment gateway.'],
    ['Deepak S.', 'PupHub Store', 4, 'Solid Shopify work. Had to go back and forth on a few design things but he was patient and got it right.'],
    ['Vikram Sharma', 'RevoMusic', 5, 'We needed a music distribution platform and honestly did not think a freelancer could pull it off. Nishant proved us wrong.'],
    ['Anita D.', 'Jewellery Business', 5, 'Very professional guy. Does what he says, delivers on time.'],
    ['Manish Tiwari', 'Digital Agency, Delhi', 4, 'Our old website was embarrassing honestly. Nishant redesigned everything and now we actually get leads from it.'],
    ['Priya P.', 'Skill Rise Digital', 5, 'Quick turnaround and clean code. Would recommend.'],
    ['Arun Kapoor', 'Fashion Brand, Mumbai', 5, 'He redesigned our e-commerce store and sales genuinely went up. He thinks about what converts.'],
    ['Rahul Verma', 'Web Agency, Pune', 5, 'We use Nishant for white-label projects. Code quality is solid and clients never complain.'],
  ];
  const reviews2 = [
    ['Amit Jain', 'DiamondDesk', 5, 'Built our diamond sourcing portal with filtering and admin panel. Handles thousands of products without lag.'],
    ['Rohit Agarwal', 'E-Commerce Brand', 5, 'Set up payment gateways, shipping and inventory. Even during our Diwali sale spike, nothing crashed.'],
    ['Pooja Rawat', 'Fitness Studio', 5, 'Always responds fast and gives smart UX suggestions instead of just nodding yes.'],
    ['Kavita S.', 'Skill Rise Digital', 5, 'Complex EdTech requirements — course management, dashboards, payments — delivered cleanly on schedule.'],
    ['Arjun Reddy', 'Restaurant, Hyderabad', 5, 'From scratch to live in 2 weeks flat. Online orders and table bookings working seamlessly.'],
    ['Sameer Khan', 'Marketing Agency, Noida', 5, 'Rebuilt our site and PageSpeed went from 34 to 98. Referrals went up right after.'],
    ['Nitin Saxena', 'SaaS Company', 4, 'The AI chatbot he integrated saves us hours every week on support queries.'],
    ['Ritu Sharma', 'Boutique Owner, Indore', 4, 'Great quality and fast turnarounds. Rare combo to find.'],
  ];

  const renderReviewCards = (items) => {
    const cards = items.map(([name, role, stars, text]) => `
      <figure class="review">
        <div class="review__stars">${'★'.repeat(stars)}${'☆'.repeat(5 - stars)}</div>
        <blockquote>“${text}”</blockquote>
        <figcaption>
          <span class="quote__avatar">${name.charAt(0)}</span>
          <span><strong>${name}</strong><em>${role}</em></span>
        </figcaption>
      </figure>
    `).join('');
    return cards + cards;
  };
  const r1 = document.getElementById('reviewsRow1');
  const r2 = document.getElementById('reviewsRow2');
  if (r1) r1.innerHTML = renderReviewCards(reviews1);
  if (r2) r2.innerHTML = renderReviewCards(reviews2);

  // 7. Contact form -> opens Gmail draft cleanly
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name')?.value.trim() || '';
    const email = document.getElementById('email')?.value.trim() || '';
    const subject = document.getElementById('subject')?.value.trim() || `Project Inquiry from ${name}`;
    const message = document.getElementById('message')?.value.trim() || '';
    const body = `Hi Nishant,\n\n${message}\n\nFrom: ${name} (${email})`;
    const url = `https://mail.google.com/mail/?view=cm&to=infiniteclub14@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    form.reset();
  });
});
