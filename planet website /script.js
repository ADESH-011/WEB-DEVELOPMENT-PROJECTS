/**
 * ==============================================================================
 * The Living Archive — Swiss-Editorial Tabbed Observatory Engine
 * Conceived, Designed & Architected by Tanmay (Adesh Srivastava)
 *
 * Zero synthetic AI gimmicks: pure 4K video pipeline, clean editorial tab
 * transitions, interactive astrophysics specs, Head-to-Head Compare, and Quiz.
 * ==============================================================================
 */

(function () {
  'use strict';

  const TAB_ORDER = [
    'hero',
    'sun', 'moon', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune',
    'compare', 'quiz'
  ];

  const NUMBER_KEY_MAP = {
    '1': 'sun', '2': 'moon', '3': 'mercury', '4': 'venus', '5': 'earth',
    '6': 'mars', '7': 'jupiter', '8': 'saturn', '9': 'uranus', '0': 'neptune'
  };

  const state = {
    activeTab: 'hero',
    isSoundOn: false,
    lenisInstance: null,
    quizMode: 'kids',
    quizQuestions: [],
    quizIndex: 0,
    quizScore: 0,
    quizStreak: 0,
    quizTimerInterval: null,
    quizTimeRemaining: 20,
    quizAnswered: false,
    vsLeft: 'earth',
    vsRight: 'jupiter',
    activeLabView: 'versus',
    ephemerisTimer: null,
  };

  /* ============================================================================
     1. ASTROPHYSICS CALCULATIONS
     ============================================================================ */
  function getPlanetById(id) {
    return (window.PLANETS_DATA || []).find((p) => p.id === id) || null;
  }

  function getCurrentJulianDate() {
    return (Date.now() / 86400000) + 2440587.5;
  }

  function computeOrbitalVelocity(semiMajorAU, eccentricity) {
    if (!semiMajorAU || semiMajorAU <= 0) return '220.00';
    const GM_SUN = 1.32712440018e20;
    const AU_M = 149597870700;
    const a = semiMajorAU * AU_M;
    const r = a * (1 - eccentricity * eccentricity);
    return (Math.sqrt(GM_SUN * ((2 / r) - (1 / a))) / 1000).toFixed(2);
  }

  function computeEscapeVelocity(massKg, radiusKm) {
    const G = 6.67430e-11;
    return (Math.sqrt((2 * G * massKg) / (radiusKm * 1000)) / 1000).toFixed(2);
  }

  function computeSchwarzschild(massKg) {
    const G = 6.67430e-11;
    const C = 299792458;
    const meters = (2 * G * massKg) / (C * C);
    return meters >= 1 ? `${(meters / 1000).toFixed(2)} km` : `${(meters * 1000).toFixed(3)} mm`;
  }

  function formatLightTime(minutes) {
    if (!minutes) return '0s (Origin)';
    if (minutes < 60) {
      const m = Math.floor(minutes);
      const s = Math.round((minutes - m) * 60);
      return `${m}m ${s}s`;
    }
    const h = Math.floor(minutes / 60);
    const remM = Math.round(minutes % 60);
    return `${h}h ${remM}m`;
  }

  /* ============================================================================
     2. NATIVE VIDEO AUDIO CONTROLLER (CLEAN, NO SYNTHETIC BEEPS)
     ============================================================================ */
  function setVideoSoundEnabled(enabled) {
    state.isSoundOn = enabled;
    const btn = document.getElementById('video-sound-toggle');
    const offIcon = document.getElementById('icon-sound-off');
    const onIcon = document.getElementById('icon-sound-on');

    if (btn) btn.classList.toggle('is-active', enabled);
    if (offIcon) offIcon.style.display = enabled ? 'none' : 'block';
    if (onIcon) onIcon.style.display = enabled ? 'block' : 'none';

    syncActiveVideoPlayback(state.activeTab);
  }

  function ensureVideoPlaying(video) {
    if (!video || video.dataset.activeVideo !== '1') return;
    video.muted = !state.isSoundOn;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (video.dataset.activeVideo !== '1') return;
        video.muted = true;
        video.play().catch(() => {});
      });
    }
  }

  function bindVideoLifecycle(video) {
    if (!video || video.dataset.lifecycleBound === '1') return;
    video.dataset.lifecycleBound = '1';
    ['loadeddata', 'canplay'].forEach((evt) => {
      video.addEventListener(evt, () => {
        if (video.dataset.activeVideo === '1' && video.paused) {
          ensureVideoPlaying(video);
        }
      });
    });
    video.addEventListener('ended', () => {
      if (video.dataset.activeVideo === '1') {
        video.currentTime = 0;
        ensureVideoPlaying(video);
      }
    });
    video.addEventListener('stalled', () => {
      if (video.dataset.activeVideo === '1' && video.paused) {
        ensureVideoPlaying(video);
      }
    });
  }

  function syncActiveVideoPlayback(activeId) {
    const activeVideos = [];
    document.querySelectorAll('video').forEach((video) => {
      bindVideoLifecycle(video);
      const panel = video.closest('.tab-panel');
      const isTransit = video.classList.contains('transit-video');
      const isMatch = Boolean(panel && panel.id === activeId && (!isTransit || state.activeLabView === 'transit'));

      if (isMatch) {
        activeVideos.push(video);
      } else {
        video.dataset.activeVideo = '0';
        if (!video.paused) video.pause();
        if (video.dataset.src && video.hasAttribute('src')) {
          video.preload = 'none';
          video.removeAttribute('src');
          video.load();
        }
      }
    });

    activeVideos.forEach((video) => {
      video.dataset.activeVideo = '1';
      video.autoplay = true;
      video.preload = 'auto';
      video.muted = !state.isSoundOn;
      if (video.dataset.src && video.getAttribute('src') !== video.dataset.src) {
        video.setAttribute('src', video.dataset.src);
        video.load();
      }
      ensureVideoPlaying(video);
    });
  }

  /* ============================================================================
     3. MASTER TAB CONTROLLER
     ============================================================================ */
  function closeMobileDrawer() {
    const sidebar = document.getElementById('planet-sidebar');
    const scrim = document.getElementById('sidebar-mobile-scrim');
    const mobToggle = document.getElementById('mobile-sidebar-toggle');
    sidebar?.classList.remove('mobile-open');
    scrim?.classList.remove('open');
    mobToggle?.setAttribute('aria-expanded', 'false');
  }

  function updateSidebarScrollVisibility() {
    const sidebar = document.getElementById('planet-sidebar');
    if (!sidebar) return;

    const aboutEl = document.getElementById('about-creator');
    const footerEl = document.querySelector('.site-footer');
    const vh = window.innerHeight || 900;

    const inAboutView = state.activeTab === 'hero' && aboutEl &&
      aboutEl.getBoundingClientRect().top < vh * 0.72;
    const inFooterView = footerEl && footerEl.getBoundingClientRect().top < vh - 20;
    const isScrolledDown = window.scrollY > 100;

    const shouldHide = isScrolledDown || inAboutView || inFooterView;
    sidebar.classList.toggle('is-scroll-hidden', !!shouldHide);

    if (state.activeTab === 'hero') {
      const targetMode = inAboutView ? 'about' : 'hero';
      document.querySelectorAll('.mode-tab').forEach((btn) => {
        const match = btn.getAttribute('data-tab') === targetMode;
        btn.classList.toggle('active', match);
        btn.setAttribute('aria-selected', String(match));
      });
      const ctxEl = document.getElementById('topbar-active-context');
      if (ctxEl) ctxEl.textContent = inAboutView ? 'About & Vision' : 'Overview';
    }
  }

  function scrollToAboutSection() {
    const el = document.getElementById('about-creator');
    if (!el) return;
    document.getElementById('planet-sidebar')?.classList.add('is-scroll-hidden');
    document.querySelectorAll('.mode-tab').forEach((btn) => {
      const isAbout = btn.getAttribute('data-tab') === 'about';
      btn.classList.toggle('active', isAbout);
      btn.setAttribute('aria-selected', String(isAbout));
    });
    const ctxEl = document.getElementById('topbar-active-context');
    if (ctxEl) ctxEl.textContent = 'About & Vision';
    if (history.replaceState && window.location.hash !== '#about') {
      history.replaceState(null, '', '#about');
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function scrollToElementById(elId) {
    if (!elId) return;
    requestAnimationFrame(() => {
      document.getElementById(elId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function applyTabSubOptions(targetId, options) {
    if (targetId === 'compare' && options.compareLab) {
      renderCompareLabView(options.compareLab);
    }
    if (targetId === 'quiz' && options.quizMode) {
      window.__quizStartMode?.(options.quizMode);
    }
    if (options.scrollTargetId) {
      scrollToElementById(options.scrollTargetId);
    }
  }

  function switchTab(targetId, options = {}) {
    if (targetId === 'about') {
      closeMobileDrawer();
      if (state.activeTab !== 'hero') {
        switchTab('hero', { skipHash: true, skipScroll: true });
      }
      requestAnimationFrame(() => scrollToAboutSection());
      return;
    }
    if (!TAB_ORDER.includes(targetId)) targetId = 'hero';
    closeMobileDrawer();
    if (state.activeTab === targetId && !options.force) {
      document.querySelectorAll('.mode-tab').forEach((btn) => {
        const isActive = btn.getAttribute('data-tab') === targetId;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });
      const ctxEl = document.getElementById('topbar-active-context');
      if (ctxEl && targetId === 'hero') ctxEl.textContent = 'Overview';
      if (history.replaceState && window.location.hash !== `#${targetId}`) {
        history.replaceState(null, '', `#${targetId}`);
      }
      applyTabSubOptions(targetId, options);
      if (!options.skipScroll && !options.scrollTargetId) window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    state.activeTab = targetId;

    // 1. Sync active state across right planet sidebar & bounded topbar modes
    document.querySelectorAll('.sidebar-planet-btn, .mode-tab').forEach((btn) => {
      const isActive = btn.getAttribute('data-tab') === targetId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    // Update bounded topbar context label
    const planet = getPlanetById(targetId);
    const ctxEl = document.getElementById('topbar-active-context');
    if (planet) {
      if (ctxEl) ctxEl.textContent = planet.name;
    } else if (targetId === 'compare') {
      if (ctxEl) ctxEl.textContent = 'Comparative Telemetry';
    } else if (targetId === 'quiz') {
      if (ctxEl) ctxEl.textContent = 'Knowledge Assessment';
    } else {
      if (ctxEl) ctxEl.textContent = 'Overview';
    }

    // 2. Toggle visible panel
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      const isTarget = panel.id === targetId;
      panel.classList.toggle('active', isTarget);
      panel.hidden = !isTarget;
    });

    // 3. Synchronize accent color & page title
    const rootStyle = document.documentElement.style;
    if (planet) {
      rootStyle.setProperty('--accent', planet.accentColor);
      document.title = `${planet.name} — The Living Archive`;
    } else if (targetId === 'compare') {
      rootStyle.setProperty('--accent', '#38d9a9');
      document.title = 'Compare Telemetry — The Living Archive';
    } else if (targetId === 'quiz') {
      rootStyle.setProperty('--accent', '#a855f7');
      document.title = 'Solar System Quiz — The Living Archive';
    } else {
      rootStyle.setProperty('--accent', '#e8c37d');
      document.title = 'The Living Archive — Solar System Observatory';
    }

    // 4. Switch active 4K video & apply sub-view options
    applyTabSubOptions(targetId, options);
    syncActiveVideoPlayback(targetId);
    if (!options.skipScroll && !options.scrollTargetId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    updateSidebarScrollVisibility();
    const progress = document.getElementById('scroll-progress');
    if (progress && !options.skipScroll && !options.scrollTargetId) progress.style.width = '0%';

    // 5. Screen reader & URL hash update
    const announcer = document.getElementById('aria-live-announcer');
    if (announcer) announcer.textContent = `${planet ? planet.name : targetId} view active`;

    if (!options.skipHash && history.replaceState && window.location.hash !== `#${targetId}`) {
      history.replaceState(null, '', `#${targetId}`);
    }
  }
  window.switchPlanetTab = switchTab;

  /* ============================================================================
     4. HERO FILMSTRIP & PLANET TAB PANELS RENDERER
     ============================================================================ */
  const WORLD_BRIEFS = {
    sun: 'Nuclear G2V star anchoring all orbits.',
    moon: 'Tidal partner scarred with basalt seas.',
    mercury: 'Iron-rich world racing close to Sol.',
    venus: 'Superheated greenhouse under dense clouds.',
    earth: 'Oceanic biosphere shielded by a dipole.',
    mars: 'Iron-oxide desert with towering canyons.',
    jupiter: 'Giant storm sphere guarding inner orbits.',
    saturn: 'Golden giant crowned by crystalline rings.',
    uranus: 'Sideways-rolling ice world in cyan haze.',
    neptune: 'Sapphire frontier swept by supersonic winds.'
  };

  function renderHeroFilmstrip() {
    const grid = document.getElementById('hero-worlds-grid');
    if (!grid || !window.PLANETS_DATA) return;

    grid.innerHTML = window.PLANETS_DATA.map((p) => {
      const brief = WORLD_BRIEFS[p.id] || p.classification;
      return `
        <button type="button" class="world-strip-item tab-trigger" data-tab="${p.id}" data-world-class="${p.classification}" data-world-name="${p.name}" style="--card-accent:${p.accentColor};">
          <div class="world-strip-orb">
            <img src="videos/thumbs/${p.id}_3d_cinema.jpg" alt="${p.name}" class="world-strip-thumb" decoding="async">
          </div>
          <div class="world-strip-body">
            <div class="world-strip-meta">
              <span class="world-strip-name">${p.name.replace('The ', '')}</span>
            </div>
            <span class="world-strip-brief">${brief}</span>
          </div>
        </button>
      `;
    }).join('');

    const liveBriefEl = document.getElementById('filmstrip-active-brief');
    if (liveBriefEl) {
      grid.querySelectorAll('.world-strip-item').forEach((card) => {
        const showPreview = () => {
          liveBriefEl.textContent = `${card.dataset.worldName} — ${card.dataset.worldClass}`;
          liveBriefEl.style.color = 'var(--text-secondary)';
        };
        card.addEventListener('mouseenter', showPreview);
        card.addEventListener('focus', showPreview);
      });
      grid.addEventListener('mouseleave', () => {
        liveBriefEl.textContent = 'Select a world to enter its observatory';
        liveBriefEl.style.color = '';
      });
    }

    const briefContainer = document.getElementById('overview-world-briefs');
    if (briefContainer) {
      briefContainer.innerHTML = window.PLANETS_DATA.map((p) => {
        const ph = p.physics || {};
        const grav = `${ph.gravityMS2} m/s²`;
        const orb = ph.semiMajorAU ? `${ph.semiMajorAU} AU` : 'System Center';
        const temp = `${ph.meanTempC}°C`;
        return `
          <article class="overview-brief-card" style="--brief-accent:${p.accentColor};">
            <div class="overview-brief-top">
              <h3 class="overview-brief-name">${p.name}</h3>
              <span class="overview-brief-class">${p.classification}</span>
            </div>
            <p class="overview-brief-copy">${p.story?.overview || p.tagline}</p>
            <div class="overview-brief-foot">
              <span class="overview-brief-stats">${grav} &middot; ${orb} &middot; Mean ${temp}</span>
              <button type="button" class="overview-brief-link tab-trigger" data-tab="${p.id}">Explore Chapter &rarr;</button>
            </div>
          </article>
        `;
      }).join('');
    }

    const jdBadge = document.getElementById('hero-jd-badge');
    if (jdBadge) {
      jdBadge.textContent = 'Solar System Observatory';
    }
  }

  function buildWorldDomainExtras(pid) {
    const items = [];
    const flares = window.SOLAR_FLARE_CLASSES;
    const solarCycle = window.SOLAR_CYCLE_TELEMETRY;
    const galactic = window.GALACTIC_VECTOR;
    const metal = window.SOLAR_METALLICITY;
    const locking = window.TIDAL_LOCKING_REGIMES;
    const vanAllen = window.VAN_ALLEN_BELTS;
    const precession = window.AXIAL_PRECESSION;
    const roche = window.ROCHE_LIMIT_PHYSICS;
    const resonance = window.TIDAL_RESONANCE_DATA;
    const assists = window.GRAVITY_ASSIST_RECORDS;
    const rings = window.RING_RESONANCE_DATA;
    const titan = window.TITAN_HYDROLOGY;
    const helio = window.HELIOSPHERE_PHYSICS;

    if (pid === 'sun') {
      if (solarCycle) items.push({ title: 'Solar Activity Cycle', text: `${solarCycle.cycle25Peak}. ${solarCycle.haleCycle}.` });
      if (flares) items.push({ title: 'X-Ray Flare Scale (1 AU)', text: `M-Class: ${flares.M_Class}<br>X-Class: ${flares.X_Class}` });
      if (galactic) items.push({ title: 'Galactic Motion', text: `${galactic.galactocentricDistance} at ${galactic.circularVelocity} (${galactic.galacticYear}); Dark Matter: ${galactic.localDarkMatterDensity}.` });
      if (metal) items.push({ title: 'Primordial Metallicity', text: `${metal.photosphericIronRatio} &bull; Age: ${metal.nebularCollapseAge} &bull; Frost Line: ${metal.snowLineRadius}` });
    } else if (pid === 'moon' && locking) {
      items.push({ title: 'Spin-Orbit Coupling', text: locking.earthMoon });
    } else if (pid === 'mercury' && locking) {
      items.push({ title: 'Spin-Orbit Resonance', text: locking.mercurySun });
    } else if (pid === 'earth') {
      if (vanAllen) items.push({ title: 'Van Allen Radiation Belts', text: `<strong>Inner:</strong> ${vanAllen.innerBelt}<br><strong>Outer:</strong> ${vanAllen.outerBelt}` });
      if (precession) items.push({ title: 'Axial Precession', text: `${precession.earthCycle}. ${precession.futurePoleStar}.` });
    } else if (pid === 'mars' && roche) {
      items.push({ title: 'Roche Limit & Phobos Fate', text: roche.phobosMarsFate });
    } else if (pid === 'jupiter') {
      if (resonance) items.push({ title: 'Galilean Tidal Resonance', text: `${resonance.laplaceResonance}.<br>${resonance.ioTidalHeating}; ${resonance.europaOceanHeating}.` });
      if (assists) items.push({ title: 'Gravity-Assist Slingshots', text: `<strong>Voyager 1:</strong> ${assists.voyager1Jupiter}<br><strong>New Horizons:</strong> ${assists.newHorizonsJupiter}` });
    } else if (pid === 'saturn') {
      if (rings) items.push({ title: 'Ring Lindblad Resonances', text: `<strong>Cassini Division:</strong> ${rings.cassiniDivision}<br><strong>Encke Gap:</strong> ${rings.enckeGap}` });
      if (roche) items.push({ title: 'Fluid Roche Limit', text: roche.saturnFluidRoche });
      if (titan) items.push({ title: 'Titan Methane Hydrology', text: `${titan.surfacePressure}. ${titan.seas}.` });
      if (resonance) items.push({ title: 'Enceladus Cryovolcanism', text: resonance.enceladusPlumes });
    } else if (pid === 'neptune') {
      if (assists) items.push({ title: 'Triton Polar Deflection', text: assists.voyager2Neptune });
      if (helio) items.push({ title: 'Outer Heliosheath Gate', text: helio.heliopause });
    }

    if (!items.length) return '';
    return `
      <div class="physics-cell physics-cell-wide">
        <h4>Specialized Planetary &amp; Dynamical Telemetry</h4>
        <div class="physics-subgrid">
          ${items.map((it) => `<div class="physics-subitem"><p><strong>${it.title}:</strong> ${it.text}</p></div>`).join('')}
        </div>
      </div>
    `;
  }

  function buildPhysicsGridCells(planet) {
    const pid = planet.id;
    const phys = planet.physics || {};
    const flux = (window.SOLAR_FLUX_TELEMETRY && window.SOLAR_FLUX_TELEMETRY[pid]) || {};
    const orbVel = computeOrbitalVelocity(phys.semiMajorAU, phys.eccentricity || 0);
    const escVel = phys.massKg && phys.radiusKm ? computeEscapeVelocity(phys.massKg, phys.radiusKm) : '617.7';
    const schwarz = phys.massKg ? computeSchwarzschild(phys.massKg) : '2.95 km';
    const spectra = (window.PLANETARY_SPECTRA && window.PLANETARY_SPECTRA[pid]) ||
      'Thermal blackbody continuum and hydrogen-alpha Balmer lines.';
    const albedo = window.PLANETARY_ALBEDO && window.PLANETARY_ALBEDO[pid];
    const incl = (window.ECLIPTIC_INCLINATIONS && window.ECLIPTIC_INCLINATIONS[pid]) || (pid === 'sun' ? 'System Reference' : '5.14° to Ecliptic');
    const dipole = (window.MAGNETIC_DIPOLES && window.MAGNETIC_DIPOLES[pid]) || 'Solar Dynamo / Induced Magnetosphere';

    let contextTitle = 'Orbit & Magnetosphere';
    let contextBody = `<strong>Inclination:</strong> ${incl}<br><strong>Magnetic Dipole:</strong> ${dipole}`;
    if (pid === 'jupiter' || pid === 'saturn') {
      const moons = (window.OCEAN_MOONS_DATA || []).filter((m) => m.parent.toLowerCase() === pid);
      if (moons.length) {
        contextTitle = 'Ocean Moon Dossiers';
        contextBody = moons.map((m) => `<strong>${m.name}:</strong> ${m.oceanDepth} (${m.oceanVolume})`).join('<br>');
      }
    } else if ((pid === 'sun' || pid === 'earth') && window.LAGRANGE_POINTS) {
      contextTitle = 'Lagrange Equilibrium';
      contextBody = `<strong>L1:</strong> ${window.LAGRANGE_POINTS.L1.use}<br><strong>L2:</strong> ${window.LAGRANGE_POINTS.L2.use}`;
    }

    const albedoHtml = albedo ? `
      <div class="albedo-row">
        <span>Bond Albedo (${(albedo.bond * 100).toFixed(1)}%)</span>
        <div class="albedo-track"><div class="albedo-fill" style="width:${Math.min(100, albedo.bond * 100)}%"></div></div>
      </div>
      <div class="albedo-row">
        <span>Geometric Albedo (${(albedo.geometric * 100).toFixed(1)}%)</span>
        <div class="albedo-track"><div class="albedo-fill" style="width:${Math.min(100, albedo.geometric * 100)}%"></div></div>
      </div>
    ` : `<p>Active self-luminous G2V photosphere emission across full spectrum.</p>`;

    return `
      <div class="physics-cell">
        <h4>Solar Irradiance &amp; Flux</h4>
        <p>${flux.irradiance || '1,361 W/m²'}<br>Radiation Pressure: ${flux.radiationPressure || '4.54 µPa'}</p>
      </div>
      <div class="physics-cell">
        <h4>Orbital &amp; Relativistic Dynamics</h4>
        <p>Orbital: <strong>${orbVel} km/s</strong> &bull; Escape: <strong>${escVel} km/s</strong><br>Light Delay: ${formatLightTime(phys.lightTimeFromSunMin)} &bull; Schwarzschild: <strong>${schwarz}</strong></p>
      </div>
      <div class="physics-cell">
        <h4>Absorption Spectroscopy</h4>
        <p>${spectra}</p>
      </div>
      <div class="physics-cell">
        <h4>${contextTitle}</h4>
        ${albedoHtml}
        <p style="margin-top:0.75rem;">${contextBody}</p>
      </div>
      ${buildWorldDomainExtras(pid)}
    `;
  }

  function renderPlanetChapters() {
    const container = document.getElementById('chapters-container');
    const planets = window.PLANETS_DATA || [];
    if (!container || !planets.length) return;

    container.innerHTML = planets.map((planet, index) => {
      const prevTab = index === 0 ? { id: 'hero', name: 'Overview' } : { id: planets[index - 1].id, name: planets[index - 1].name };
      const nextTab = index === planets.length - 1 ? { id: 'compare', name: 'Compare Telemetry' } : { id: planets[index + 1].id, name: planets[index + 1].name };
      const phys = planet.physics || {};
      const earthG = phys.gravityMS2 ? (phys.gravityMS2 / 9.807) : 1.0;
      const orbVel = computeOrbitalVelocity(phys.semiMajorAU, phys.eccentricity || 0);

      const ledgerCells = [
        { k: 'Diameter', v: planet.quickFacts?.[0]?.display?.split(' (')[0] || '—' },
        { k: 'Gravity', v: `${phys.gravityMS2} m/s²` },
        { k: 'Orbital Speed', v: `${orbVel} km/s` },
        { k: 'Light Delay', v: formatLightTime(phys.lightTimeFromSunMin) }
      ].map((c) => `
        <div class="ledger-cell">
          <span class="ledger-key">${c.k}</span>
          <span class="ledger-val">${c.v}</span>
        </div>
      `).join('');

      const specRows = (planet.quickFacts || []).map((f) => `
        <div class="spec-row">
          <span class="spec-row-label">${f.label}</span>
          <span class="spec-row-val">${f.display}</span>
        </div>
      `).join('');

      const missionsHtml = (planet.missions || []).map((m) => `
        <div class="mission-row">
          <div class="mission-year">${m.year}</div>
          <div class="mission-body">
            <h4>${m.name}</h4>
            <p>${m.role}</p>
          </div>
        </div>
      `).join('');

      const anomaliesHtml = (planet.flipFacts || []).map((f) => `
        <article class="anomaly-col">
          <div class="anomaly-tag">${f.tag}</div>
          <h4>${f.hook}</h4>
          <p>${f.fact}</p>
        </article>
      `).join('');

      const essayHtml = (planet.story?.inDepth || []).map((para) => `<p>${para}</p>`).join('');
      const compHtml = (planet.story?.composition || []).map((c) => `
        <div class="comp-item">
          <span class="comp-name">${c.element}</span>
          <span class="comp-share">${c.share}</span>
        </div>
      `).join('');
      const landmarksHtml = (planet.story?.landmarks || []).map((l) => `
        <article class="landmark-card">
          <span class="landmark-metric">${l.metric}</span>
          <h4>${l.name}</h4>
          <p>${l.note}</p>
        </article>
      `).join('');

      return `
        <section
          class="planet-chapter tab-panel"
          id="${planet.id}"
          data-chapter="${planet.id}"
          role="tabpanel"
          hidden
          style="--accent:${planet.accentColor};"
          aria-label="${planet.name}"
        >
          <!-- 1. FULL-BLEED 4K PLANET STAGE -->
          <div class="chapter-stage">
            <div class="chapter-video-bg">
              <video
                class="chapter-video-element"
                data-src="${planet.videoSrc}"
                poster="${planet.posterSrc || ''}"
                autoplay
                loop
                muted
                playsinline
                preload="none"
              ></video>
              <div class="chapter-video-gradient"></div>
            </div>

            <button type="button" class="hud-toggle-btn" data-hud-toggle="${planet.id}" aria-pressed="false">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.6"/></svg>
              <span>Clean View</span>
            </button>

            <div class="chapter-stage-overlay">
              <div class="stage-title-block">
                <div class="stage-kicker">${planet.classification}</div>
                <h2 class="stage-title">${planet.name}</h2>
                <p class="stage-tagline">${planet.tagline}</p>
              </div>
              <div class="stage-ledger">${ledgerCells}</div>
            </div>
          </div>

          <!-- 2. CONTINUOUS SCROLLABLE EDITORIAL DOSSIER -->
          <div class="dossier-workspace">
            <aside class="spec-sidebar">
              <div class="spec-sidebar-header">Physical Datasheet</div>
              <div class="spec-table-list">${specRows}</div>
              <div class="weight-calc-box" data-gravity-ratio="${earthG.toFixed(4)}">
                <div class="weight-calc-top">
                  <span>Surface Weight</span>
                  <span><strong class="earth-kg-readout">70</strong> kg on Earth</span>
                </div>
                <div class="weight-calc-readout">
                  <span class="world-kg-readout">${(70 * earthG).toFixed(1)}</span> kg
                </div>
                <input type="range" min="10" max="200" value="70" class="sim-slider weight-slider" aria-label="Simulate your weight on ${planet.name}">
                <div class="weight-calc-foot">${earthG.toFixed(2)}g surface gravity</div>
              </div>
            </aside>

            <div class="dossier-main">
              <nav class="inner-tabs-bar" aria-label="${planet.name} Sections">
                <button type="button" class="inner-tab-btn active" data-inner-target="${planet.id}-chronicle">Overview</button>
                <button type="button" class="inner-tab-btn" data-inner-target="${planet.id}-structure">Atmosphere &amp; Interior</button>
                <button type="button" class="inner-tab-btn" data-inner-target="${planet.id}-landmarks">Landmarks</button>
                <button type="button" class="inner-tab-btn" data-inner-target="${planet.id}-physics">Physics &amp; Spectra</button>
                <button type="button" class="inner-tab-btn" data-inner-target="${planet.id}-missions">Missions</button>
                <button type="button" class="inner-tab-btn" data-inner-target="${planet.id}-anomalies">Phenomena</button>
              </nav>

              <section class="dossier-scroll-section" id="${planet.id}-chronicle">
                <div class="dossier-section-heading">In-Depth Brief &amp; Origin</div>
                ${essayHtml ? `<div class="deep-essay">${essayHtml}</div>` : ''}
                <div class="chronicle-grid" id="${planet.id}-structure">
                  <article class="chronicle-entry">
                    <h3>Cosmic Overview</h3>
                    <p>${planet.story.overview}</p>
                  </article>
                  <article class="chronicle-entry">
                    <h3>Atmosphere &amp; Climate</h3>
                    <p>${planet.story.atmosphere}</p>
                  </article>
                  <article class="chronicle-entry">
                    <h3>Internal Architecture</h3>
                    <p>${planet.story.structure}</p>
                  </article>
                  <article class="chronicle-entry">
                    <h3>Moons &amp; Rings</h3>
                    <p>${planet.story.moonsAndRings}</p>
                  </article>
                </div>
                ${compHtml ? `<div class="composition-strip">${compHtml}</div>` : ''}
              </section>

              ${landmarksHtml ? `
                <section class="dossier-scroll-section" id="${planet.id}-landmarks">
                  <div class="dossier-section-heading">Notable Features &amp; Landmarks</div>
                  <div class="landmarks-grid">${landmarksHtml}</div>
                </section>
              ` : ''}

              <section class="dossier-scroll-section" id="${planet.id}-physics">
                <div class="dossier-section-heading">Astrophysics &amp; Spectroscopy</div>
                <div class="physics-grid">${buildPhysicsGridCells(planet)}</div>
              </section>

              <section class="dossier-scroll-section" id="${planet.id}-missions">
                <div class="dossier-section-heading">Exploration Timeline</div>
                <div class="missions-list">${missionsHtml}</div>
              </section>

              <section class="dossier-scroll-section" id="${planet.id}-anomalies">
                <div class="dossier-section-heading">Key Scientific Phenomena</div>
                <div class="anomalies-grid">${anomaliesHtml}</div>
              </section>
            </div>
          </div>

          <!-- 3. PREV / NEXT PLANET TAB DECK -->
          <div class="planet-footer-bar">
            <div class="planet-switcher-deck">
              <button type="button" class="switcher-card prev tab-trigger" data-tab="${prevTab.id}">
                <span class="switcher-dir">&larr; Previous Tab</span>
                <span class="switcher-name">${prevTab.name}</span>
              </button>
              <button type="button" class="switcher-card next tab-trigger" data-tab="${nextTab.id}">
                <span class="switcher-dir">Next Tab &rarr;</span>
                <span class="switcher-name">${nextTab.name}</span>
              </button>
            </div>
          </div>
        </section>
      `;
    }).join('');

    // Smooth section jump anchors along continuous scrollable dossier
    container.querySelectorAll('.inner-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const main = btn.closest('.dossier-main');
        const targetId = btn.getAttribute('data-inner-target');
        const targetEl = document.getElementById(targetId);
        main?.querySelectorAll('.inner-tab-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        targetEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // HUD hide toggle on 4K stage
    container.querySelectorAll('.hud-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chapter = btn.closest('.planet-chapter');
        const hidden = chapter.classList.toggle('is-clean-video');
        btn.setAttribute('aria-pressed', String(hidden));
        const labelEl = btn.querySelector('span');
        if (labelEl) {
          labelEl.textContent = hidden ? 'Show Details' : 'Clean View';
        } else {
          btn.textContent = hidden ? 'Show Details' : 'Clean View';
        }
      });
    });

    // Weight sliders
    container.querySelectorAll('.weight-calc-box').forEach((box) => {
      const ratio = parseFloat(box.getAttribute('data-gravity-ratio') || '1');
      const slider = box.querySelector('.weight-slider');
      const earthEl = box.querySelector('.earth-kg-readout');
      const worldEl = box.querySelector('.world-kg-readout');
      slider?.addEventListener('input', () => {
        const kg = parseFloat(slider.value);
        earthEl.textContent = kg;
        worldEl.textContent = (kg * ratio).toFixed(1);
      });
    });
  }

  /* ============================================================================
     5. COMPARE LAB (#compare)
     ============================================================================ */
  function clearEphemerisTimer() {
    if (state.ephemerisTimer) {
      clearInterval(state.ephemerisTimer);
      state.ephemerisTimer = null;
    }
  }

  function renderCompareLabView(viewName) {
    clearEphemerisTimer();
    state.activeLabView = viewName;
    const stage = document.getElementById('compare-lab-stage');
    if (!stage) return;

    document.querySelectorAll('#compare .subtab-btn').forEach((btn) => {
      const match = btn.getAttribute('data-lab') === viewName;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-selected', String(match));
    });

    const planets = window.PLANETS_DATA || [];

    if (viewName === 'versus') {
      const leftP = getPlanetById(state.vsLeft) || planets[4];
      const rightP = getPlanetById(state.vsRight) || planets[6];
      const optionsMenuHtml = (selId) => planets.map((p) => `
        <button type="button" class="vs-picker-option ${p.id === selId ? 'is-selected' : ''}" data-world-id="${p.id}" role="option" aria-selected="${p.id === selId}">
          <span class="vs-opt-name">
            <span class="vs-opt-dot" style="background:${p.accentColor}"></span>
            <span>${p.name}</span>
          </span>
        </button>
      `).join('');

      const buildSpecimen = (p, side) => `
        <div class="vs-specimen ${side}" style="--spec-accent:${p.accentColor};--spec-glow:${p.glowColor || 'rgba(255,255,255,0.12)'};">
          <div class="vs-picker-wrap" data-picker-side="${side}">
            <button type="button" id="vs-select-${side}" class="vs-picker-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="Select ${side} world">
              <span>${p.name}</span>
              <svg class="vs-select-caret" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            <div class="vs-picker-menu" role="listbox" aria-label="${side} world options">
              ${optionsMenuHtml(p.id)}
            </div>
          </div>
          <span class="vs-specimen-class">${p.classification}</span>
          <div class="vs-portal">
            <img src="videos/thumbs/${p.id}_3d_cinema.jpg" alt="${p.name}" class="vs-portal-img" decoding="async">
          </div>
        </div>
      `;

      const lp = leftP.physics || {};
      const rp = rightP.physics || {};
      const lRad = lp.radiusKm || 0;
      const rRad = rp.radiusKm || 0;
      const scaleRatioText = (lRad && rRad)
        ? (rRad >= lRad
          ? `${(rRad / lRad).toFixed(1)}× wider`
          : `${(lRad / rRad).toFixed(1)}× wider`)
        : 'Equal scale';

      const lOrb = lp.semiMajorAU ? parseFloat(computeOrbitalVelocity(lp.semiMajorAU, lp.eccentricity || 0)) : 0;
      const rOrb = rp.semiMajorAU ? parseFloat(computeOrbitalVelocity(rp.semiMajorAU, rp.eccentricity || 0)) : 0;
      const lEsc = lp.massKg ? parseFloat(computeEscapeVelocity(lp.massKg, lp.radiusKm)) : 0;
      const rEsc = rp.massKg ? parseFloat(computeEscapeVelocity(rp.massKg, rp.radiusKm)) : 0;
      const lGrav = lp.gravityMS2 || 0;
      const rGrav = rp.gravityMS2 || 0;
      const lAu = lp.semiMajorAU || 0;
      const rAu = rp.semiMajorAU || 0;
      const lMoons = lp.moonsCount || 0;
      const rMoons = rp.moonsCount || 0;

      const metrics = [
        {
          label: 'Surface Gravity',
          lv: `${lGrav} m/s² (${(lGrav / 9.807).toFixed(2)}g)`,
          rv: `${rGrav} m/s² (${(rGrav / 9.807).toFixed(2)}g)`,
          ln: lGrav, rn: rGrav
        },
        {
          label: 'Mean Radius',
          lv: `${lRad.toLocaleString()} km`,
          rv: `${rRad.toLocaleString()} km`,
          ln: lRad, rn: rRad
        },
        {
          label: 'Orbital Speed',
          lv: lp.semiMajorAU ? `${lOrb.toFixed(2)} km/s` : 'Galactic center',
          rv: rp.semiMajorAU ? `${rOrb.toFixed(2)} km/s` : 'Galactic center',
          ln: lOrb, rn: rOrb
        },
        {
          label: 'Escape Speed',
          lv: lEsc ? `${lEsc.toFixed(2)} km/s` : '—',
          rv: rEsc ? `${rEsc.toFixed(2)} km/s` : '—',
          ln: lEsc, rn: rEsc
        },
        {
          label: 'Solar Distance',
          lv: `${lAu} AU (${formatLightTime(lp.lightTimeFromSunMin)})`,
          rv: `${rAu} AU (${formatLightTime(rp.lightTimeFromSunMin)})`,
          ln: lAu, rn: rAu
        },
        {
          label: 'Known Moons',
          lv: `${lMoons}`,
          rv: `${rMoons}`,
          ln: lMoons, rn: rMoons
        }
      ];

      const ledgerHtml = metrics.map((m) => {
        const maxVal = Math.max(m.ln, m.rn, 0);
        const lPct = maxVal > 0 ? Math.max(4, Math.round((m.ln / maxVal) * 100)) : 0;
        const rPct = maxVal > 0 ? Math.max(4, Math.round((m.rn / maxVal) * 100)) : 0;
        return `
          <div class="vs-ledger-row">
            <div class="vs-ledger-vals">
              <span class="vs-val left ${m.ln >= m.rn ? 'is-leading' : ''}">${m.lv}</span>
              <span class="vs-metric-name">${m.label}</span>
              <span class="vs-val right ${m.rn >= m.ln ? 'is-leading' : ''}">${m.rv}</span>
            </div>
            <div class="vs-bars" aria-hidden="true">
              <div class="vs-bar-track left"><div class="vs-bar-fill" style="width:${m.ln > 0 ? lPct : 0}%;background:${leftP.accentColor};"></div></div>
              <div class="vs-bar-track right"><div class="vs-bar-fill" style="width:${m.rn > 0 ? rPct : 0}%;background:${rightP.accentColor};"></div></div>
            </div>
          </div>
        `;
      }).join('');

      const maxR = Math.max(lRad, rRad, 1);
      const lOrbPx = Math.max(5, Math.round((lRad / maxR) * 68));
      const rOrbPx = Math.max(5, Math.round((rRad / maxR) * 68));
      const auPos = (au) => Math.min(98, Math.max(2, Math.sqrt(Math.max(0, au) / 30.05) * 96 + 2));
      const lAuPos = auPos(lAu);
      const rAuPos = auPos(rAu);
      const edgeClass = (pos) => (pos < 14 ? 'edge-left' : pos > 84 ? 'edge-right' : '');

      stage.innerHTML = `
        <div class="vs-duo-stage">
          ${buildSpecimen(leftP, 'left')}
          <div class="vs-center-axis">
            <span class="vs-vs-glyph">vs</span>
            <span class="vs-ratio-note">${scaleRatioText}</span>
          </div>
          ${buildSpecimen(rightP, 'right')}
        </div>
        <div class="vs-scale-strip">
          <div class="vs-scale-card">
            <div class="vs-scale-kicker">
              <span>Proportional Diameter</span>
              <span>${scaleRatioText}</span>
            </div>
            <div class="vs-discs-row">
              <div class="vs-disc-unit">
                <div class="vs-disc-frame">
                  <div class="vs-disc-orb" style="width:${lOrbPx}px;height:${lOrbPx}px;background:${leftP.accentColor};"></div>
                </div>
                <div class="vs-disc-meta">
                  <span class="vs-disc-name">${leftP.name}</span>
                  <span class="vs-disc-size">${(lRad * 2).toLocaleString()} km</span>
                </div>
              </div>
              <div class="vs-disc-unit">
                <div class="vs-disc-frame">
                  <div class="vs-disc-orb" style="width:${rOrbPx}px;height:${rOrbPx}px;background:${rightP.accentColor};"></div>
                </div>
                <div class="vs-disc-meta">
                  <span class="vs-disc-name">${rightP.name}</span>
                  <span class="vs-disc-size">${(rRad * 2).toLocaleString()} km</span>
                </div>
              </div>
            </div>
          </div>
          <div class="vs-scale-card vs-au-ruler">
            <div class="vs-scale-kicker">
              <span>Heliocentric Distance Scale</span>
              <span>${lAu} AU &harr; ${rAu} AU</span>
            </div>
            <div class="vs-au-track">
              <div class="vs-au-line"></div>
              <div class="vs-au-pin top ${edgeClass(lAuPos)}" style="left:${lAuPos.toFixed(1)}%;">
                <span class="vs-au-tag">${leftP.name.replace('The ', '')} (${lAu} AU)</span>
                <span class="vs-au-dot" style="background:${leftP.accentColor};"></span>
              </div>
              <div class="vs-au-pin bottom ${edgeClass(rAuPos)}" style="left:${rAuPos.toFixed(1)}%;">
                <span class="vs-au-dot" style="background:${rightP.accentColor};"></span>
                <span class="vs-au-tag">${rightP.name.replace('The ', '')} (${rAu} AU)</span>
              </div>
            </div>
            <div class="vs-au-axis-labels">
              <span>0 AU (Sol)</span>
              <span>1 AU (Earth)</span>
              <span>5.2 AU (Jupiter)</span>
              <span>19.2 AU</span>
              <span>30.1 AU (Neptune)</span>
            </div>
          </div>
        </div>
        <div class="vs-ledger">${ledgerHtml}</div>
        <div class="vs-actions-row">
          <button type="button" class="vs-explore-link tab-trigger" data-tab="${leftP.id}">Open ${leftP.name} &rarr;</button>
          <button type="button" class="vs-explore-link tab-trigger" data-tab="${rightP.id}">Open ${rightP.name} &rarr;</button>
        </div>
      `;

      stage.querySelectorAll('.vs-picker-wrap').forEach((wrap) => {
        const side = wrap.getAttribute('data-picker-side');
        const btn = wrap.querySelector('.vs-picker-btn');
        btn?.addEventListener('click', (e) => {
          e.stopPropagation();
          const willOpen = !wrap.classList.contains('open');
          stage.querySelectorAll('.vs-picker-wrap').forEach((other) => {
            other.classList.remove('open');
            other.querySelector('.vs-picker-btn')?.setAttribute('aria-expanded', 'false');
          });
          wrap.classList.toggle('open', willOpen);
          btn.setAttribute('aria-expanded', String(willOpen));
        });
        wrap.querySelectorAll('.vs-picker-option').forEach((opt) => {
          opt.addEventListener('click', () => {
            const worldId = opt.getAttribute('data-world-id');
            if (side === 'left') state.vsLeft = worldId;
            else state.vsRight = worldId;
            renderCompareLabView('versus');
          });
        });
      });

      syncActiveVideoPlayback(state.activeTab);
      return;
    }

    if (viewName === 'matrices') {
      const terr = window.TERRESTRIAL_COMPARISON || [];
      const giants = window.GIANTS_COMPARISON || [];
      stage.innerHTML = `
        <div class="mono-kicker" style="margin-bottom:0.8rem;">Inner Terrestrial Worlds</div>
        <div class="matrix-table-wrap">
          <table class="matrix-table">
            <thead><tr><th>World</th><th>Mass</th><th>Radius</th><th>Density</th><th>Gravity</th><th>Atmosphere</th><th>Magnetic Field</th></tr></thead>
            <tbody>${terr.map((r) => `<tr><td><strong>${r.name}</strong></td><td>${r.mass}</td><td>${r.radius}</td><td>${r.density}</td><td>${r.gravity}</td><td>${r.atmosphere}</td><td>${r.magneticField}</td></tr>`).join('')}</tbody>
          </table>
        </div>
        <div class="mono-kicker" style="margin-bottom:0.8rem;">Outer Gas &amp; Ice Giants</div>
        <div class="matrix-table-wrap">
          <table class="matrix-table">
            <thead><tr><th>World</th><th>Class</th><th>Mass</th><th>Radius</th><th>Density</th><th>Gravity</th><th>Magnetic Field</th><th>Moons</th></tr></thead>
            <tbody>${giants.map((r) => `<tr><td><strong>${r.name}</strong></td><td>${r.type}</td><td>${r.mass}</td><td>${r.radius}</td><td>${r.density}</td><td>${r.gravity}</td><td>${r.magneticField}</td><td>${r.moons}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      `;
      syncActiveVideoPlayback(state.activeTab);
      return;
    }

    if (viewName === 'moons') {
      const moons = window.OCEAN_MOONS_DATA || [];
      const dwarfs = window.DWARF_PLANETS_DATA || [];
      const locking = window.TIDAL_LOCKING_REGIMES || {};
      const res = window.TIDAL_RESONANCE_DATA || {};
      const titan = window.TITAN_HYDROLOGY || {};
      const oort = window.OORT_CLOUD_DOSSIER || {};
      stage.innerHTML = `
        <div class="mono-kicker" style="margin-bottom:0.8rem;">Subsurface Ocean Moons</div>
        <div class="lab-cards-grid">
          ${moons.map((m) => `
            <div class="lab-card">
              <span class="lab-card-tag">${m.parent} System</span>
              <h4>${m.name}</h4>
              <p><strong>Ocean:</strong> ${m.oceanDepth} (${m.oceanVolume})<br><strong>Energy:</strong> ${m.energySource}</p>
            </div>
          `).join('')}
        </div>
        <div class="mono-kicker" style="margin-bottom:0.8rem;">Trans-Neptunian Dwarf Worlds</div>
        <div class="lab-cards-grid">
          ${dwarfs.map((d) => `
            <div class="lab-card">
              <span class="lab-card-tag">${d.semiMajorAU} AU &bull; ${d.diameter}</span>
              <h4>${d.name}</h4>
              <p>${d.anomaly}</p>
            </div>
          `).join('')}
        </div>
        <div class="mono-kicker" style="margin-bottom:0.8rem;">Orbital Resonances, Titan Seas &amp; Oort Cloud</div>
        <div class="lab-cards-grid">
          <div class="lab-card">
            <span class="lab-card-tag">Spin-Orbit Coupling</span>
            <h4>Tidal Locking Regimes</h4>
            <p><strong>Earth–Moon:</strong> ${locking.earthMoon || ''}<br><strong>Pluto–Charon:</strong> ${locking.plutoCharon || ''}<br><strong>Mercury–Sun:</strong> ${locking.mercurySun || ''}</p>
          </div>
          <div class="lab-card">
            <span class="lab-card-tag">4 : 2 : 1 Resonance &amp; Cryovolcanism</span>
            <h4>Tidal Heating &amp; Titan</h4>
            <p><strong>Laplace:</strong> ${res.laplaceResonance || ''}<br><strong>Io Flux:</strong> ${res.ioTidalHeating || ''}<br><strong>Titan Seas:</strong> ${titan.seas || ''}</p>
          </div>
          <div class="lab-card">
            <span class="lab-card-tag">2,000 – 100,000 AU Reservoir</span>
            <h4>Oort Cloud Dossier</h4>
            <p><strong>Inner Hills:</strong> ${oort.innerHillsCloud || ''}<br><strong>Outer Shell:</strong> ${oort.outerSphericalCloud || ''}<br><strong>Mass:</strong> ${oort.massEstimate || ''}</p>
          </div>
        </div>
      `;
      syncActiveVideoPlayback(state.activeTab);
      return;
    }

    if (viewName === 'exoplanets') {
      const exos = window.EXOPLANET_BENCHMARKS || [];
      const probes = window.INTERSTELLAR_TRAJECTORIES || {};
      const helio = window.HELIOSPHERE_PHYSICS || {};
      const assists = window.GRAVITY_ASSIST_RECORDS || {};
      const gal = window.GALACTIC_VECTOR || {};
      const metal = window.SOLAR_METALLICITY || {};
      stage.innerHTML = `
        <div class="lab-card" style="border-top:1px solid var(--line-strong);border-bottom:1px solid var(--line-subtle);padding:1.4rem 0;margin-bottom:2.2rem;">
          <span class="lab-card-tag">Habitable Zone Simulator (<span id="hz-lum-readout">1.00</span> L<sub>&odot;</sub>)</span>
          <h4>Circumstellar Liquid-Water Zone Boundaries</h4>
          <input type="range" id="hz-lum-slider" min="0.05" max="4.0" step="0.05" value="1.0" class="sim-slider" style="margin:0.65rem 0;">
          <p id="hz-bounds-output" style="font-family:var(--font-numeric);font-variant-numeric:tabular-nums;color:#fff;">Habitable Ring: 0.95 AU — 1.37 AU</p>
        </div>
        <div class="mono-kicker" style="margin-bottom:0.8rem;">Habitable Exoplanet Benchmarks</div>
        <div class="lab-cards-grid">
          ${exos.map((e) => `
            <div class="lab-card">
              <span class="lab-card-tag">ESI ${(e.habitabilityIndex * 100).toFixed(0)}% &bull; ${e.hostStar}</span>
              <h4>${e.name}</h4>
              <p>Mass: ${e.mass} &bull; Orbit: ${e.orbitalPeriod} &bull; Eq Temp: ${e.equilibriumTemp}</p>
            </div>
          `).join('')}
        </div>
        <div class="mono-kicker" style="margin-bottom:0.8rem;">Interstellar Probes</div>
        <div class="lab-cards-grid">
          ${Object.entries(probes).map(([k, v]) => {
            const probeTitles = {
              voyager1: 'Voyager 1',
              voyager2: 'Voyager 2',
              newHorizons: 'New Horizons',
              pioneer10: 'Pioneer 10'
            };
            return `
              <div class="lab-card">
                <span class="lab-card-tag">${v.distance} &bull; ${v.velocity}</span>
                <h4>${probeTitles[k] || k}</h4>
                <p>Heading: ${v.heading}<br>Heliopause: ${v.crossedHeliopause}</p>
              </div>
            `;
          }).join('')}
        </div>
        <div class="mono-kicker" style="margin-bottom:0.8rem;">Heliosphere Boundary, Gravity Assists &amp; Galactic Context</div>
        <div class="lab-cards-grid">
          <div class="lab-card">
            <span class="lab-card-tag">Solar Wind Termination (~85 – 121 AU)</span>
            <h4>Heliospheric Boundary Physics</h4>
            <p><strong>Termination Shock:</strong> ${helio.terminationShock || ''}<br><strong>Heliopause:</strong> ${helio.heliopause || ''}<br><strong>Plasma Jump:</strong> ${helio.plasmaDensityJump || ''}</p>
          </div>
          <div class="lab-card">
            <span class="lab-card-tag">Delta-V Slingshot Mechanics</span>
            <h4>Planetary Gravity Assists</h4>
            <p><strong>Voyager 1:</strong> ${assists.voyager1Jupiter || ''}<br><strong>New Horizons:</strong> ${assists.newHorizonsJupiter || ''}<br><strong>Cassini:</strong> ${assists.cassiniVenusVenusEarthJupiter || ''}</p>
          </div>
          <div class="lab-card">
            <span class="lab-card-tag">Orion Spur &amp; Nebula Baseline</span>
            <h4>Galactic &amp; Solar Baseline</h4>
            <p><strong>Galactocentric Orbit:</strong> ${gal.galactocentricDistance || ''} (${gal.galacticYear || ''})<br><strong>Metallicity:</strong> ${metal.photosphericIronRatio || ''}<br><strong>Snow Line:</strong> ${metal.snowLineRadius || ''}</p>
          </div>
        </div>
      `;

      const hzSlider = document.getElementById('hz-lum-slider');
      hzSlider?.addEventListener('input', () => {
        const lum = parseFloat(hzSlider.value);
        document.getElementById('hz-lum-readout').textContent = lum.toFixed(2);
        document.getElementById('hz-bounds-output').textContent =
          `Habitable Ring: ${Math.sqrt(lum / 1.1).toFixed(2)} AU — ${Math.sqrt(lum / 0.53).toFixed(2)} AU`;
      });
      syncActiveVideoPlayback(state.activeTab);
      return;
    }

    if (viewName === 'transit') {
      const roche = window.ROCHE_LIMIT_PHYSICS || {};
      const signalTargets = [
        { id: 'moon', label: 'The Moon (Perigee / Mean)', oneWaySec: 1.28, distLabel: '384,400 km (0.0026 AU)' },
        { id: 'venus', label: 'Venus (Closest Conjunction)', oneWaySec: 138, distLabel: '41.4M km (0.277 AU)' },
        { id: 'sun', label: 'The Sun (Photosphere)', oneWaySec: 499, distLabel: '149.6M km (1.000 AU)' },
        { id: 'mars', label: 'Mars (Mean Orbital Distance)', oneWaySec: 760, distLabel: '227.9M km (1.524 AU)' },
        { id: 'jupiter', label: 'Jupiter (Average Baseline)', oneWaySec: 2597, distLabel: '778.5M km (5.204 AU)' },
        { id: 'saturn', label: 'Saturn (Ring Plane)', oneWaySec: 4781, distLabel: '1.434B km (9.582 AU)' },
        { id: 'uranus', label: 'Uranus (Ice Frontier)', oneWaySec: 9591, distLabel: '2.875B km (19.22 AU)' },
        { id: 'neptune', label: 'Neptune (Outer Planet)', oneWaySec: 14995, distLabel: '4.495B km (30.05 AU)' },
        { id: 'pluto', label: 'Pluto (Kuiper Belt)', oneWaySec: 19701, distLabel: '5.906B km (39.48 AU)' },
        { id: 'voyager1', label: 'Voyager 1 (Interstellar Medium)', oneWaySec: 81338, distLabel: '24.38B km (163.0 AU)' }
      ];

      function fmtSec(sec) {
        if (sec < 60) return `${sec.toFixed(2)} s`;
        const h = Math.floor(sec / 3600);
        const m = Math.floor((sec % 3600) / 60);
        const s = Math.round(sec % 60);
        return h > 0 ? `${h}h ${m}m ${s}s` : `${m}m ${s}s`;
      }

      stage.innerHTML = `
        <div class="transit-stage-grid">
          <div class="transit-video-card">
            <div class="transit-video-wrap">
              <video
                id="to-mars-video"
                class="transit-video"
                data-src="videos/to_mars.mp4"
                poster="videos/mars_3d_cinema.jpg"
                loop
                muted
                playsinline
                preload="none"
              ></video>
            </div>
            <h3 class="transit-card-title">Earth &rarr; Mars Hohmann Transfer</h3>
            <p class="transit-card-copy">Minimum-energy elliptical interplanetary transfer intersects Mars after roughly 180&deg; of heliocentric travel during alignment windows occurring every ~26 months. ${roche.phobosMarsFate ? 'At arrival, inner moon Phobos sits near decay: ' + roche.phobosMarsFate + '.' : ''}</p>
            <div class="transit-metrics-row">
              <div>
                <span class="transit-metric-val">~259 Days</span>
                <span class="transit-metric-key">One-Way Cruise Duration</span>
              </div>
              <div>
                <span class="transit-metric-val">~2.94 km/s</span>
                <span class="transit-metric-key">Trans-Mars Injection &Delta;v</span>
              </div>
              <div>
                <span class="transit-metric-val">~780 Days</span>
                <span class="transit-metric-key">Synodic Launch Window</span>
              </div>
            </div>
          </div>

          <div class="signal-sim-card">
            <div class="ephemeris-bar">
              <span>Live Julian Ephemeris</span>
              <strong id="live-jd-readout">JD ${getCurrentJulianDate().toFixed(5)}</strong>
            </div>

            <div>
              <h3 class="transit-card-title" style="font-size:1.5rem;">Deep Space Radio Ping</h3>
              <p class="transit-card-copy">Calculate one-way photon propagation and round-trip mission command latency at speed <em>c</em> (299,792.458 km/s).</p>
            </div>

            <div class="signal-controls-row">
              <select id="signal-target-select" class="signal-select" aria-label="Select deep space radio target">
                ${signalTargets.map((t, i) => `<option value="${i}" ${t.id === 'mars' ? 'selected' : ''}>${t.label}</option>`).join('')}
              </select>
              <button type="button" id="signal-ping-btn" class="signal-ping-btn">Transmit Signal</button>
            </div>

            <div class="signal-track-box">
              <div class="signal-track-ends">
                <span>Earth Deep Space Network</span>
                <span id="signal-dest-label">Mars (Mean Orbital Distance)</span>
              </div>
              <div class="signal-track-bar">
                <div class="signal-beam" id="signal-beam" style="width:100%;"></div>
              </div>
            </div>

            <div class="signal-readout-grid">
              <div>
                <span class="transit-metric-val" id="sig-oneway">12m 40s</span>
                <span class="transit-metric-key">One-Way Light Time</span>
              </div>
              <div>
                <span class="transit-metric-val" id="sig-rtt">25m 20s</span>
                <span class="transit-metric-key">Round-Trip Command Delay</span>
              </div>
              <div>
                <span class="transit-metric-val" id="sig-dist">227.9M km (1.524 AU)</span>
                <span class="transit-metric-key">Mean Signal Path</span>
              </div>
            </div>
          </div>
        </div>
      `;

      const sel = document.getElementById('signal-target-select');
      const beam = document.getElementById('signal-beam');
      const updateSignalReadout = (animate) => {
        const t = signalTargets[parseInt(sel?.value || '3', 10)] || signalTargets[3];
        document.getElementById('signal-dest-label').textContent = t.label;
        document.getElementById('sig-oneway').textContent = fmtSec(t.oneWaySec);
        document.getElementById('sig-rtt').textContent = fmtSec(t.oneWaySec * 2);
        document.getElementById('sig-dist').textContent = t.distLabel;
        if (beam && animate) {
          beam.style.transition = 'none';
          beam.style.width = '0%';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              beam.style.transition = 'width 1.1s cubic-bezier(0.22, 1, 0.36, 1)';
              beam.style.width = '100%';
            });
          });
        }
      };

      sel?.addEventListener('change', () => updateSignalReadout(true));
      document.getElementById('signal-ping-btn')?.addEventListener('click', () => updateSignalReadout(true));

      state.ephemerisTimer = setInterval(() => {
        if (state.activeTab !== 'compare' || state.activeLabView !== 'transit') return;
        const jdEl = document.getElementById('live-jd-readout');
        if (jdEl) jdEl.textContent = `JD ${getCurrentJulianDate().toFixed(5)}`;
      }, 1000);

      syncActiveVideoPlayback(state.activeTab);
    }
  }

  function closeAllVsPickers() {
    document.querySelectorAll('#compare-lab-stage .vs-picker-wrap.open').forEach((w) => {
      w.classList.remove('open');
      w.querySelector('.vs-picker-btn')?.setAttribute('aria-expanded', 'false');
    });
  }

  function initCompareLab() {
    document.querySelectorAll('#compare .subtab-btn').forEach((btn) => {
      btn.addEventListener('click', () => renderCompareLabView(btn.getAttribute('data-lab')));
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.vs-picker-wrap')) closeAllVsPickers();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllVsPickers();
    });
    renderCompareLabView('versus');
  }

  /* ============================================================================
     6. SEARCH MODAL & QUIZ ENGINE
     ============================================================================ */
  function initSearchModal() {
    const modal = document.getElementById('search-modal');
    const input = document.getElementById('archive-search-input');
    const results = document.getElementById('search-results-list');
    if (!modal || !input || !results) return;

    const corpus = [];
    (window.PLANETS_DATA || []).forEach((p) => {
      const landmarks = p.story?.landmarks || [];
      const missions = p.missions || [];
      const flipText = (p.flipFacts || []).map((f) => `${f.hook} ${f.fact}`).join(' ');
      corpus.push({
        tab: p.id,
        title: p.name,
        sub: `${p.classification} — ${p.tagline}`,
        cta: 'Open World →',
        blob: `${p.name} ${p.classification} ${p.tagline} ${p.story.overview} ${p.story.atmosphere} ${p.story.structure} ${flipText}`.toLowerCase()
      });

      missions.forEach((m) => {
        corpus.push({
          tab: p.id,
          scrollTargetId: `${p.id}-missions`,
          title: `${m.name} (${p.name})`,
          sub: `${m.year} Mission — ${m.role}`,
          cta: 'Mission →',
          blob: `${m.name} ${m.year} ${m.role} ${p.name} mission spacecraft`.toLowerCase()
        });
      });

      landmarks.forEach((l) => {
        corpus.push({
          tab: p.id,
          scrollTargetId: `${p.id}-landmarks`,
          title: `${l.name} (${p.name})`,
          sub: `${l.metric} — ${l.note}`,
          cta: 'Landmark →',
          blob: `${l.name} ${l.metric} ${l.note} ${p.name} landmark feature`.toLowerCase()
        });
      });
    });

    (window.OCEAN_MOONS_DATA || []).forEach((m) => {
      corpus.push({
        tab: 'compare',
        compareLab: 'moons',
        title: `${m.name} (${m.parent} System)`,
        sub: `Subsurface Ocean Moon — ${m.oceanDepth} (${m.oceanVolume})`,
        cta: 'Moons & Dwarfs →',
        blob: `${m.name} ${m.parent} ocean moon ${m.oceanDepth} ${m.energySource} tidal`.toLowerCase()
      });
    });

    (window.DWARF_PLANETS_DATA || []).forEach((d) => {
      corpus.push({
        tab: 'compare',
        compareLab: 'moons',
        title: `${d.name} (Dwarf Planet)`,
        sub: `${d.semiMajorAU} AU • ${d.diameter} — ${d.anomaly}`,
        cta: 'Moons & Dwarfs →',
        blob: `${d.name} dwarf kuiper belt ${d.anomaly}`.toLowerCase()
      });
    });

    (window.EXOPLANET_BENCHMARKS || []).forEach((e) => {
      corpus.push({
        tab: 'compare',
        compareLab: 'exoplanets',
        title: `${e.name} (Exoplanet)`,
        sub: `ESI ${(e.habitabilityIndex * 100).toFixed(0)}% • ${e.hostStar} • ${e.orbitalPeriod}`,
        cta: 'Exoplanets →',
        blob: `${e.name} ${e.hostStar} exoplanet habitable zone`.toLowerCase()
      });
    });

    corpus.push(
      { tab: 'compare', compareLab: 'versus', title: 'Compare Telemetry Lab', sub: 'Side-by-Side Scale Discs, AU Ruler & World Matrix', cta: 'Compare →', blob: 'compare vs versus matrix diameter scale distance ruler' },
      { tab: 'compare', compareLab: 'moons', title: 'Oort Cloud & Tidal Regimes', sub: 'Inner Hills Cloud, Pluto-Charon Lock & Titan Methane Seas', cta: 'Moons & Dwarfs →', blob: 'oort cloud hills tidal lock pluto charon titan kraken mare cassini division' },
      { tab: 'compare', compareLab: 'exoplanets', title: 'Heliosphere, Voyager Probes & Gravity Assists', sub: 'Termination Shock, Heliopause ~121 AU, VVEJ Delta-V', cta: 'Boundary →', blob: 'heliopause heliosphere termination shock voyager pioneer new horizons gravity assist galactic vector' },
      { tab: 'compare', compareLab: 'transit', title: 'Mars Hohmann Transit & Radio Signal Delay', sub: '8.5-Month Transfer Video, Light-Speed Delay & Live Julian Date', cta: 'Transit & Signals →', blob: 'transit hohmann mars signal delay radio ping light speed julian date ephemeris roche phobos' },
      { tab: 'quiz', quizMode: 'kids', title: 'Explorer Quiz (Kids)', sub: '12 Timed Solar System Questions', cta: 'Start Quiz →', blob: 'quiz explorer kids test assessment' },
      { tab: 'quiz', quizMode: 'adults', title: 'Astrophysicist Quiz (Adults)', sub: '12 Deep Astrophysics & Orbital Mechanics Questions', cta: 'Start Quiz →', blob: 'quiz astrophysicist adults test orbital mechanics' }
    );

    let lastMatched = [];
    function render(q) {
      const term = (q || '').toLowerCase().trim();
      const matched = term ? corpus.filter((item) => item.blob.includes(term)).slice(0, 12) : corpus.slice(0, 6);
      lastMatched = matched;
      if (!matched.length) {
        const empty = document.createElement('div');
        empty.style.cssText = 'padding:1.2rem;color:var(--text-muted);text-align:center;';
        empty.textContent = `No matches for "${q}"`;
        results.replaceChildren(empty);
        return;
      }
      results.innerHTML = matched.map((m, idx) => `
        <button type="button" class="search-result-item" data-search-idx="${idx}">
          <div>
            <strong>${m.title}</strong>
            <div class="search-res-sub">${m.sub}</div>
          </div>
          <span class="search-res-cta">${m.cta || 'Open Tab →'}</span>
        </button>
      `).join('');

      results.querySelectorAll('.search-result-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = lastMatched[parseInt(btn.getAttribute('data-search-idx'), 10)];
          closeModal();
          if (item) {
            switchTab(item.tab, {
              scrollTargetId: item.scrollTargetId,
              compareLab: item.compareLab,
              quizMode: item.quizMode
            });
          }
        });
      });
    }

    function openModal() {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      input.value = '';
      render('');
      setTimeout(() => input.focus(), 20);
    }

    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }

    document.getElementById('open-search-btn')?.addEventListener('click', openModal);
    document.getElementById('close-search-btn')?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    input.addEventListener('input', () => render(input.value));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') results.querySelector('.search-result-item')?.click();
      else if (e.key === 'Escape') closeModal();
    });

    window.openArchiveSearchModal = openModal;
    window.closeArchiveSearchModal = closeModal;
  }

  function initQuizEngine() {
    const quizData = window.QUIZ_DATA;
    if (!quizData) return;

    const qCard = document.getElementById('quiz-question-card');
    const rCard = document.getElementById('quiz-results-card');
    const qCounter = document.getElementById('quiz-question-counter');
    const streakEl = document.getElementById('streak-badge');
    const bestEl = document.getElementById('best-score-display');
    const scoreEl = document.getElementById('quiz-score-counter');
    const timerNum = document.getElementById('timer-number');
    const timerFill = document.getElementById('timer-fill');
    const qText = document.getElementById('quiz-question-text');
    const grid = document.getElementById('quiz-options-grid');
    const fbBox = document.getElementById('quiz-feedback-box');
    const fbStatus = document.getElementById('feedback-status');
    const fbText = document.getElementById('feedback-text');
    const fbJumpBtn = document.getElementById('quiz-planet-jump-btn');
    const nextBtn = document.getElementById('quiz-next-btn');
    const restartBtn = document.getElementById('quiz-restart-btn');
    const kidsBtn = document.getElementById('btn-mode-kids');
    const adultsBtn = document.getElementById('btn-mode-adults');
    if (!qCard || !grid) return;

    const getBest = (m) => parseInt(localStorage.getItem(`living_archive_best_${m}`) || '0', 10);
    const setBest = (m, s) => { if (s > getBest(m)) localStorage.setItem(`living_archive_best_${m}`, String(s)); };

    function shuffle(arr) {
      const c = [...arr];
      for (let i = c.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [c[i], c[j]] = [c[j], c[i]];
      }
      return c;
    }

    function startQuiz(mode) {
      state.quizMode = mode;
      state.quizQuestions = shuffle(quizData[mode] || quizData.kids || []);
      state.quizIndex = 0;
      state.quizScore = 0;
      state.quizStreak = 0;
      state.quizAnswered = false;

      kidsBtn?.classList.toggle('active', mode === 'kids');
      adultsBtn?.classList.toggle('active', mode === 'adults');
      if (bestEl) bestEl.textContent = `Best ${getBest(mode)} / ${state.quizQuestions.length}`;

      qCard.style.display = 'block';
      rCard.style.display = 'none';
      renderQ();
    }

    function renderQ() {
      state.quizAnswered = false;
      clearInterval(state.quizTimerInterval);
      const q = state.quizQuestions[state.quizIndex];
      if (!q) { showResults(); return; }

      qCounter.textContent = `${state.quizIndex + 1} / ${state.quizQuestions.length}`;
      streakEl.textContent = `Streak ${state.quizStreak}`;
      scoreEl.textContent = `Score ${state.quizScore}`;
      qText.textContent = q.question;
      fbBox.style.display = 'none';
      if (fbJumpBtn) fbJumpBtn.hidden = true;
      nextBtn.style.display = 'none';

      grid.innerHTML = '';
      ['A', 'B', 'C', 'D'].forEach((letter, idx) => {
        if (q.options[idx] === undefined) return;
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.type = 'button';
        btn.innerHTML = `<span class="option-key">${letter}</span><span>${q.options[idx]}</span>`;
        btn.addEventListener('click', () => handleAns(idx, btn));
        grid.appendChild(btn);
      });

      state.quizTimeRemaining = 20;
      timerNum.textContent = '20';
      timerFill.style.strokeDashoffset = '0';
      state.quizTimerInterval = setInterval(() => {
        if (state.activeTab !== 'quiz') return;
        state.quizTimeRemaining--;
        timerNum.textContent = String(state.quizTimeRemaining);
        timerFill.style.strokeDashoffset = String(110 * (1 - state.quizTimeRemaining / 20));
        if (state.quizTimeRemaining <= 0) {
          clearInterval(state.quizTimerInterval);
          if (!state.quizAnswered) handleAns(-1, null);
        }
      }, 1000);
    }

    function handleAns(selIdx, clickedBtn) {
      if (state.quizAnswered) return;
      state.quizAnswered = true;
      clearInterval(state.quizTimerInterval);

      const q = state.quizQuestions[state.quizIndex];
      const ok = selIdx === q.answer;
      grid.querySelectorAll('.option-btn').forEach((b, idx) => {
        b.disabled = true;
        if (idx === q.answer) b.classList.add('is-correct');
      });

      if (ok) {
        state.quizScore++;
        state.quizStreak++;
        clickedBtn?.classList.add('is-correct');
        fbStatus.textContent = 'Correct';
        fbStatus.className = 'feedback-status correct';
      } else {
        state.quizStreak = 0;
        clickedBtn?.classList.add('is-wrong');
        fbStatus.textContent = selIdx === -1 ? 'Time Expired' : 'Incorrect';
        fbStatus.className = 'feedback-status wrong';
      }

      streakEl.textContent = `Streak ${state.quizStreak}`;
      scoreEl.textContent = `Score ${state.quizScore}`;
      fbText.textContent = q.explanation;
      if (fbJumpBtn) {
        const targetPlanet = q.planet ? getPlanetById(q.planet) : null;
        if (targetPlanet) {
          fbJumpBtn.textContent = `Inspect ${targetPlanet.name} Dossier →`;
          fbJumpBtn.dataset.jumpPlanet = targetPlanet.id;
          fbJumpBtn.hidden = false;
        } else {
          fbJumpBtn.hidden = true;
        }
      }
      fbBox.style.display = 'block';
      nextBtn.innerHTML = state.quizIndex === state.quizQuestions.length - 1 ? 'Complete Quiz &rarr;' : 'Next Question &rarr;';
      nextBtn.style.display = 'inline-block';
    }

    function showResults() {
      clearInterval(state.quizTimerInterval);
      qCard.style.display = 'none';
      rCard.style.display = 'block';
      const total = state.quizQuestions.length;
      const ratio = state.quizScore / total;
      setBest(state.quizMode, state.quizScore);
      document.getElementById('results-score-display').textContent = `${state.quizScore} / ${total}`;
      if (ratio >= 0.75 && typeof confetti === 'function') {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      }
      document.getElementById('results-title').textContent =
        ratio >= 0.75 ? 'Galactic Master' : ratio >= 0.5 ? 'Senior Explorer' : 'Cadet Astronomer';
      document.getElementById('results-message').textContent =
        ratio >= 0.75 ? 'Outstanding planetary command across all ten bodies.' : 'Good attempt. Browse the datasheets and try again.';
    }

    nextBtn?.addEventListener('click', () => {
      state.quizIndex++;
      if (state.quizIndex < state.quizQuestions.length) renderQ();
      else showResults();
    });
    restartBtn?.addEventListener('click', () => startQuiz(state.quizMode));
    kidsBtn?.addEventListener('click', () => startQuiz('kids'));
    adultsBtn?.addEventListener('click', () => startQuiz('adults'));

    window.__quizHandleOptionIndex = (i) => {
      const btns = grid.querySelectorAll('.option-btn');
      if (!state.quizAnswered && btns[i]) btns[i].click();
    };
    window.__quizAdvance = () => {
      if (state.quizAnswered && nextBtn.style.display !== 'none') nextBtn.click();
    };
    window.__quizStartMode = startQuiz;

    fbJumpBtn?.addEventListener('click', () => {
      const pid = fbJumpBtn.dataset.jumpPlanet;
      if (pid) switchTab(pid);
    });

    startQuiz('kids');
  }

  /* ============================================================================
     7. EVENTS, KEYBOARD, TOUCH SWIPE & BOOTSTRAP
     ============================================================================ */
  function initGlobalInteractions() {
    const progress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = `${h > 0 ? (window.scrollY / h) * 100 : 0}%`;
      updateSidebarScrollVisibility();
    }, { passive: true });

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('.sidebar-planet-btn, .mode-tab, .tab-trigger');
      if (!trigger) return;
      const tab = trigger.getAttribute('data-tab');
      if (tab) {
        e.preventDefault();
        switchTab(tab);
      }
    });

    // Mobile Drawer toggle
    const mobToggle = document.getElementById('mobile-sidebar-toggle');
    const sidebarEl = document.getElementById('planet-sidebar');
    const scrimEl = document.getElementById('sidebar-mobile-scrim');
    const toggleMobileDrawer = (e) => {
      e?.stopPropagation();
      const open = sidebarEl?.classList.toggle('mobile-open');
      scrimEl?.classList.toggle('open', !!open);
      mobToggle?.setAttribute('aria-expanded', String(!!open));
    };
    mobToggle?.addEventListener('click', toggleMobileDrawer);
    scrimEl?.addEventListener('click', closeMobileDrawer);

    document.getElementById('video-sound-toggle')?.addEventListener('click', () => {
      setVideoSoundEnabled(!state.isSoundOn);
    });

    const toggleCinema = () => document.body.classList.toggle('cinema-kiosk-mode');
    document.getElementById('cinema-mode-btn')?.addEventListener('click', toggleCinema);
    document.getElementById('exit-cinema-pill')?.addEventListener('click', () => {
      document.body.classList.remove('cinema-kiosk-mode');
    });

    document.getElementById('back-to-top-btn')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('keydown', (e) => {
      const searchOpen = document.getElementById('search-modal')?.classList.contains('open');
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        window.openArchiveSearchModal?.();
        return;
      }
      if (e.key === 'Escape') {
        if (searchOpen) window.closeArchiveSearchModal?.();
        else {
          document.body.classList.remove('cinema-kiosk-mode');
          closeMobileDrawer();
        }
        return;
      }
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName) || searchOpen) return;

      if (e.key === '/') {
        e.preventDefault();
        window.openArchiveSearchModal?.();
        return;
      }
      if (e.key.toLowerCase() === 'c') {
        toggleCinema();
        return;
      }
      if (e.key === 'ArrowRight') {
        const i = TAB_ORDER.indexOf(state.activeTab);
        if (i < TAB_ORDER.length - 1) switchTab(TAB_ORDER[i + 1]);
        return;
      }
      if (e.key === 'ArrowLeft') {
        const i = TAB_ORDER.indexOf(state.activeTab);
        if (i > 0) switchTab(TAB_ORDER[i - 1]);
        return;
      }

      if (state.activeTab === 'quiz') {
        if (['1', '2', '3', '4'].includes(e.key)) {
          window.__quizHandleOptionIndex?.(parseInt(e.key, 10) - 1);
          return;
        }
        if (e.key === 'Enter') {
          window.__quizAdvance?.();
          return;
        }
      }

      if (NUMBER_KEY_MAP[e.key]) {
        e.preventDefault();
        switchTab(NUMBER_KEY_MAP[e.key]);
      }
    });

    // Horizontal swipe tab switching on mobile
    let touchX = 0;
    let touchY = 0;
    window.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1 || e.target.closest('#planet-sidebar, .hero-worlds-strip, input')) return;
      touchX = e.touches[0].clientX;
      touchY = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener('touchend', (e) => {
      if (!touchX || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchX;
      const dy = e.changedTouches[0].clientY - touchY;
      touchX = 0;
      if (Math.abs(dx) > 85 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        const i = TAB_ORDER.indexOf(state.activeTab);
        if (dx < 0 && i < TAB_ORDER.length - 1) switchTab(TAB_ORDER[i + 1]);
        else if (dx > 0 && i > 0) switchTab(TAB_ORDER[i - 1]);
      }
    }, { passive: true });

    window.addEventListener('hashchange', () => {
      const h = window.location.hash.replace('#', '').trim().toLowerCase();
      if (h === 'about') switchTab('about');
      else if (TAB_ORDER.includes(h)) switchTab(h);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderHeroFilmstrip();
    renderPlanetChapters();
    initCompareLab();
    initSearchModal();
    initQuizEngine();
    initGlobalInteractions();

    if (typeof Lenis !== 'undefined') {
      state.lenisInstance = new Lenis({ duration: 1.0, smoothWheel: true, smoothTouch: false });
      const raf = (t) => { state.lenisInstance.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }

    const hash = window.location.hash.replace('#', '').trim().toLowerCase();
    if (hash === 'about') {
      switchTab('about');
    } else {
      const initialTab = TAB_ORDER.includes(hash) ? hash : 'hero';
      switchTab(initialTab, { skipHash: !hash, force: true });
    }
  });
})();
