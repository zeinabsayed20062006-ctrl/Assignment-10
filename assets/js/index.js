document.addEventListener('DOMContentLoaded', () => {

  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  function highlightActiveNav() {
    const scrollY = window.scrollY || window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('text-primary', 'font-bold');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('text-primary', 'font-bold');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightActiveNav);
  highlightActiveNav();


  const themeToggleButton = document.getElementById('theme-toggle-button');
  const htmlTag = document.documentElement;

  function setTheme(isDark) {
    if (isDark) {
      htmlTag.classList.add('dark');
      if (themeToggleButton) {
        themeToggleButton.setAttribute('aria-pressed', 'true');
      }
      localStorage.setItem('theme', 'dark');
    } else {
      htmlTag.classList.remove('dark');
      if (themeToggleButton) {
        themeToggleButton.setAttribute('aria-pressed', 'false');
      }
      localStorage.setItem('theme', 'light');
    }
  }

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    setTheme(savedTheme === 'dark');
  } else {
    setTheme(htmlTag.classList.contains('dark'));
  }

  if (themeToggleButton) {
    themeToggleButton.addEventListener('click', () => {
      const isCurrentlyDark = htmlTag.classList.contains('dark');
      setTheme(!isCurrentlyDark);
    });
  }


  const portfolioTabs = document.querySelectorAll('[data-portfolio-tab]');
  const portfolioItems = document.querySelectorAll('[data-portfolio-category]');

  if (portfolioTabs.length > 0) {
    portfolioTabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();

        portfolioTabs.forEach(t => {
          t.classList.remove('bg-primary', 'text-white', 'active');
          t.classList.add('bg-slate-200', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
        });

        tab.classList.add('bg-primary', 'text-white', 'active');
        tab.classList.remove('bg-slate-200', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');

        const category = tab.getAttribute('data-portfolio-tab');

        portfolioItems.forEach(item => {
          const itemCategory = item.getAttribute('data-portfolio-category');
          if (category === 'all' || itemCategory === category) {
            item.style.display = 'block';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }


  const carouselContainer = document.querySelector('.testimonials-carousel');
  const carouselTrack = document.querySelector('.testimonials-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');
  const dotsContainer = document.querySelector('.testimonial-dots');

  let currentSlide = 0;
  let slideInterval;

  if (slides.length > 0 && carouselTrack) {
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('w-3', 'h-3', 'rounded-full', 'transition-all', 'duration-300', 'bg-slate-300', 'dark:bg-slate-700');
        dot.setAttribute('aria-label', `Slide ${index + 1}`);
        if (index === 0) dot.classList.add('bg-primary', 'w-8');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
      });
    }

    function updateCarousel() {
      carouselTrack.style.transform = `translateX(${currentSlide * 100}%)`;
      
      if (dotsContainer) {
        const dots = dotsContainer.querySelectorAll('button');
        dots.forEach((dot, idx) => {
          if (idx === currentSlide) {
            dot.classList.add('bg-primary', 'w-8');
            dot.classList.remove('bg-slate-300', 'dark:bg-slate-700');
          } else {
            dot.classList.remove('bg-primary', 'w-8');
            dot.classList.add('bg-slate-300', 'dark:bg-slate-700');
          }
        });
      }
    }

    function goToSlide(index) {
      currentSlide = index;
      if (currentSlide >= slides.length) currentSlide = 0;
      if (currentSlide < 0) currentSlide = slides.length - 1;
      updateCarousel();
    }

    function nextSlide() {
      goToSlide(currentSlide + 1);
    }

    function prevSlide() {
      goToSlide(currentSlide - 1);
    }

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    function startAutoplay() {
      slideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoplay() {
      clearInterval(slideInterval);
    }

    if (carouselContainer) {
      carouselContainer.addEventListener('mouseenter', stopAutoplay);
      carouselContainer.addEventListener('mouseleave', startAutoplay);
    }

    startAutoplay();
  }


  if (!document.getElementById('customizer-sidebar')) {
    const customizerHTML = `
      <button id="customizer-toggle" class="fixed top-1/3 right-0 z-50 bg-primary text-white p-3 rounded-l-2xl shadow-xl hover:bg-secondary transition-all duration-300 focus:outline-none" aria-label="Customize Template">
        <i class="fa-solid fa-gear text-2xl animate-spin" style="animation-duration: 8s;"></i>
      </button>

      <aside id="customizer-sidebar" class="fixed top-0 right-0 h-full w-80 bg-white dark:bg-slate-900 shadow-2xl z-50 transform translate-x-full transition-transform duration-300 border-l border-slate-200 dark:border-slate-800 p-6 overflow-y-auto">
        <div class="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
          <h3 class="text-xl font-bold text-slate-800 dark:text-white">تخصيص القالب</h3>
          <button id="customizer-close" class="text-slate-500 hover:text-slate-800 dark:hover:text-white text-xl">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="mb-8">
          <h4 class="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-3">اختر اللون الرئيسي:</h4>
          <div class="flex gap-3 flex-wrap">
            <button class="color-picker-btn w-8 h-8 rounded-full bg-[#6366f1]" data-color="#6366f1"></button>
            <button class="color-picker-btn w-8 h-8 rounded-full bg-[#06b6d4]" data-color="#06b6d4"></button>
            <button class="color-picker-btn w-8 h-8 rounded-full bg-[#10b981]" data-color="#10b981"></button>
            <button class="color-picker-btn w-8 h-8 rounded-full bg-[#f59e0b]" data-color="#f59e0b"></button>
            <button class="color-picker-btn w-8 h-8 rounded-full bg-[#ec4899]" data-color="#ec4899"></button>
            <button class="color-picker-btn w-8 h-8 rounded-full bg-[#8b5cf6]" data-color="#8b5cf6"></button>
          </div>
        </div>

        <div class="mb-8">
          <h4 class="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-3">اختر الخط:</h4>
          <div class="space-y-2">
            <button class="font-picker-btn w-full text-right px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-primary font-tajawal" data-font="font-tajawal">خط تجوال (Tajawal)</button>
            <button class="font-picker-btn w-full text-right px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-primary font-cairo" data-font="font-cairo">خط القاهرة (Cairo)</button>
            <button class="font-picker-btn w-full text-right px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-primary font-alexandria" data-font="font-alexandria">خط الإسكندرية (Alexandria)</button>
          </div>
        </div>
      </aside>
    `;
    document.body.insertAdjacentHTML('beforeend', customizerHTML);
  }

  const customizerToggle = document.getElementById('customizer-toggle');
  const customizerSidebar = document.getElementById('customizer-sidebar');
  const customizerClose = document.getElementById('customizer-close');

  if (customizerToggle && customizerSidebar) {
    customizerToggle.addEventListener('click', () => {
      customizerSidebar.classList.toggle('translate-x-full');
    });
  }

  if (customizerClose && customizerSidebar) {
    customizerClose.addEventListener('click', () => {
      customizerSidebar.classList.add('translate-x-full');
    });
  }

  const colorBtns = document.querySelectorAll('.color-picker-btn');
  colorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedColor = btn.getAttribute('data-color');
      document.documentElement.style.setProperty('--color-primary', selectedColor);
      document.querySelectorAll('.bg-primary, .text-primary').forEach(el => {
        if (el.classList.contains('text-primary')) el.style.color = selectedColor;
      });
    });
  });

  const fontBtns = document.querySelectorAll('.font-picker-btn');
  const fontsList = ['font-tajawal', 'font-cairo', 'font-alexandria'];
  fontBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const chosenFont = btn.getAttribute('data-font');
      fontsList.forEach(f => document.body.classList.remove(f));
      document.body.classList.add(chosenFont);
    });
  });


  if (!document.getElementById('scroll-to-top')) {
    const scrollTopHTML = `
      <button id="scroll-to-top" class="fixed bottom-6 left-6 z-40 bg-primary text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center opacity-0 pointer-events-none transition-all duration-300 hover:bg-secondary hover:-translate-y-1 focus:outline-none" aria-label="Scroll to top">
        <i class="fa-solid fa-arrow-up text-lg"></i>
      </button>
    `;
    document.body.insertAdjacentHTML('beforeend', scrollTopHTML);
  }

  const scrollTopBtn = document.getElementById('scroll-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.remove('opacity-0', 'pointer-events-none');
      scrollTopBtn.classList.add('opacity-100', 'pointer-events-auto');
    } else {
      scrollTopBtn.classList.add('opacity-0', 'pointer-events-none');
      scrollTopBtn.classList.remove('opacity-100', 'pointer-events-auto');
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});