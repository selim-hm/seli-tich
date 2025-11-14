/**
 * Seli-Tech - Main JavaScript
 * Final Fix: Reliable Language Toggle (Guaranteed AR Content Restoration)
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const html = document.documentElement;
    //const navbar = document.getElementById('navbar');
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const sections = document.querySelectorAll('section');
    const langToggleButton = document.getElementById('lang-toggle-button');
    const langText = document.getElementById('lang-text');
    const transitionOverlay = document.getElementById('transition-overlay');
    
    // العناصر القابلة للترجمة التي تحتوي على نصوص داخلية (H1, P, A, LI, etc.)
    const textElements = document.querySelectorAll('[data-en]:not(input):not(textarea)');
    // حقول الإدخال التي تحتاج ترجمة لـ Placeholder
    const formInputs = document.querySelectorAll('[data-en-placeholder]');
    
    // --- 1. تخزين المحتوى العربي الأصلي بأمان عند تحميل الصفحة ---
    const originalArabicContent = new Map(); // استخدام Map لتخزين أكثر أمانًا

    // تخزين محتوى النصوص الداخلية (العربية)
    textElements.forEach((el, index) => {
        // نستخدم index كـ مفتاح فريد وأكثر موثوقية لكل عنصر
        originalArabicContent.set(el, el.innerHTML);
    });

    // تخزين مؤشرات الإدخال (Placeholders) الأصلية في خاصية مخصصة
    formInputs.forEach(input => {
        if (!input.getAttribute('data-ar-placeholder')) {
            input.setAttribute('data-ar-placeholder', input.placeholder);
        }
    });
    // --- نهاية التخزين ---


    // --- 2. منطق تبديل اللغة (المدعوم بالمحتوى المخزن) ---
    function updateContent(newLang) {
        
        // 1. تحديث محتوى النصوص الداخلية
        textElements.forEach(el => {
            if (newLang === 'en') {
                // عند الإنجليزية: استخدم القيمة من data-en
                el.innerHTML = el.getAttribute('data-en');
            } else {
                // عند العربية: استرجع النص العربي الأصلي المخزن باستخدام Map
                el.innerHTML = originalArabicContent.get(el) || el.innerHTML;
            }
        });

        // 2. تحديث مؤشرات الإدخال (Placeholders)
        formInputs.forEach(input => {
            if (newLang === 'en') {
                input.placeholder = input.getAttribute('data-en-placeholder');
            } else {
                // استعادة مؤشر الإدخال العربي الأصلي المخزن
                input.placeholder = input.getAttribute('data-ar-placeholder');
            }
        });
        
        // 3. تحديث سمات اللغة والاتجاه
        html.lang = newLang;
        html.dir = newLang === 'en' ? 'ltr' : 'rtl';
        
        // 4. تحديث نص زر اللغة
        langText.textContent = newLang === 'en' ? 'AR' : 'EN';
        
        // 5. تحديث ارتفاع قائمة الموبايل إذا كانت مفتوحة
        if (mobileMenu.classList.contains('open')) {
            mobileMenu.style.height = `${mobileMenu.scrollHeight}px`;
        }
    }

    function toggleLanguage() {
        if (transitionOverlay.classList.contains('active')) return; 

        const currentLang = html.lang === 'ar' ? 'ar' : 'en';
        const newLang = currentLang === 'ar' ? 'en' : 'ar';
        
        // Start transition animation (Blur)
        transitionOverlay.classList.add('active');
        
        setTimeout(() => {
            // Switch content and layout
            updateContent(newLang);

            // End transition animation
            setTimeout(() => {
                transitionOverlay.classList.remove('active');
            }, 50); 
            
        }, 400); // Wait for the blur transition (0.4s)
    }

    langToggleButton.addEventListener('click', toggleLanguage);
    // --- نهاية منطق تبديل اللغة ---


    // --- منطق قائمة الموبايل والتمرير ---

    // Mobile Menu Toggle
    mobileMenuButton.addEventListener('click', () => {
      mobileMenuButton.classList.toggle('active');
      
      if (mobileMenu.classList.contains('open')) {
        mobileMenu.style.height = '0'; 
        mobileMenu.classList.remove('open');
      } else {
        mobileMenu.classList.add('open');
        mobileMenu.style.height = `${mobileMenu.scrollHeight}px`; 
      }
    });

    // Close mobile menu when a link is clicked
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuButton.classList.remove('active');
        mobileMenu.style.height = '0';
        mobileMenu.classList.remove('open');
      });
    });

    // // Navbar scroll effect
    // //window.addEventListener('scroll', () => {
    //   if (window.scrollY > 50) {
    //     navbar.classList.add('scrolled');
    //   } else {
    //     navbar.classList.remove('scrolled');
    //   }
      
    //   highlightCurrentSection();
    // });

    // Smooth scroll for nav links (desktop and mobile)
    [...navLinks, ...mobileNavLinks].forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        // Close mobile menu if open
        if (mobileMenu.classList.contains('open')) {
          mobileMenuButton.classList.remove('active');
          mobileMenu.style.height = '0';
          mobileMenu.classList.remove('open');
        }

        if (targetSection) {
          const offsetTop = targetSection.offsetTop - 70; // Adjust for navbar height
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
          
          // Highlight the section briefly
          targetSection.classList.add('section-highlight');
          setTimeout(() => {
            targetSection.classList.remove('section-highlight');
          }, 1000);
        }
      });
    });

    // Highlight active section in navbar
    function highlightCurrentSection() {
      let current = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 100) { 
          current = section.getAttribute('id');
        }
      });
      
      // Highlight desktop links
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });

      // Highlight mobile links
      mobileNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${current}`) {
              link.classList.add('active');
          }
      });
    }
    
    // Scroll animations for sections
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-visible');
        }
      });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
      section.classList.add('section-hidden');
      observer.observe(section);
    });

    // Initialize active section on page load
    highlightCurrentSection();
    // --- Fix: Prevent Formspree Redirection using AJAX/Fetch API ---
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
const formEndpoint = 'https://formspree.io/f/xqabnllp'; // رابط نموذج Formspree

if (contactForm && formMessage) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const qqqqq = document.querySelector('.qqqqq');
    
    // الحصول على اللغة الحالية
    const currentLang = document.documentElement.lang;

    try {
      // إظهار رسالة مؤقتة أثناء الإرسال
      qqqqq.dataset.en = 'Sending...';
      qqqqq.dataset.ar = 'جاري الإرسال...';
      qqqqq.textContent = currentLang === 'en' ? qqqqq.dataset.en : qqqqq.dataset.ar;
      qqqqq.style.display = 'block';
      formMessage.style.color = 'var(--accent)'; 

      const response = await fetch(formEndpoint, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        qqqqq.dataset.en = 'The message was sent successfully.';
        qqqqq.dataset.ar = 'تم إرسال رسالتك بنجاح! شكراً لك.';
        qqqqq.textContent = currentLang === 'en' ? qqqqq.dataset.en : qqqqq.dataset.ar;
        qqqqq.style.color = 'var(--secondary)'; 
        contactForm.reset();

      } else {
        qqqqq.dataset.en = 'An error occurred. Please ensure all fields are filled in correctly.';
        qqqqq.dataset.ar = 'حدث خطأ. يرجى التأكد من ملء جميع الحقول بشكل صحيح.';
        qqqqq.textContent = currentLang === 'en' ? qqqqq.dataset.en : qqqqq.dataset.ar;
        qqqqq.style.color = '#ef4444'; 
      }
    } catch (error) {
      qqqqq.dataset.en = 'Unable to connect to the server. Please try again later.';
      qqqqq.dataset.ar = 'تعذر الاتصال بالخادم. يرجى المحاولة لاحقاً.';
      qqqqq.textContent = currentLang === 'en' ? qqqqq.dataset.en : qqqqq.dataset.ar;
      qqqqq.style.color = '#ef4444'; 
      console.error('Submission error:', error);
    }

    // إخفاء الرسالة بعد 5 ثوانٍ
    setTimeout(() => {
      qqqqq.textContent = '';
    }, 5000);
  });
}
});