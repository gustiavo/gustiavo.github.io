/**
 * Currículo Interativo - Gustavo da Conceição Sobrinho
 * Funcionalidades: Tema Dark/Light, Filtro de Skills, Copy Contact, Print/PDF
 */

(function() {
  'use strict';

  // ========================================
  // State Management
  // ========================================
  const state = {
    theme: 'light',
    activeFilter: 'all',
    toasts: []
  };

  // ========================================
  // DOM Element References
  // ========================================
  const elements = {
    themeToggle: null,
    scrollProgress: null,
    filterButtons: null,
    skillCategories: null,
    contactLinks: null,
    printBtn: null,
    toastContainer: null
  };

  // ========================================
  // Utility Functions
  // ========================================
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

  const debounce = (fn, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(null, args), delay);
    };
  };

  const throttle = (fn, limit) => {
    let inThrottle;
    return (...args) => {
      if (!inThrottle) {
        fn.apply(null, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  };

  // ========================================
  // Theme Management
  // ========================================
  const ThemeManager = {
    init() {
      elements.themeToggle = $('#theme-toggle');
      this.loadPreference();
      this.bindEvents();
      this.applyTheme();
      this.updateIcon();
    },

    loadPreference() {
      const saved = localStorage.getItem('cv-theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      state.theme = saved || (prefersDark ? 'dark' : 'light');
    },

    savePreference() {
      localStorage.setItem('cv-theme', state.theme);
    },

    applyTheme() {
      document.documentElement.setAttribute('data-theme', state.theme);
    },

    updateIcon() {
      if (!elements.themeToggle) return;
      const iconName = state.theme === 'dark' ? 'sun' : 'moon';
      elements.themeToggle.innerHTML = `<i data-lucide="${iconName}" aria-hidden="true"></i>`;
      if (window.lucide) lucide.createIcons({ nodes: [elements.themeToggle] });
    },

    toggle() {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      this.savePreference();
      this.applyTheme();
      this.updateIcon();
      this.announceChange();
    },

    announceChange() {
      const message = state.theme === 'dark' ? 'Tema escuro ativado' : 'Tema claro ativado';
      ToastManager.show(message, 'info');
    },

    bindEvents() {
      if (elements.themeToggle) {
        elements.themeToggle.addEventListener('click', () => this.toggle());
      }

      // Listen for system theme changes
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('cv-theme')) {
          state.theme = e.matches ? 'dark' : 'light';
          this.applyTheme();
          this.updateIcon();
        }
      });
    }
  };

  // ========================================
  // Scroll Progress Bar
  // ========================================
  const ScrollProgress = {
    init() {
      elements.scrollProgress = $('#scroll-progress');
      if (!elements.scrollProgress) return;
      this.bindEvents();
    },

    bindEvents() {
      const updateProgress = throttle(() => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
        elements.scrollProgress.style.transform = `scaleX(${progress})`;
      }, 16);

      window.addEventListener('scroll', updateProgress, { passive: true });
    }
  };

  // ========================================
  // Skills Filter
  // ========================================
  const SkillsFilter = {
    init() {
      elements.filterButtons = $$('.filter-btn');
      elements.skillCategories = $$('.skills-category');
      this.bindEvents();
      this.setActive('all');
    },

    setActive(filter) {
      state.activeFilter = filter;

      // Update buttons
      elements.filterButtons.forEach(btn => {
        const isActive = btn.dataset.filter === filter;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive);
      });

      // Update categories with animation
      elements.skillCategories.forEach(cat => {
        const isActive = cat.dataset.category === filter || filter === 'all';
        cat.classList.toggle('active', isActive);
        if (isActive) {
          cat.style.animation = 'none';
          cat.offsetHeight; // Force reflow
          cat.style.animation = null;
        }
      });
    },

    bindEvents() {
      elements.filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          this.setActive(btn.dataset.filter);
        });

        // Keyboard navigation
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const index = elements.filterButtons.indexOf(btn);
            const nextIndex = e.key === 'ArrowRight'
              ? (index + 1) % elements.filterButtons.length
              : (index - 1 + elements.filterButtons.length) % elements.filterButtons.length;
            elements.filterButtons[nextIndex].focus();
            elements.filterButtons[nextIndex].click();
          }
        });
      });
    }
  };

  // ========================================
  // Copy to Clipboard
  // ========================================
  const CopyManager = {
    init() {
      elements.contactLinks = $$('.contact-link[data-copy]');
      this.bindEvents();
    },

    async copy(text, label) {
      try {
        await navigator.clipboard.writeText(text);
        ToastManager.show(`${label} copiado!`, 'success');
        return true;
      } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
          document.execCommand('copy');
          ToastManager.show(`${label} copiado!`, 'success');
          return true;
        } catch {
          ToastManager.show('Erro ao copiar', 'error');
          return false;
        } finally {
          document.body.removeChild(textarea);
        }
      }
    },

    bindEvents() {
      elements.contactLinks.forEach(link => {
        link.addEventListener('click', async (e) => {
          // Only intercept if it's a copyable contact (not social links)
          if (!link.dataset.copy) return;

          const text = link.dataset.copy;
          const label = text.includes('@') ? 'E-mail' : 'Telefone';

          // Visual feedback
          link.style.transform = 'scale(0.98)';
          setTimeout(() => link.style.transform = '', 100);

          await this.copy(text, label);
        });
      });
    }
  };

  // ========================================
  // Print / Save as PDF
  // ========================================
  const PrintManager = {
    init() {
      elements.printBtn = $('#print-btn');
      this.bindEvents();
    },

    bindEvents() {
      if (elements.printBtn) {
        elements.printBtn.addEventListener('click', () => {
          this.print();
        });
      }

      // Keyboard shortcut: Ctrl/Cmd + P
      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'p' && e.target === document.body) {
          e.preventDefault();
          this.print();
        }
      });

      // Listen for print events to show toast
      window.addEventListener('beforeprint', () => {
        ToastManager.show('Preparando para impressão...', 'info');
      });

      window.addEventListener('afterprint', () => {
        ToastManager.show('Pronto para salvar como PDF', 'success');
      });
    },

    print() {
      window.print();
    }
  };

  // ========================================
  // Toast Notifications
  // ========================================
  const ToastManager = {
    init() {
      elements.toastContainer = $('#toast-container');
    },

    show(message, type = 'info', duration = 3000) {
      if (!elements.toastContainer) this.init();

      const toast = document.createElement('div');
      toast.className = `toast ${type}`;
      toast.setAttribute('role', 'alert');
      toast.setAttribute('aria-live', 'polite');
      toast.textContent = message;

      elements.toastContainer.appendChild(toast);

      // Auto remove
      const removeToast = () => {
        toast.classList.add('removing');
        toast.addEventListener('animationend', () => toast.remove(), { once: true });
      };

      const timeoutId = setTimeout(removeToast, duration);

      // Pause on hover
      toast.addEventListener('mouseenter', () => clearTimeout(timeoutId));
      toast.addEventListener('mouseleave', () => setTimeout(removeToast, 1000));

      return toast;
    }
  };

  // ========================================
  // Smooth Scroll for Anchor Links
  // ========================================
  const SmoothScroll = {
    init() {
      document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;

        const href = link.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          target.focus({ preventScroll: true });
        }
      });
    }
  };

  // ========================================
  // Intersection Observer for Animations
  // ========================================
  const ScrollAnimations = {
    init() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      // Observe sections
      $$('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
      });

      // Add visible class styles dynamically
      const style = document.createElement('style');
      style.textContent = `
        .section.visible { opacity: 1 !important; transform: translateY(0) !important; }
      `;
      document.head.appendChild(style);
    }
  };

  // ========================================
  // Lucide Icons Re-render Helper
  // ========================================
  const IconManager = {
    refresh() {
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }
  };

  // ========================================
  // Main Initialization
  // ========================================
  function init() {
    // Wait for DOM ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootstrap);
    } else {
      bootstrap();
    }
  }

  function bootstrap() {
    // Initialize all modules
    ThemeManager.init();
    ScrollProgress.init();
    SkillsFilter.init();
    CopyManager.init();
    PrintManager.init();
    ToastManager.init();
    SmoothScroll.init();
    ScrollAnimations.init();

    // Initial icon render
    IconManager.refresh();

    // Announce ready for screen readers
    console.log('Currículo carregado com sucesso! 🚀');
  }

  // Start
  init();

  // Expose for debugging (optional)
  window.CV = {
    theme: ThemeManager,
    skills: SkillsFilter,
    copy: CopyManager,
    print: PrintManager,
    toast: ToastManager
  };
})();