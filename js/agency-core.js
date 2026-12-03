(function () {
  'use strict';

  /* -------------------------------------------------------
     SHARED MAGNETIC BUTTONS (Zero Layout Thrash)
  -------------------------------------------------------- */
  function initMagneticButtons() {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      if (btn.dataset.magneticBound) return;
      btn.dataset.magneticBound = '1';

      const strength = parseFloat(btn.dataset.strength || '0.24');
      const stiffness = 0.14;
      const damping = 0.72;

      let targetX = 0, targetY = 0;
      let currentX = 0, currentY = 0;
      let velX = 0, velY = 0;
      let animating = false;
      let cachedRect = null;

      function update() {
        const forceX = (targetX - currentX) * stiffness;
        const forceY = (targetY - currentY) * stiffness;
        velX = (velX + forceX) * damping;
        velY = (velY + forceY) * damping;
        currentX += velX;
        currentY += velY;

        btn.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;

        if (Math.abs(velX) > 0.05 || Math.abs(velY) > 0.05 || Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
          requestAnimationFrame(update);
        } else {
          currentX = targetX;
          currentY = targetY;
          btn.style.transform = targetX === 0 && targetY === 0 ? '' : `translate3d(${currentX}px, ${currentY}px, 0)`;
          animating = false;
        }
      }

      btn.addEventListener('mouseenter', () => {
        cachedRect = btn.getBoundingClientRect();
      });

      btn.addEventListener('mousemove', (e) => {
        if (!cachedRect) cachedRect = btn.getBoundingClientRect();
        const relX = e.clientX - (cachedRect.left + cachedRect.width / 2);
        const relY = e.clientY - (cachedRect.top + cachedRect.height / 2);
        targetX = relX * strength;
        targetY = relY * strength;
        if (!animating) {
          animating = true;
          requestAnimationFrame(update);
        }
      });

      btn.addEventListener('mouseleave', () => {
        cachedRect = null;
        targetX = 0;
        targetY = 0;
        if (!animating) {
          animating = true;
          requestAnimationFrame(update);
        }
      });
    });
  }

  /* -------------------------------------------------------
     KINETIC TYPOGRAPHY REVEAL
  -------------------------------------------------------- */
  function initKineticTitles() {
    document.querySelectorAll('.kinetic-title').forEach((titleEl) => {
      const lines = (titleEl.dataset.lines || titleEl.textContent.trim()).split('|');
      titleEl.innerHTML = '';

      let globalIndex = 0;
      lines.forEach((line, lineIdx) => {
        const lineWrap = document.createElement('span');
        lineWrap.className = 'kinetic-line block';
        Array.from(line).forEach((char) => {
          const span = document.createElement('span');
          span.className = 'kinetic-char';
          span.textContent = char === ' ' ? '\u00A0' : char;
          span.style.transitionDelay = `${80 + globalIndex * 26}ms`;
          lineWrap.appendChild(span);
          globalIndex++;
        });
        titleEl.appendChild(lineWrap);
        if (lineIdx < lines.length - 1) {
          const spacer = document.createElement('span');
          spacer.className = 'block h-1 md:h-2';
          titleEl.appendChild(spacer);
        }
      });

      requestAnimationFrame(() => {
        setTimeout(() => {
          titleEl.querySelectorAll('.kinetic-char').forEach((c) => c.classList.add('revealed'));
        }, 60);
      });
    });
  }

  /* -------------------------------------------------------
     FRAMER-STYLE SPRING `layoutId` TAB / FILTER INDICATOR
  -------------------------------------------------------- */
  function initLayoutIdGroup(groupEl, onSelect) {
    if (!groupEl) return;
    const buttons = Array.from(groupEl.querySelectorAll('[data-layout-tab]'));
    const pill = groupEl.querySelector('[data-layout-pill]');
    if (!buttons.length || !pill) return;

    function positionPill(targetBtn, animate) {
      const parentRect = groupEl.getBoundingClientRect();
      const btnRect = targetBtn.getBoundingClientRect();
      const x = btnRect.left - parentRect.left;
      const y = btnRect.top - parentRect.top;

      if (!animate) {
        pill.style.transition = 'none';
      } else {
        pill.style.transition = 'transform 0.48s cubic-bezier(0.16, 1, 0.3, 1), width 0.48s cubic-bezier(0.16, 1, 0.3, 1), height 0.48s cubic-bezier(0.16, 1, 0.3, 1)';
      }

      pill.style.width = `${btnRect.width}px`;
      pill.style.height = `${btnRect.height}px`;
      pill.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      if (!animate) {
        pill.offsetHeight; // force flush once
      }
    }

    const initial = buttons.find((b) => b.classList.contains('is-active')) || buttons[0];
    requestAnimationFrame(() => positionPill(initial, false));
    window.addEventListener('resize', () => {
      const active = buttons.find((b) => b.classList.contains('is-active')) || buttons[0];
      positionPill(active, false);
    });

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => {
          b.classList.remove('is-active', 'text-pureblack');
          b.classList.add('text-silver');
        });
        btn.classList.add('is-active', 'text-pureblack');
        btn.classList.remove('text-silver');
        positionPill(btn, true);
        if (typeof onSelect === 'function') {
          onSelect(btn.dataset.layoutTab, btn);
        }
      });
    });
  }

  /* -------------------------------------------------------
     SHARED HEADER MOBILE MENU & YEAR
  -------------------------------------------------------- */
  function initChrome() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const toggle = document.getElementById('mobileMenuToggle');
    const menu = document.getElementById('mobileMenu');
    if (toggle && menu) {
      toggle.addEventListener('click', () => menu.classList.toggle('hidden'));
      menu.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('click', () => menu.classList.add('hidden'));
      });
    }

    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 850,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60,
        throttleDelay: 99,
        debounceDelay: 50,
        disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      });
    }
  }

  window.THE_BOARD_CORE = {
    initMagneticButtons,
    initKineticTitles,
    initLayoutIdGroup,
    initChrome,
  };
})();
