/* =========================================================
   LEGEND® SNEAKERS — PRO MAX MOTION & E-COMMERCE ENGINE
   ========================================================= */
(() => {
  'use strict';

  // ---------------------------------------------------------
  // 1. PRODUCT CATALOG (ALL PRICES STRICTLY 450,000 - 800,000 VND)
  // ---------------------------------------------------------
  const PRODUCTS = [
    {
      id: 'lg-velocity-01',
      sku: 'LG-RUN-01',
      name: 'LEGEND Velocity Black Runner',
      category: 'running',
      categoryLabel: 'Chạy bộ / Tập luyện',
      color: 'black',
      colorLabel: 'Đen Onyx / Trắng',
      price: 690000,
      oldPrice: 780000,
      rating: 4.9,
      sold: 428,
      badge: 'BÁN CHẠY #1',
      image: 'assets/shoe-runner-black.jpg',
      quote: 'MOVE FORWARD WITH LEGEND',
      sizes: [38, 39, 40, 41, 42, 43, 44],
      allSizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
      desc: 'Thiết kế lưới 3D thoáng khí tối đa kết hợp đế giữa EVA đàn hồi kép siêu nhẹ, lý tưởng cho chạy bộ 5–15km và tập gym cường độ cao.',
      specs: [
        { k: 'Trọng lượng', v: '258g / chiếc' },
        { k: 'Chất liệu', v: 'Air-Mesh 3D' },
        { k: 'Đế ngoài', v: 'Cao su chống trượt' },
        { k: 'Bảo hành', v: '12 tháng keo đế' }
      ]
    },
    {
      id: 'lg-court-02',
      sku: 'LG-CRT-02',
      name: 'LEGEND Urban Court Low',
      category: 'court',
      categoryLabel: 'Court / Lifestyle',
      color: 'white',
      colorLabel: 'Trắng Sứ / Xám Bạc',
      price: 550000,
      oldPrice: 650000,
      rating: 4.8,
      sold: 365,
      badge: 'MỚI 2026',
      image: 'assets/shoe-court-white.jpg',
      quote: 'MINIMAL COURT PRECISION',
      sizes: [36, 37, 38, 39, 40, 41, 42, 43],
      allSizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
      desc: 'Phom giày court cổ thấp thanh lịch phối da tổng hợp mịn và mảng da lộn xám bạc (#BBBBBB), dễ dàng phối đồ đi học, đi làm hay dạo phố.',
      specs: [
        { k: 'Trọng lượng', v: '310g / chiếc' },
        { k: 'Chất liệu', v: 'Microfiber + Suede' },
        { k: 'Đế khâu', v: 'Full-stitch Cupsole' },
        { k: 'Form dáng', v: 'Chuẩn chân Việt' }
      ]
    },
    {
      id: 'lg-apex-03',
      sku: 'LG-HGH-03',
      name: 'LEGEND Apex High Panda',
      category: 'hightop',
      categoryLabel: 'Cổ cao / Bóng rổ',
      color: 'black',
      colorLabel: 'Đen / Trắng Panda',
      price: 790000,
      oldPrice: 800000,
      rating: 5.0,
      sold: 289,
      badge: 'LIMITED DROP',
      image: 'assets/shoe-hightop-panda.jpg',
      quote: 'STEP UP YOUR STYLE',
      sizes: [39, 40, 41, 42, 43, 44],
      allSizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
      desc: 'Phiên bản cổ cao ấn tượng với quai dán cố định cổ chân đặc trưng, phối màu Panda tương phản mạnh mẽ chuẩn streetwear cao cấp.',
      specs: [
        { k: 'Cổ giày', v: 'High-Top + Ankle Strap' },
        { k: 'Chất liệu', v: 'Da PU cao cấp' },
        { k: 'Độ bám', v: 'Vân tròn đa hướng' },
        { k: 'Bảo hành', v: '12 tháng keo đế' }
      ]
    },
    {
      id: 'lg-heritage-04',
      sku: 'LG-RET-04',
      name: 'LEGEND Heritage Gum Low',
      category: 'retro',
      categoryLabel: 'Retro Gum',
      color: 'cream',
      colorLabel: 'Kem Alabaster / Đế Gum',
      price: 490000,
      oldPrice: 590000,
      rating: 4.9,
      sold: 512,
      badge: 'GIÁ TỐT',
      image: 'assets/shoe-retro-cream.jpg',
      quote: 'YOUR STYLE OUR LEGEND',
      sizes: [36, 37, 38, 39, 40, 41, 42],
      allSizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
      desc: 'Cảm hứng retro tối giản với mũi da lộn màu be trung tính và đế gum cao su bám đường cổ điển, cực kỳ êm ái khi mang cả ngày.',
      specs: [
        { k: 'Trọng lượng', v: '285g / chiếc' },
        { k: 'Đế ngoài', v: 'Gum Rubber Cổ Điển' },
        { k: 'Lót trong', v: 'Ortholite thoáng khí' },
        { k: 'Phù hợp', v: 'Nam & Nữ (Unisex)' }
      ]
    },
    {
      id: 'lg-sprint-05',
      sku: 'LG-RUN-05',
      name: 'LEGEND Core Sprint Essential',
      category: 'running',
      categoryLabel: 'Chạy bộ / Tập luyện',
      color: 'charcoal',
      colorLabel: 'Xám Chì (#333) / Đen',
      price: 450000,
      oldPrice: null,
      rating: 4.7,
      sold: 610,
      badge: 'KHỞI ĐIỂM 450K',
      image: 'assets/shoe-runner-black.jpg',
      quote: 'LIGHTWEIGHT DAILY RUNNER',
      sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
      allSizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
      desc: 'Mẫu giày thể thao quốc dân ở mức giá 450.000₫, tối ưu sự gọn nhẹ cho chạy bộ nhẹ nhàng, đi bộ hàng ngày và tập thể dục.',
      specs: [
        { k: 'Trọng lượng', v: '245g / chiếc' },
        { k: 'Giá niêm yết', v: '450.000₫' },
        { k: 'Độ thoáng', v: '5 / 5 Sao' },
        { k: 'Bảo hành', v: '12 tháng keo đế' }
      ]
    },
    {
      id: 'lg-monolith-06',
      sku: 'LG-CRT-06',
      name: 'LEGEND Monolith Court Pro',
      category: 'court',
      categoryLabel: 'Court / Lifestyle',
      color: 'charcoal',
      colorLabel: 'Xám Bạc / Trắng #EEE',
      price: 650000,
      oldPrice: 740000,
      rating: 4.8,
      sold: 204,
      badge: 'PHỐI ĐỒ SANG',
      image: 'assets/shoe-court-white.jpg',
      quote: 'ARCHITECTURAL MONOCHROME',
      sizes: [37, 38, 39, 40, 41, 42, 43, 44],
      allSizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
      desc: 'Nâng cấp lớp đệm gót dày dặn hơn cùng lót chống sốc kép, giữ phom cứng cáp suốt nhiều năm sử dụng.',
      specs: [
        { k: 'Độ dày đế', v: '3.2 cm tôn dáng' },
        { k: 'Chất liệu', v: 'Da tổng hợp chống nhăn' },
        { k: 'Lót giày', v: 'Memory Foam' },
        { k: 'Bảo hành', v: '12 tháng keo đế' }
      ]
    },
    {
      id: 'lg-titan-07',
      sku: 'LG-HGH-07',
      name: 'LEGEND Titan High Edition',
      category: 'hightop',
      categoryLabel: 'Cổ cao / Bóng rổ',
      color: 'black',
      colorLabel: 'Đen / Trắng Titanium',
      price: 800000,
      oldPrice: null,
      rating: 5.0,
      sold: 178,
      badge: 'FLAGSHIP 800K',
      image: 'assets/shoe-hightop-panda.jpg',
      quote: 'PEAK PERFORMANCE & LUXURY',
      sizes: [40, 41, 42, 43, 44],
      allSizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
      desc: 'Phiên bản cao cấp nhất trong dải giá 800.000₫ với đường khâu đôi gia cố, cổ đệm êm dày và độ bám sân bóng rổ chuyên nghiệp.',
      specs: [
        { k: 'Phân khúc', v: 'Flagship Series' },
        { k: 'Đệm gót', v: 'Dual-Shock EVA' },
        { k: 'Khóa cổ', v: 'Velcro Strap Pro' },
        { k: 'Phụ kiện', v: 'Kèm 2 cặp dây' }
      ]
    },
    {
      id: 'lg-minimal-08',
      sku: 'LG-RET-08',
      name: 'LEGEND Alabaster Retro 80s',
      category: 'retro',
      categoryLabel: 'Retro Gum',
      color: 'cream',
      colorLabel: 'Trắng Kem #EEE / Gum',
      price: 590000,
      oldPrice: 680000,
      rating: 4.9,
      sold: 318,
      badge: 'UNISEX HOT',
      image: 'assets/shoe-retro-cream.jpg',
      quote: 'TIMELESS STREET CLASSIC',
      sizes: [36, 37, 38, 39, 40, 41, 42, 43],
      allSizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
      desc: 'Sắc trắng kem tinh tế hòa quyện cùng đế gum chống mài mòn, lựa chọn hàng đầu cho các cặp đôi yêu thích sự tối giản sang trọng.',
      specs: [
        { k: 'Phong cách', v: 'Retro Minimalist' },
        { k: 'Chất liệu', v: 'Canvas + Da lộn' },
        { k: 'Đế ngoài', v: 'Đế Gum rãnh sâu' },
        { k: 'Bảo hành', v: '12 tháng keo đế' }
      ]
    }
  ];

  const HERO_MODELS = [
    {
      isStore: true,
      image: 'assets/store-danang.jpg',
      name: 'LEGEND® FLAGSHIP STORE ĐÀ NẴNG',
      priceText: '450K — 800K',
      subText: 'SNEAKERS • STREETWEAR • LIFESTYLE — Mở cửa 08:30 – 21:30',
      tag: 'SHOWROOM // 28 PHAN ĐĂNG LƯU',
      chip1: '28 PHAN ĐĂNG LƯU',
      chip2: '0395 964 754'
    },
    { product: PRODUCTS[0], tag: 'RUNNER SERIES // 01', chip1: '258G SIÊU NHẸ', chip2: 'ĐỆM EVA KÉP' },
    { product: PRODUCTS[1], tag: 'COURT SERIES // 02', chip1: 'DA MICROFIBER', chip2: 'ĐẾ KHÂU BỀN BỈ' },
    { product: PRODUCTS[2], tag: 'HIGH-TOP SERIES // 03', chip1: 'QUAI ANKLE LOCK', chip2: 'PHỐI PANDA' },
    { product: PRODUCTS[3], tag: 'HERITAGE SERIES // 04', chip1: 'ĐẾ GUM CỔ ĐIỂN', chip2: 'LÓT ORTHOLITE' }
  ];

  // ---------------------------------------------------------
  // 2. APPLICATION STATE
  // ---------------------------------------------------------
  const state = {
    category: 'all',
    maxPrice: 800000,
    size: null,
    color: 'all',
    sort: 'featured',
    heroIndex: 0,
    wishlist: new Set(JSON.parse(localStorage.getItem('legend_wishlist') || '[]')),
    cart: JSON.parse(localStorage.getItem('legend_cart') || '[]'),
    promoApplied: false,
    modalProduct: null,
    modalSelectedSize: null
  };

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const formatVND = (amount) => `${amount.toLocaleString('vi-VN')}₫`;

  const saveStorage = () => {
    localStorage.setItem('legend_wishlist', JSON.stringify([...state.wishlist]));
    localStorage.setItem('legend_cart', JSON.stringify(state.cart));
  };

  let toastTimer = null;
  const showToast = (msg) => {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  };

  // ---------------------------------------------------------
  // 3. CUSTOM LUXURY CURSOR + HERO PARTICLE CANVAS
  // ---------------------------------------------------------
  const initCustomCursor = () => {
    if (prefersReduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    const label = document.getElementById('cursorLabel');
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    });

    const tickCursor = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(tickCursor);
    };
    requestAnimationFrame(tickCursor);

    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target) {
        label.textContent = target.dataset.cursor;
        ring.classList.add('is-expanded');
      } else {
        ring.classList.remove('is-expanded');
      }
    });
  };

  const initHeroParticles = () => {
    const canvas = document.getElementById('heroParticles');
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    const mouse = { x: -999, y: -999 };

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      const count = Math.min(55, Math.max(22, Math.floor(width / 26)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 0.6,
        alpha: Math.random() * 0.45 + 0.15
      }));
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.parentElement?.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 37, 42, ${p.alpha * 0.55})`;
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(51, 51, 51, ${(1 - dist / 110) * 0.14})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        // Subtle mouse link
        const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (mDist < 140) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(34, 37, 42, ${(1 - mDist / 140) * 0.25})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }
      requestAnimationFrame(render);
    };
    requestAnimationFrame(render);
  };

  // ---------------------------------------------------------
  // 4. PRELOADER (TOP LEGEND LOGO + ORBITAL 1%-100% + CLICK TO ENTER)
  // ---------------------------------------------------------
  const initPreloader = () => {
    const preloader = document.getElementById('preloader');
    const countEl = document.getElementById('preloaderCount');
    const barEl = document.getElementById('preloaderBar');
    const orbitEl = document.getElementById('orbitProgress');
    const statusEl = document.getElementById('preloaderStatus');
    const enterBtn = document.getElementById('enterSiteBtn');
    const enterBtnText = document.getElementById('enterBtnText');
    const skipBtn = document.getElementById('skipPreloader');

    if (!preloader) return;

    const circumference = 2 * Math.PI * 80; // r = 80 -> 502.65
    let entered = false;

    const enterExperience = () => {
      if (entered) return;
      entered = true;
      document.body.classList.remove('is-loading');

      if (window.gsap && !prefersReduced) {
        const tl = gsap.timeline({
          onComplete: () => {
            preloader.classList.add('is-hidden');
            initHeroAndScrollMotion();
          }
        });
        tl.to('.preloader-inner', { opacity: 0, scale: 1.06, duration: 0.35, ease: 'power3.in' })
          .to('.preloader-spotlight, .preloader-grid', { opacity: 0, duration: 0.25 }, '<')
          .to('.preloader-curtain--top', { yPercent: -100, duration: 0.85, ease: 'expo.inOut' }, '-=0.12')
          .to('.preloader-curtain--bottom', { yPercent: 100, duration: 0.85, ease: 'expo.inOut' }, '<');
      } else {
        preloader.classList.add('is-hidden');
        initHeroAndScrollMotion();
      }
    };

    if (prefersReduced) {
      countEl.textContent = '100';
      barEl.style.width = '100%';
      orbitEl.style.strokeDashoffset = '0';
      enterExperience();
      return;
    }

    skipBtn?.addEventListener('click', enterExperience);
    enterBtn?.addEventListener('click', () => {
      if (!enterBtn.disabled) enterExperience();
    });

    // Keyboard shortcut (Enter / Space) once 100% ready
    const keyEnter = (e) => {
      if (!entered && !enterBtn.disabled && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        window.removeEventListener('keydown', keyEnter);
        enterExperience();
      }
    };
    window.addEventListener('keydown', keyEnter);

    let progress = 1;
    const statusMessages = [
      { at: 1, text: 'KHỞI TẠO HỆ THỐNG LEGEND®' },
      { at: 28, text: 'NẠP BỘ SƯU TẬP 450K – 800K' },
      { at: 60, text: 'KÍCH HOẠT HIỆU ỨNG GSAP & 3D' },
      { at: 90, text: 'HOÀN TẤT PHONG CÁCH MONOCHROME' },
      { at: 100, text: '100% SẴN SÀNG — CHẠM ĐỂ BẮT ĐẦU' }
    ];

    const stepInterval = setInterval(() => {
      if (entered) {
        clearInterval(stepInterval);
        return;
      }

      const step = progress < 65 ? Math.floor(Math.random() * 3) + 2 : Math.floor(Math.random() * 2) + 1;
      progress = Math.min(100, progress + step);

      countEl.textContent = String(progress);
      barEl.style.width = `${progress}%`;
      orbitEl.style.strokeDashoffset = String(circumference * (1 - progress / 100));

      for (let i = statusMessages.length - 1; i >= 0; i--) {
        if (progress >= statusMessages[i].at) {
          statusEl.textContent = statusMessages[i].text;
          break;
        }
      }

      if (progress >= 100) {
        clearInterval(stepInterval);
        enterBtn.disabled = false;
        enterBtn.classList.add('is-ready');
        enterBtnText.textContent = 'BẤM VÀO WEB LEGEND®';
        skipBtn.textContent = 'Hoặc nhấn phím Enter để vào';
      }
    }, 32);
  };

  // ---------------------------------------------------------
  // 5. GSAP CHOREOGRAPHY (MASK REVEAL + SCRUB + COUNTERS)
  // ---------------------------------------------------------
  const initHeroAndScrollMotion = () => {
    if (!window.gsap || prefersReduced) return;

    if (window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Hero masked line kinetic slide-up
    gsap.from('.hero-line-inner', {
      yPercent: 115,
      skewY: 4,
      duration: 0.9,
      stagger: 0.12,
      ease: 'expo.out',
      clearProps: 'transform'
    });

    gsap.from('.reveal-hero', {
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.09,
      ease: 'expo.out',
      delay: 0.15,
      clearProps: 'transform,opacity'
    });

    // Scroll reveals
    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 30,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      });
    });

    // Stagger groups (trust cards, palette cards, reviews)
    gsap.utils.toArray('.stagger-group').forEach((group) => {
      const items = group.querySelectorAll('.stagger-item');
      gsap.from(items, {
        y: 28,
        opacity: 0,
        scale: 0.96,
        duration: 0.65,
        stagger: 0.09,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true
        }
      });
    });

    // Subtle parallax on feature images
    gsap.utils.toArray('.parallax-img').forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.08, yPercent: -4 },
        {
          scale: 1.02,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: img.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    });

    // Animated stat counters (258g, +38%)
    gsap.utils.toArray('.count-num').forEach((numEl) => {
      const target = Number(numEl.dataset.target || 0);
      const prefix = numEl.dataset.prefix || '';
      const suffix = numEl.dataset.suffix || '';
      const obj = { val: 0 };

      gsap.to(obj, {
        val: target,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: numEl,
          start: 'top 90%',
          once: true
        },
        onUpdate: () => {
          numEl.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
        }
      });
    });

    // Scroll velocity skew on marquee
    const marqueeTrack = document.getElementById('marqueeTrack');
    if (marqueeTrack && window.ScrollTrigger) {
      ScrollTrigger.create({
        onUpdate: (self) => {
          const v = Math.max(-10, Math.min(10, self.getVelocity() / 220));
          gsap.to(marqueeTrack, { skewX: v, duration: 0.25, overwrite: true });
        }
      });
    }

    // Magnetic button effect
    if (window.matchMedia('(hover: hover)').matches) {
      document.querySelectorAll('.magnetic-btn').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
          const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
          gsap.to(btn, { x: dx, y: dy, duration: 0.25, ease: 'power2.out' });
        });
        btn.addEventListener('mouseleave', () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.45)' });
        });
      });

      const heroCard = document.querySelector('[data-tilt]');
      if (heroCard) {
        heroCard.addEventListener('mousemove', (e) => {
          const r = heroCard.getBoundingClientRect();
          const rx = ((e.clientY - r.top) / r.height - 0.5) * -9;
          const ry = ((e.clientX - r.left) / r.width - 0.5) * 11;
          heroCard.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        });
        heroCard.addEventListener('mouseleave', () => {
          heroCard.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg)';
        });
      }
    }
  };

  // ---------------------------------------------------------
  // 6. HERO PRODUCT SWITCHER (WITH AUTO-CYCLE)
  // ---------------------------------------------------------
  let heroAutoTimer = null;

  const setHeroModel = (index) => {
    const item = HERO_MODELS[index];
    if (!item) return;
    state.heroIndex = index;

    const imgEl = document.getElementById('heroMainImg');
    const tagEl = document.getElementById('heroModelTag');
    const priceEl = document.getElementById('heroModelPrice');
    const nameEl = document.getElementById('heroModelName');
    const quoteEl = document.getElementById('heroModelQuote');
    const chips = document.querySelectorAll('.hero-floating-chip');

    const imgSrc = item.isStore ? item.image : item.product.image;
    const imgAlt = item.isStore ? item.name : item.product.name;

    if (window.gsap && !prefersReduced) {
      gsap.fromTo(
        imgEl,
        { opacity: 0.2, scale: 0.94, x: 18 },
        {
          opacity: 1,
          scale: 1.02,
          x: 0,
          duration: 0.48,
          ease: 'expo.out',
          onStart: () => {
            imgEl.src = imgSrc;
            imgEl.alt = imgAlt;
          }
        }
      );
    } else {
      imgEl.src = imgSrc;
      imgEl.alt = imgAlt;
    }

    tagEl.textContent = item.tag;
    priceEl.textContent = item.isStore ? item.priceText : formatVND(item.product.price);
    nameEl.textContent = item.isStore ? item.name : item.product.name.toUpperCase();
    quoteEl.textContent = item.isStore ? item.subText : `${item.product.quote} • ${item.product.specs[0].v}`;
    if (chips[0]) chips[0].textContent = item.chip1;
    if (chips[1]) chips[1].textContent = item.chip2;

    document.querySelectorAll('.switcher-btn').forEach((btn, i) => {
      const active = i === index;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  };

  const startHeroAutoRotate = () => {
    if (prefersReduced) return;
    clearInterval(heroAutoTimer);
    heroAutoTimer = setInterval(() => {
      setHeroModel((state.heroIndex + 1) % HERO_MODELS.length);
    }, 6000);
  };

  // ---------------------------------------------------------
  // 7. CATALOG FILTERING & RENDERING
  // ---------------------------------------------------------
  const getFilteredProducts = () => {
    let list = PRODUCTS.filter((p) => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (p.price > state.maxPrice) return false;
      if (state.size !== null && !p.sizes.includes(state.size)) return false;
      if (state.color !== 'all' && p.color !== state.color) return false;
      return true;
    });

    if (state.sort === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sort === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating || b.sold - a.sold);
    }
    return list;
  };

  const renderProducts = () => {
    const grid = document.getElementById('productGrid');
    const empty = document.getElementById('emptyState');
    const countEl = document.getElementById('resultCount');
    const list = getFilteredProducts();

    countEl.textContent = String(list.length);

    if (list.length === 0) {
      grid.innerHTML = '';
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = list
      .map((p) => {
        const liked = state.wishlist.has(p.id);
        return `
          <article class="product-card" data-id="${p.id}">
            <div class="product-card-media" data-open-product="${p.id}" data-cursor="XEM">
              <img src="${p.image}" alt="${p.name}" loading="lazy" />
              <span class="product-badge-top">${p.badge}</span>
              <button type="button" class="wishlist-card-btn ${liked ? 'is-liked' : ''}" data-toggle-wish="${p.id}" aria-label="${liked ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'} ${p.name}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="${liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M12 21s-7-4.35-9.33-8.5C.67 8.95 2.74 4.5 7 4.5c2.13 0 3.74 1.15 5 2.65C13.26 5.65 14.87 4.5 17 4.5c4.26 0 6.33 4.45 4.33 8C19 16.65 12 21 12 21z"/>
                </svg>
              </button>
            </div>
            <div class="product-card-body">
              <div class="product-cat-row">
                <span>${p.categoryLabel}</span>
                <span>★ ${p.rating.toFixed(1)}</span>
              </div>
              <h3 class="product-title" data-open-product="${p.id}">${p.name}</h3>
              <div class="product-sizes-preview">Size còn: ${p.sizes.join(' • ')}</div>
              <div class="product-price-row">
                <span class="product-price">${formatVND(p.price)}</span>
                ${p.oldPrice ? `<span class="product-old-price">${formatVND(p.oldPrice)}</span>` : ''}
              </div>
              <div class="product-card-actions">
                <button type="button" class="btn btn-primary btn-sm" data-open-product="${p.id}">Chọn Size &amp; Mua</button>
                <button type="button" class="btn btn-outline btn-sm" data-quick-add="${p.id}" aria-label="Thêm nhanh ${p.name} vào giỏ">+ Giỏ</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    if (window.gsap && !prefersReduced) {
      gsap.from('#productGrid .product-card', {
        opacity: 0,
        y: 18,
        scale: 0.97,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });
    }
  };

  // ---------------------------------------------------------
  // 8. PRODUCT DETAIL MODAL
  // ---------------------------------------------------------
  const openProductModal = (productId) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.modalProduct = product;
    state.modalSelectedSize = product.sizes.includes(40) ? 40 : product.sizes[0];

    document.getElementById('modalImg').src = product.image;
    document.getElementById('modalImg').alt = product.name;
    document.getElementById('modalCategoryBadge').textContent = product.categoryLabel;
    document.getElementById('modalSkuBadge').textContent = product.sku;
    document.getElementById('modalRating').textContent = `★★★★★ ${product.rating.toFixed(1)}`;
    document.getElementById('modalSold').textContent = `Đã bán ${product.sold}+ đôi`;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalPrice').textContent = formatVND(product.price);
    document.getElementById('modalOldPrice').textContent = product.oldPrice ? formatVND(product.oldPrice) : '';
    document.getElementById('modalDesc').textContent = product.desc;

    document.getElementById('modalSpecs').innerHTML = product.specs
      .map((s) => `<div class="spec-pill"><b>${s.k}</b><span>${s.v}</span></div>`)
      .join('');

    renderModalSizes();
    document.getElementById('inlineSizeGuide').hidden = true;
    document.getElementById('productModal').hidden = false;
  };

  const renderModalSizes = () => {
    const product = state.modalProduct;
    if (!product) return;
    document.getElementById('modalSelectedSizeLabel').textContent = `EU ${state.modalSelectedSize}`;
    const sizeGrid = document.getElementById('modalSizeGrid');
    sizeGrid.innerHTML = product.allSizes
      .map((sz) => {
        const available = product.sizes.includes(sz);
        const selected = sz === state.modalSelectedSize;
        return `<button type="button" class="modal-size-btn ${selected ? 'is-selected' : ''}" data-pick-size="${sz}" ${available ? '' : 'disabled'}>${sz}</button>`;
      })
      .join('');
  };

  // ---------------------------------------------------------
  // 9. CART & CHECKOUT DRAWER
  // ---------------------------------------------------------
  const updateHeaderBadges = () => {
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cartBadge').textContent = String(totalQty);
    document.getElementById('wishlistBadge').textContent = String(state.wishlist.size);
  };

  const addToCart = (product, size, openDrawerAfter = true) => {
    const chosenSize = size || (product.sizes.includes(40) ? 40 : product.sizes[0]);
    const existing = state.cart.find((c) => c.id === product.id && c.size === chosenSize);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        colorLabel: product.colorLabel,
        size: chosenSize,
        qty: 1
      });
    }
    saveStorage();
    updateHeaderBadges();
    renderCartDrawer();

    const cartBtn = document.getElementById('openCartBtn');
    cartBtn?.classList.remove('is-bouncing');
    void cartBtn?.offsetWidth;
    cartBtn?.classList.add('is-bouncing');

    showToast(`Đã thêm ${product.name} (Size ${chosenSize}) vào giỏ hàng`);
    if (openDrawerAfter) openCartDrawer();
  };

  const renderCartDrawer = () => {
    const container = document.getElementById('cartItemsContainer');
    const checkoutForm = document.getElementById('checkoutForm');
    const countLabel = document.getElementById('drawerItemCount');
    const freeshipText = document.getElementById('freeshipText');
    const freeshipFill = document.getElementById('freeshipFill');

    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    countLabel.textContent = `${totalQty} SẢN PHẨM`;

    const threshold = 500000;
    const pct = Math.min(100, Math.round((subtotal / threshold) * 100));
    freeshipFill.style.width = `${pct}%`;

    if (subtotal === 0) {
      freeshipText.innerHTML = 'Thêm <strong>500.000₫</strong> để được miễn phí vận chuyển toàn quốc';
    } else if (subtotal < threshold) {
      freeshipText.innerHTML = `Mua thêm <strong>${formatVND(threshold - subtotal)}</strong> để được <strong>Freeship</strong>`;
    } else {
      freeshipText.innerHTML = 'Chúc mừng! Đơn hàng của bạn đã được <strong>FREESHIP TOÀN QUỐC</strong>';
    }

    if (state.cart.length === 0) {
      checkoutForm.hidden = true;
      container.innerHTML = `
        <div class="cart-empty">
          <p>Giỏ hàng của bạn đang trống.</p>
          <p style="font-size:0.85rem">Khám phá các mẫu giày LEGEND® giá từ 450.000₫ – 800.000₫ ngay hôm nay.</p>
        </div>
      `;
      return;
    }

    checkoutForm.hidden = false;
    container.innerHTML = state.cart
      .map(
        (item, idx) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div>
            <div class="cart-item-top">
              <span class="cart-item-title">${item.name}</span>
              <button type="button" class="cart-remove-btn" data-remove-cart="${idx}">Xóa</button>
            </div>
            <div class="cart-item-meta">Size EU ${item.size} • ${item.colorLabel}</div>
            <div class="cart-item-bottom">
              <div class="qty-box">
                <button type="button" data-qty-delta="-1" data-idx="${idx}" aria-label="Giảm số lượng">-</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-delta="1" data-idx="${idx}" aria-label="Tăng số lượng">+</button>
              </div>
              <strong>${formatVND(item.price * item.qty)}</strong>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    const shipping = subtotal >= threshold ? 0 : 30000;
    const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
    const total = Math.max(0, subtotal + shipping - discount);

    document.getElementById('subtotalText').textContent = formatVND(subtotal);
    document.getElementById('shippingText').textContent = shipping === 0 ? 'Miễn phí' : formatVND(shipping);
    document.getElementById('discountRow').hidden = !state.promoApplied;
    document.getElementById('discountText').textContent = `-${formatVND(discount)}`;
    document.getElementById('totalText').textContent = formatVND(total);
  };

  const openCartDrawer = () => {
    renderCartDrawer();
    document.getElementById('cartDrawerBackdrop').hidden = false;
    document.getElementById('cartDrawer').hidden = false;
  };

  const closeCartDrawer = () => {
    document.getElementById('cartDrawerBackdrop').hidden = true;
    document.getElementById('cartDrawer').hidden = true;
  };

  // ---------------------------------------------------------
  // 10. SEARCH OVERLAY
  // ---------------------------------------------------------
  const renderSearchResults = (query) => {
    const box = document.getElementById('searchResults');
    const q = query.trim().toLowerCase();
    const matches = q
      ? PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q) ||
            p.sku.toLowerCase().includes(q) ||
            String(p.price).includes(q)
        )
      : PRODUCTS.slice(0, 4);

    if (matches.length === 0) {
      box.innerHTML = '<p style="color:#595959;font-size:0.9rem;">Không có kết quả phù hợp.</p>';
      return;
    }

    box.innerHTML = matches
      .map(
        (p) => `
        <button type="button" class="search-result-item" data-search-pick="${p.id}">
          <img src="${p.image}" alt="${p.name}" />
          <div style="flex:1">
            <strong style="display:block;font-size:0.92rem">${p.name}</strong>
            <span style="font-size:0.78rem;color:#595959">${p.categoryLabel} • Size ${p.sizes[0]}–${p.sizes[p.sizes.length - 1]}</span>
          </div>
          <strong style="font-family:var(--font-mono)">${formatVND(p.price)}</strong>
        </button>
      `
      )
      .join('');
  };

  // ---------------------------------------------------------
  // 11. EVENT WIRING
  // ---------------------------------------------------------
  const bindEvents = () => {
    // Scroll Progress + Sticky Header
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      document.getElementById('siteHeader').classList.toggle('is-scrolled', scrolled > 24);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (scrolled / maxScroll) * 100) : 0;
      document.getElementById('scrollProgress').style.width = `${pct}%`;
    });

    // Mobile menu
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    mobileBtn?.addEventListener('click', () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    mobileNav?.addEventListener('click', (e) => {
      if (e.target.matches('a')) {
        mobileNav.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Hero Switcher
    const heroStage = document.querySelector('.hero-stage');
    heroStage?.addEventListener('mouseenter', () => clearInterval(heroAutoTimer));
    heroStage?.addEventListener('mouseleave', startHeroAutoRotate);

    document.querySelectorAll('.switcher-btn').forEach((btn) => {
      btn.addEventListener('click', () => setHeroModel(Number(btn.dataset.heroIndex)));
    });

    document.getElementById('heroInspectBtn')?.addEventListener('click', () => {
      const current = HERO_MODELS[state.heroIndex];
      if (current?.isStore) {
        document.getElementById('storefront')?.scrollIntoView({ behavior: 'smooth' });
      } else if (current?.product) {
        openProductModal(current.product.id);
      }
    });

    document.getElementById('heroQuickOrderBtn')?.addEventListener('click', () => {
      openProductModal(HERO_MODELS[state.heroIndex].product.id);
    });

    // Palette copy hex
    document.querySelectorAll('[data-copy-hex]').forEach((card) => {
      card.addEventListener('click', async () => {
        const hex = card.dataset.copyHex;
        try {
          await navigator.clipboard.writeText(hex);
          showToast(`Đã sao chép mã màu ${hex}`);
        } catch {
          showToast(`Mã màu: ${hex}`);
        }
      });
    });

    // Category tabs
    document.querySelectorAll('.cat-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.category = tab.dataset.category;
        document.querySelectorAll('.cat-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
        renderProducts();
      });
    });

    document.getElementById('sortSelect')?.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderProducts();
    });

    const priceRange = document.getElementById('priceRange');
    const priceVal = document.getElementById('priceRangeValue');
    const syncPriceUI = (val) => {
      state.maxPrice = val;
      priceRange.value = String(val);
      priceVal.textContent = formatVND(val);
      document.querySelectorAll('.preset-chip').forEach((c) => {
        c.classList.toggle('is-active', Number(c.dataset.maxPrice) === val);
      });
      renderProducts();
    };

    priceRange?.addEventListener('input', (e) => syncPriceUI(Number(e.target.value)));
    document.querySelectorAll('.preset-chip').forEach((chip) => {
      chip.addEventListener('click', () => syncPriceUI(Number(chip.dataset.maxPrice)));
    });

    document.getElementById('sizeFilterGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.size-chip');
      if (!btn) return;
      const sz = Number(btn.dataset.size);
      state.size = state.size === sz ? null : sz;
      document.querySelectorAll('.size-chip').forEach((c) => {
        c.classList.toggle('is-active', Number(c.dataset.size) === state.size);
      });
      renderProducts();
    });

    document.getElementById('colorFilterList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.color-filter-btn');
      if (!btn) return;
      state.color = btn.dataset.color;
      document.querySelectorAll('.color-filter-btn').forEach((c) => c.classList.toggle('is-active', c === btn));
      renderProducts();
    });

    const resetAllFilters = () => {
      state.category = 'all';
      state.maxPrice = 800000;
      state.size = null;
      state.color = 'all';
      state.sort = 'featured';
      document.getElementById('sortSelect').value = 'featured';
      document.querySelectorAll('.cat-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.category === 'all'));
      document.querySelectorAll('.size-chip').forEach((c) => c.classList.remove('is-active'));
      document.querySelectorAll('.color-filter-btn').forEach((c) => c.classList.toggle('is-active', c.dataset.color === 'all'));
      syncPriceUI(800000);
    };

    document.getElementById('resetFilterBtn')?.addEventListener('click', resetAllFilters);
    document.getElementById('emptyResetBtn')?.addEventListener('click', resetAllFilters);

    document.getElementById('productGrid')?.addEventListener('click', (e) => {
      const wishBtn = e.target.closest('[data-toggle-wish]');
      if (wishBtn) {
        const id = wishBtn.dataset.toggleWish;
        if (state.wishlist.has(id)) {
          state.wishlist.delete(id);
          showToast('Đã xóa khỏi danh sách yêu thích');
        } else {
          state.wishlist.add(id);
          showToast('Đã lưu vào danh sách yêu thích');
        }
        saveStorage();
        updateHeaderBadges();
        renderProducts();
        return;
      }

      const quickAdd = e.target.closest('[data-quick-add]');
      if (quickAdd) {
        const prod = PRODUCTS.find((p) => p.id === quickAdd.dataset.quickAdd);
        if (prod) addToCart(prod, state.size, true);
        return;
      }

      const openTarget = e.target.closest('[data-open-product]');
      if (openTarget) {
        openProductModal(openTarget.dataset.openProduct);
      }
    });

    document.getElementById('modalSizeGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-size]');
      if (!btn || btn.disabled) return;
      state.modalSelectedSize = Number(btn.dataset.pickSize);
      renderModalSizes();
    });

    document.getElementById('toggleSizeGuideBtn')?.addEventListener('click', () => {
      const box = document.getElementById('inlineSizeGuide');
      box.hidden = !box.hidden;
    });

    document.getElementById('modalAddToCartBtn')?.addEventListener('click', () => {
      if (!state.modalProduct) return;
      addToCart(state.modalProduct, state.modalSelectedSize, false);
      document.getElementById('productModal').hidden = true;
    });

    document.getElementById('modalBuyNowBtn')?.addEventListener('click', () => {
      if (!state.modalProduct) return;
      addToCart(state.modalProduct, state.modalSelectedSize, true);
      document.getElementById('productModal').hidden = true;
    });

    ['openSizeGuideFromFilter', 'openSizeGuideFromEng', 'footerSizeGuideBtn'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', () => {
        document.getElementById('sizeGuideModal').hidden = false;
      });
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById(btn.dataset.closeModal).hidden = true;
      });
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    document.getElementById('openSearchBtn')?.addEventListener('click', () => {
      const modal = document.getElementById('searchModal');
      modal.hidden = false;
      renderSearchResults('');
      setTimeout(() => document.getElementById('searchInput').focus(), 40);
    });
    document.getElementById('searchInput')?.addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });
    document.getElementById('searchResults')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-search-pick]');
      if (!btn) return;
      document.getElementById('searchModal').hidden = true;
      openProductModal(btn.dataset.searchPick);
    });

    document.getElementById('openWishlistBtn')?.addEventListener('click', () => {
      if (state.wishlist.size === 0) {
        showToast('Danh sách yêu thích đang trống — nhấn biểu tượng tim trên sản phẩm!');
        return;
      }
      const firstId = [...state.wishlist][0];
      openProductModal(firstId);
    });

    document.getElementById('openCartBtn')?.addEventListener('click', openCartDrawer);
    document.getElementById('closeCartBtn')?.addEventListener('click', closeCartDrawer);
    document.getElementById('cartDrawerBackdrop')?.addEventListener('click', closeCartDrawer);

    document.getElementById('cartItemsContainer')?.addEventListener('click', (e) => {
      const removeBtn = e.target.closest('[data-remove-cart]');
      if (removeBtn) {
        state.cart.splice(Number(removeBtn.dataset.removeCart), 1);
        saveStorage();
        updateHeaderBadges();
        renderCartDrawer();
        return;
      }
      const qtyBtn = e.target.closest('[data-qty-delta]');
      if (qtyBtn) {
        const idx = Number(qtyBtn.dataset.idx);
        const delta = Number(qtyBtn.dataset.qtyDelta);
        state.cart[idx].qty += delta;
        if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
        saveStorage();
        updateHeaderBadges();
        renderCartDrawer();
      }
    });

    document.getElementById('applyPromoBtn')?.addEventListener('click', () => {
      const code = document.getElementById('promoInput').value.trim().toUpperCase();
      if (code === 'LEGEND10') {
        state.promoApplied = true;
        renderCartDrawer();
        showToast('Áp dụng thành công mã LEGEND10 (-10%)');
      } else {
        state.promoApplied = false;
        renderCartDrawer();
        showToast('Mã chưa hợp lệ — thử nhập: LEGEND10');
      }
    });

    document.getElementById('checkoutForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('custName').value.trim();
      const total = document.getElementById('totalText').textContent;
      state.cart = [];
      state.promoApplied = false;
      saveStorage();
      updateHeaderBadges();
      renderCartDrawer();
      closeCartDrawer();
      e.target.reset();
      showToast(`Đặt hàng thành công cho ${name} (${total})! LEGEND® sẽ liên hệ xác nhận.`);
    });

    document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      e.target.reset();
      showToast('Đăng ký thành công! Mã ưu đãi của bạn là: LEGEND10');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      document.querySelectorAll('.modal-backdrop').forEach((m) => {
        m.hidden = true;
      });
      closeCartDrawer();
    });
  };

  // ---------------------------------------------------------
  // 12. BOOTSTRAP
  // ---------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateHeaderBadges();
    bindEvents();
    initCustomCursor();
    initHeroParticles();
    startHeroAutoRotate();
    initPreloader();
  });
})();
