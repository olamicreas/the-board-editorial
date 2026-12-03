(function () {
  'use strict';

  function initDirectoryPage() {
    const division = document.body.dataset.division;
    const gridEl = document.getElementById('directoryGrid');
    const countEl = document.getElementById('talentCount');
    const emptyEl = document.getElementById('directoryEmpty');
    const layoutGroup = document.getElementById('availabilityFilterGroup');
    const heightSelect = document.getElementById('filterHeight');
    const hairSelect = document.getElementById('filterHair');
    const eyeSelect = document.getElementById('filterEyes');
    const resetBtn = document.getElementById('resetFilters');

    if (!division || !gridEl || !window.THE_BOARD_DATA) return;

    const divisionModels = window.THE_BOARD_DATA.models.filter((m) => m.division === division);
    const state = {
      availability: 'all',
      height: 'all',
      hair: 'all',
      eyes: 'all',
    };

    function matchesHeight(m, range) {
      if (range === 'all') return true;
      if (range === 'under180') return m.heightCm < 180;
      if (range === '180plus') return m.heightCm >= 180;
      if (range === '188plus') return m.heightCm >= 188;
      return true;
    }

    function renderGrid() {
      const filtered = divisionModels.filter((m) => {
        if (state.availability !== 'all' && m.availability !== state.availability) return false;
        if (!matchesHeight(m, state.height)) return false;
        if (state.hair !== 'all' && m.hair !== state.hair) return false;
        if (state.eyes !== 'all' && m.eyes !== state.eyes) return false;
        return true;
      });

      if (countEl) {
        countEl.textContent = `${String(filtered.length).padStart(2, '0')} TALENT`;
      }

      if (!filtered.length) {
        gridEl.innerHTML = '';
        if (emptyEl) emptyEl.classList.remove('hidden');
        return;
      }

      if (emptyEl) emptyEl.classList.add('hidden');

      gridEl.innerHTML = filtered
        .map((m, idx) => {
          const bustOrChest = m.specs.Bust ? `BUST ${m.specs.Bust}` : `CHEST ${m.specs.Chest}`;
          return `
            <a href="../models/?slug=${encodeURIComponent(m.slug)}"
               class="model-card glass-card group relative block overflow-hidden aspect-[3/4] grid-item-enter"
               style="animation-delay: ${idx * 45}ms">
              <img
                src="${m.primaryImg}"
                alt="${m.name} primary editorial portrait"
                class="model-card-primary absolute inset-0 w-full h-full object-cover object-top"
                loading="lazy"
                decoding="async"
              />
              <img
                src="${m.secondaryImg}"
                alt="${m.name} secondary look"
                class="model-card-secondary absolute inset-0 w-full h-full object-cover object-top"
                loading="lazy"
                decoding="async"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-pureblack/90 via-pureblack/15 to-pureblack/25 pointer-events-none"></div>

              <div class="relative z-10 h-full flex flex-col justify-between p-5 md:p-6">
                <div class="flex items-center justify-between">
                  <span class="glass-pill px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-mist">${m.availability}</span>
                  <span class="font-mono text-[10px] tracking-[0.2em] text-mist/85">${m.heightCm} CM</span>
                </div>

                <div class="model-card-bar glass-pill p-4 flex items-end justify-between gap-3">
                  <div>
                    <h2 class="font-serif text-2xl md:text-3xl font-light uppercase tracking-[0.06em] text-purewhite leading-none">${m.name}</h2>
                    <p class="font-mono text-[9px] sm:text-[10px] text-silver tracking-[0.16em] uppercase mt-2">
                      ${bustOrChest} / WAIST ${m.specs.Waist} / SHOES ${m.specs.Shoes}
                    </p>
                  </div>
                  <span class="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-xs text-purewhite group-hover:bg-purewhite group-hover:text-pureblack transition-colors shrink-0">&nearr;</span>
                </div>
              </div>
            </a>
          `;
        })
        .join('');
    }

    if (window.THE_BOARD_CORE) {
      window.THE_BOARD_CORE.initChrome();
      window.THE_BOARD_CORE.initKineticTitles();
      window.THE_BOARD_CORE.initMagneticButtons();
      window.THE_BOARD_CORE.initLayoutIdGroup(layoutGroup, (val) => {
        state.availability = val;
        renderGrid();
      });
    }

    if (heightSelect) {
      heightSelect.addEventListener('change', (e) => {
        state.height = e.target.value;
        renderGrid();
      });
    }
    if (hairSelect) {
      hairSelect.addEventListener('change', (e) => {
        state.hair = e.target.value;
        renderGrid();
      });
    }
    if (eyeSelect) {
      eyeSelect.addEventListener('change', (e) => {
        state.eyes = e.target.value;
        renderGrid();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.availability = 'all';
        state.height = 'all';
        state.hair = 'all';
        state.eyes = 'all';
        if (heightSelect) heightSelect.value = 'all';
        if (hairSelect) hairSelect.value = 'all';
        if (eyeSelect) eyeSelect.value = 'all';
        const firstTab = layoutGroup && layoutGroup.querySelector('[data-layout-tab="all"]');
        if (firstTab) firstTab.click();
        else renderGrid();
      });
    }

    renderGrid();
  }

  document.addEventListener('DOMContentLoaded', initDirectoryPage);
})();
