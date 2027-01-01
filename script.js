/* ==========================================================================
   Faaiz Iqbal — Portfolio interactions
   Vanilla JavaScript. No frameworks, no dependencies.
   ========================================================================== */
(() => {
  'use strict';

  const LINKEDIN_URL = 'https://www.linkedin.com/in/faaiziqbal7/';
  const EMAIL = 'faaiziqbal7@gmail.com';

  const HTML = document.documentElement;
  const BODY = document.body;
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const pad2 = (number) => String(number).padStart(2, '0');
  const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = () => (prefersReduced() ? 'auto' : 'smooth');

  const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

  /* ========================================================================
     Project data
     ======================================================================== */
  const PROJECT_ORDER = ['p01', 'p02', 'p03', 'p04', 'p05', 'p06', 'p07', 'p08', 'p09', 'p10', 'p11', 'p12', 'p13', 'p14'];

  const PROJECTS = {
    'p01': {
      title: 'Footfall Forecasting',
      badge: 'Project · GitHub',
      badgeType: 'project',
      tagline: 'Forecasts hourly footfall per zone and scores it with a rolling backtest against a seasonal baseline.',
      overview: "Forecasts the next day's hourly footfall for each zone, then measures how accurate those forecasts were on days the model never saw.",
      points: [
        'Rolling-origin backtest: each day is forecast using only the days before it.',
        'Compares a seasonal-naive baseline with Holt-Winters exponential smoothing (weekly season).',
        "Scores with MAE and WAPE; WAPE stays stable when a zone's count is zero.",
        'Tested on 70 days of synthetic data across four zones, with a lunchtime peak.'
      ],
      facts: [['Role', 'Personal project'], ['Stack', 'Python · Holt-Winters · MAE / WAPE'], ['Status', 'Public repository'], ['Links', 'GitHub']],
      links: [{ label: 'GitHub', url: 'https://github.com/faaiziqbal7/footfall-forecasting' }]
    },
    'p02': {
      title: 'Footfall Anomaly Detection',
      badge: 'Project · GitHub',
      badgeType: 'project',
      tagline: "Learns each zone's normal count per hour and flags unusual footfall readings, with the expected range and reason for each alert.",
      overview: 'Learns the normal count for each zone at each hour of the day, then flags readings that break that pattern. Every alert states the expected range and why it was raised.',
      points: [
        'The baseline per zone and hour uses median and MAD, so a few spikes do not shift it.',
        'A reading is flagged only when its robust z-score exceeds 4 and it differs from the median by at least 3 people.',
        'A zero-run rule flags six or more zero readings in a busy zone as a possible sensor fault.',
        "Hours with too little history fall back to the zone's all-hours median."
      ],
      facts: [['Role', 'Personal project'], ['Stack', 'Python · Robust statistics'], ['Status', 'Public repository'], ['Links', 'GitHub']],
      links: [{ label: 'GitHub', url: 'https://github.com/faaiziqbal7/footfall-anomaly-detection' }]
    },
    'p03': {
      title: 'Vision LLM Insight Assistant',
      badge: 'Project · GitHub',
      badgeType: 'project',
      tagline: 'People detection and tracking in fixed-camera video, with a structured log and an LLM that answers questions from a privacy-safe summary.',
      overview: 'Detects people in fixed-camera video, tracks them across frames and writes a structured log. A language model writes a report and answers questions from a summary of that log. It never sees the images.',
      points: [
        "OpenCV's built-in HOG pedestrian detector runs on every fifth frame, with no model download.",
        'A simple tracker links detections across frames so one person is not counted repeatedly.',
        'The frame log holds time, count, track IDs and boxes, with no image data.',
        'Without an API key, a template writes the report instead of a language model.',
        'Known limitation: duplicate boxes can inflate the peak count.'
      ],
      facts: [['Role', 'Personal project'], ['Stack', 'Python · OpenCV · LLM summaries'], ['Status', 'Public repository'], ['Links', 'GitHub']],
      links: [{ label: 'GitHub', url: 'https://github.com/faaiziqbal7/vision-llm-insight-assistant' }]
    },
    'p04': {
      title: 'Footfall Analytics Dashboard',
      badge: 'Project · GitHub',
      badgeType: 'project',
      tagline: 'Interactive footfall analytics dashboard: KPIs, trends, heatmap, filters, CSV export, with small-group suppression.',
      overview: 'An interactive Streamlit dashboard for footfall counts. Filter by zone, date and hour, then read the headline numbers, trends, shares and heatmap, and download the filtered data as CSV.',
      points: [
        'KPI cards for total people, average per reading, busiest zone and peak hour.',
        'Trend lines by zone, a share-by-zone chart and an hour-by-zone heatmap.',
        'Privacy threshold: a group is shown only if it is built from at least k = 3 readings.',
        'CSV download of the filtered hourly data, with hidden groups removed.'
      ],
      facts: [['Role', 'Personal project'], ['Stack', 'Python · Streamlit'], ['Status', 'Public repository'], ['Links', 'GitHub']],
      links: [{ label: 'GitHub', url: 'https://github.com/faaiziqbal7/footfall-analytics-dashboard' }]
    },
    'p05': {
      title: 'Recommendation System',
      badge: 'Project · GitHub',
      badgeType: 'project',
      tagline: 'Hybrid recommender: SVD collaborative filtering plus genre content matching, with popularity baseline, evaluation, and Streamlit demo.',
      overview: 'A hybrid recommender that blends collaborative filtering (matrix factorisation on who rated what) with content-based genre matching. Results are checked against a popularity baseline and served in a Streamlit app.',
      points: [
        'SVD collaborative filtering learns from who rated what.',
        "Content-based matching compares each viewer's favourite genres with each film.",
        'Evaluated with Precision@10, Recall@10 and NDCG@10 on a time-based held-out split.',
        'Both personalised methods beat popularity; on synthetic data the hybrid is level with genre matching.'
      ],
      facts: [['Role', 'Personal project'], ['Stack', 'Python · SVD · Streamlit'], ['Status', 'Public repository'], ['Links', 'GitHub']],
      links: [{ label: 'GitHub', url: 'https://github.com/faaiziqbal7/recommendation-system' }]
    },
    'p06': {
      title: 'ETL Pipeline: Mongo to SQLite',
      badge: 'Project · GitHub',
      badgeType: 'project',
      tagline: 'ETL pipeline: JSON-lines to MongoDB (validate, quarantine) to a normalised SQLite warehouse, idempotent re-runs.',
      overview: 'Loads raw JSON-lines sensor records into MongoDB, validates and cleans them, and writes a normalised SQLite warehouse. Re-running on the same input does not create duplicates.',
      points: [
        'Extract: records are upserted into MongoDB by record ID, and invalid lines are kept too.',
        'Validate: failing records go to a quarantine collection with the reason they failed.',
        'Transform: timestamps converted to UTC, zone codes cleaned, duplicates dropped.',
        'Load: upserts into SQLite with foreign keys enforced, plus a run log and a data-quality report.'
      ],
      facts: [['Role', 'Personal project'], ['Stack', 'Python · MongoDB · SQLite'], ['Status', 'Public repository'], ['Links', 'GitHub']],
      links: [{ label: 'GitHub', url: 'https://github.com/faaiziqbal7/etl-pipeline-mongo-sqlite' }]
    },
    'p07': {
      title: 'Natural Language Footfall Queries',
      badge: 'Project · GitHub',
      badgeType: 'project',
      tagline: 'Ask questions about footfall counts in plain English; the LLM writes SQL that is checked and run read-only.',
      overview: 'Ask footfall questions in plain English. An LLM writes the SQL, the SQL is checked before it runs, and the result is explained in plain language. The SQL is shown with every answer.',
      points: [
        'Guard: only a single SELECT on the footfall table, with no comments or write keywords, and a row limit.',
        'Queries run on a read-only connection.',
        'Counts below k = 3 are hidden, following the privacy rule from the people-analytics project.',
        'Only aggregated counts are sent to the model.'
      ],
      facts: [['Role', 'Personal project'], ['Stack', 'Python · SQLite · LLM'], ['Status', 'Public repository'], ['Links', 'GitHub']],
      links: [{ label: 'GitHub', url: 'https://github.com/faaiziqbal7/natural-language-footfall-queries' }]
    },
    'p08': {
      title: 'Privacy-Preserving People Analytics',
      badge: 'Project · GitHub',
      badgeType: 'project',
      tagline: 'Anonymous, grid-level people counts from LiDAR frames with k-threshold suppression.',
      overview: 'Turns 3D LiDAR frames into anonymous, grid-level people counts. Raw points and exact positions never leave the pipeline.',
      points: [
        'Each person is reduced to a centroid, snapped to a grid cell (0.5 m by default).',
        'The output has no point data and no per-person IDs.',
        'k-threshold suppression: cells with fewer than k = 3 people in a window are dropped.',
        'An audit report lists what was published and suppressed. It reduces identifiability; it is not a legal guarantee of anonymity.'
      ],
      facts: [['Role', 'Personal project'], ['Stack', 'Python · LiDAR'], ['Status', 'Public repository'], ['Links', 'GitHub']],
      links: [{ label: 'GitHub', url: 'https://github.com/faaiziqbal7/privacy-preserving-people-analytics' }]
    },
    'p09': {
      title: 'LiDAR Crowd Counter',
      badge: 'Project · GitHub',
      badgeType: 'project',
      tagline: 'Counts people in 3D LiDAR point clouds: RANSAC ground removal, DBSCAN clustering, person-size filtering.',
      overview: 'Counts people in 3D LiDAR point clouds, frame by frame. It removes the ground, clusters what is left, keeps only person-sized clusters and writes one count per frame to CSV.',
      points: [
        'Ground removal by fitting a horizontal plane with RANSAC.',
        'Clustering with DBSCAN in Open3D.',
        'Clusters are kept only if they are 1.0–2.2 m tall and at most 1.0 m wide.',
        'Walls, tables and other large or flat objects are rejected by the same filter.'
      ],
      facts: [['Role', 'Personal project'], ['Stack', 'Python · Open3D · RANSAC · DBSCAN'], ['Status', 'Public repository'], ['Links', 'GitHub']],
      links: [{ label: 'GitHub', url: 'https://github.com/faaiziqbal7/lidar-crowd-counter' }]
    },
    'p10': {
      title: 'LiDAR Preprocessing Pipeline',
      badge: 'Project · GitHub',
      badgeType: 'project',
      tagline: 'Cleans raw 3D LiDAR frames: voxel downsampling, outlier removal, RANSAC ground removal, exports to Parquet/CSV.',
      overview: 'Cleans raw 3D LiDAR frames and turns them into structured tables. Each frame is downsampled, stray points are removed, the floor is taken out, and the result is exported with a height for every point.',
      points: [
        'Voxel downsampling keeps one averaged point per small cube of space.',
        'Statistical outlier removal runs while the floor is still present, so stray points stand out.',
        'Ground removal by RANSAC, refitted by least squares to its inliers.',
        'Exports frame, x, y, z and height rows to Parquet or CSV, plus a summary of points kept at each step.'
      ],
      facts: [['Role', 'Personal project'], ['Stack', 'Python · Open3D · Parquet'], ['Status', 'Public repository'], ['Links', 'GitHub']],
      links: [{ label: 'GitHub', url: 'https://github.com/faaiziqbal7/lidar-preprocessing-pipeline' }]
    },
    'p11': {
      title: 'Intelligent Crowd Analytics using LiDAR and LLMs',
      badge: 'Project · Curium',
      badgeType: 'project',
      tagline: 'An indoor LiDAR crowd monitoring system with plain-English questions answered by an LLM.',
      overview: 'Developed an indoor monitoring system that uses LiDAR sensors to count and track crowds. Built a full data pipeline to detect pedestrians, view data, and store information. Integrated GPT-4 Turbo so users can ask questions in plain English and instantly get helpful charts.',
      points: [
        'Processed and analyzed large-scale LiDAR point cloud datasets with Python for crowd analytics and pedestrian movement analysis.',
        'Developed 3D visualization workflows in Open3D to support annotation, validation and interpretation of sensing data.',
        'Researched LLM integration for natural-language querying of historical crowd and footfall information.'
      ],
      facts: [['Role', 'Intern · Curium Pte Ltd'], ['Period', 'Jun 2025 — Aug 2025'], ['Stack', 'Python · Open3D · LiDAR · GPT-4 Turbo'], ['Status', 'Company project']],
      links: []
    },
    'p12': {
      title: 'Codistan Hybrid Recommender',
      badge: 'Project · GitHub',
      badgeType: 'project',
      tagline: 'Recommendations that blend collaborative filtering with genre matching.',
      overview: 'A hybrid recommender built to match the recommendation work at Codistan Ventures. It combines SVD collaborative filtering with content-based genre matching, and compares both against a popularity baseline.',
      points: [
        'Truncated SVD on the user-item rating matrix learns patterns from what users rated.',
        'Genre matching scores items against the genres each user rated highly.',
        'A popularity baseline handles new users and gives a fair comparison.',
        'A precision@k helper supports evaluation on a held-out split.'
      ],
      facts: [['Role', 'Personal project'], ['Stack', 'Python · SVD · scikit-learn'], ['Status', 'Public repository'], ['Links', 'GitHub']],
      links: [{ label: 'GitHub', url: 'https://github.com/faaiziqbal7/codistan-hybrid-recommender' }]
    },
    'p13': {
      title: 'Historical Data Query Assistant',
      badge: 'Project · GitHub',
      badgeType: 'project',
      tagline: 'Plain-English questions turned into checked, read-only SQL.',
      overview: 'Lets non-technical users ask questions about historical data. An LLM writes a SQL query, a guard checks it, and it runs on a read-only connection, so the model never gets write access.',
      points: [
        'The question and table schema go to the LLM, which returns one SQL query.',
        'The guard accepts only a single SELECT and blocks write keywords.',
        'Queries run on a read-only SQLite connection, capped at 500 rows.',
        'Generated queries are logged so wrong answers can be reviewed.'
      ],
      facts: [['Role', 'Personal project'], ['Stack', 'Python · SQLite · LLM'], ['Status', 'Public repository'], ['Links', 'GitHub']],
      links: [{ label: 'GitHub', url: 'https://github.com/faaiziqbal7/historical-data-sql-assistant' }]
    },
    'p14': {
      title: 'E-commerce Support Chatbot',
      badge: 'Project · GitHub',
      badgeType: 'project',
      tagline: 'A store assistant for orders, products, recommendations and escalation.',
      overview: 'A customer support assistant for an online store, based on the chatbot work at Codistan Ventures. It answers order and product questions, recommends products, and uses an LLM for other requests, offering escalation to a person when needed.',
      points: [
        'Order status lookup by 4-digit order number.',
        'Product price and availability answers from the catalogue.',
        'Recommendations by category.',
        'An LLM answers other questions when an API key is set, and hands off to support otherwise.'
      ],
      facts: [['Role', 'Personal project'], ['Stack', 'Python · LLM'], ['Status', 'Public repository'], ['Links', 'GitHub']],
      links: [{ label: 'GitHub', url: 'https://github.com/faaiziqbal7/ecommerce-support-chatbot' }]
    },
    'curium': {
      title: 'Curium — AI Engineer',
      badge: 'Experience · Singapore',
      badgeType: 'project',
      tagline: 'LiDAR-based crowd analytics — turning large-scale 3D point clouds into structured footfall insight, with LLM interfaces on top.',
      overview: 'At Curium I worked as an Artificial Intelligence Engineer from August 2025 to October 2026, building LiDAR-based crowd analytics. The work paired large-scale 3D point-cloud processing in Python and Open3D with data workflows that turn raw sensor input into structured datasets for crowd tracking and footfall analytics.',
      points: [
        'Developed LiDAR-based crowd analytics — processing and analysing large-scale 3D point clouds with Python and Open3D.',
        'Built data processing and transformation workflows that convert raw sensor data into structured datasets for crowd tracking and footfall analytics.',
        'Explored LLM integration for natural-language interaction with historical footfall data and actionable insights.',
        'Worked on AI-driven intelligent sensing applications spanning 3D visualisation, crowd analytics and privacy-conscious data processing.'
      ],
      facts: [
        ['Role', 'Artificial Intelligence Engineer'],
        ['Company', 'Curium · Singapore'],
        ['Dates', 'Aug 2025 — Oct 2026'],
        ['Focus', 'LiDAR · 3D · LLMs']
      ],
      links: []
    },
    'codistan': {
      title: 'Codistan — AI Intern',
      badge: 'Experience · Islamabad',
      badgeType: 'project',
      tagline: 'Client AI/ML work — pipelines, recommendation systems, dashboards and hands-on LLM and computer-vision builds.',
      overview: 'At Codistan Ventures in Islamabad I worked as an Artificial Intelligence Intern from May 2025 to August 2025. I contributed to client projects across the AI stack: data preprocessing and pipelines, machine-learning models, LLM and computer-vision experiments, and interactive dashboards that made the results usable.',
      points: [
        'Contributed to client projects involving AI/ML solutions, recommendation systems, intelligent applications and language models.',
        'Worked on data analysis, preprocessing and transformation, including data pipelines.',
        'Built interactive dashboards and data visualisations to communicate results.',
        'Applied AI models, LLMs and computer-vision techniques to business requirements.'
      ],
      facts: [
        ['Role', 'Artificial Intelligence Intern'],
        ['Company', 'Codistan Ventures · Islamabad'],
        ['Dates', 'May 2025 — Aug 2025'],
        ['Focus', 'ML · LLMs · Dashboards']
      ],
      links: []
    }
  };

  /* ========================================================================
     Preview scaling — every mock-up is drawn on a 360 × 200 canvas and scaled
     ======================================================================== */
  let previewObserver = null;
  let previewResizeTimer = 0;

  function scalePreview(wrap) {
    if (!wrap) return;
    const canvas = wrap.querySelector('.pv-canvas');
    const width = wrap.clientWidth;
    if (!canvas || !width) return;
    canvas.style.transform = `scale(${(width / 360).toFixed(4)})`;
  }

  function scaleAllPreviews(root = document) {
    $$('.work-preview', root).forEach(scalePreview);
  }

  function registerPreviews(root = document) {
    const previews = $$('.work-preview', root);
    if (!previews.length) return;

    if ('ResizeObserver' in window) {
      if (!previewObserver) {
        previewObserver = new ResizeObserver((entries) => {
          entries.forEach((entry) => scalePreview(entry.target));
        });
      }
      previews.forEach((wrap) => {
        scalePreview(wrap);
        previewObserver.observe(wrap);
      });
    } else {
      previews.forEach(scalePreview);
      window.addEventListener('resize', () => scaleAllPreviews(document));
    }
  }

  /* ========================================================================
     Modal manager (stacked, keyboard-friendly, restores focus)
     ======================================================================== */
  const modalStack = [];
  let menuOpen = false;

  function syncScrollLock() {
    HTML.classList.toggle('is-locked', modalStack.length > 0 || menuOpen);
  }

  function getDialog(modal) {
    return $('.modal-dialog, .palette', modal) || modal;
  }

  function normalizeTrigger(trigger) {
    if (!trigger || !trigger.closest) return trigger || null;
    // Duplicated marquee cards are hidden from assistive tech; send focus back
    // to the matching original card instead.
    const dup = trigger.closest('.marquee-group-dup');
    if (dup) {
      const key = trigger.dataset.project;
      if (key) {
        const original = $(`.marquee-group:not(.marquee-group-dup) .work-card-hit[data-project="${key}"]`);
        if (original) return original;
      }
    }
    return trigger;
  }

  function openModal(modal, trigger) {
    if (!modal) return;
    const existing = modalStack.find((entry) => entry.el === modal);
    if (!existing) {
      modalStack.push({ el: modal, trigger: normalizeTrigger(trigger || document.activeElement) });
    }

    modal.removeAttribute('inert');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    syncScrollLock();

    if (!existing) {
      window.requestAnimationFrame(() => {
        if (!modal.classList.contains('is-open')) return;
        const target = modal.querySelector('[data-autofocus]') || getDialog(modal);
        if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
      });
    }
  }

  function closeModal(modal, restoreFocus = true) {
    const index = modalStack.findIndex((entry) => entry.el === modal);
    if (index === -1) return;
    const [{ trigger }] = modalStack.splice(index, 1);

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('inert', '');
    syncScrollLock();

    if (restoreFocus && trigger && typeof trigger.focus === 'function' && document.contains(trigger)) {
      window.requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
    }
  }

  function getFocusable(container) {
    const selector = 'a[href], button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return $$(selector, container).filter((el) => {
      if (el.hasAttribute('inert') || el.closest('[inert]')) return false;
      return el.getClientRects().length > 0;
    });
  }

  function trapFocus(event, modal) {
    const dialog = getDialog(modal);
    const focusables = getFocusable(dialog);
    if (!focusables.length) {
      event.preventDefault();
      dialog.focus({ preventScroll: true });
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || !dialog.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !dialog.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ========================================================================
     Marquee + project previews
     ======================================================================== */
  function initMarquee() {
    const marquee = $('[data-marquee]');
    if (!marquee) return null;
    const track = $('[data-track]', marquee);
    const group = $('[data-group]', marquee);
    if (!track || !group) return null;

    // Cards are mouse/touch targets inside the strip. Keyboard users get the
    // same six write-ups through "View all work" and the search palette, so the
    // cards are kept out of the tab order (and focus never pauses off-screen).
    $$('.work-card-hit', group).forEach((button) => { button.tabIndex = -1; });

    const duplicate = group.cloneNode(true);
    duplicate.classList.add('marquee-group-dup');
    duplicate.setAttribute('aria-hidden', 'true');
    $$('.work-card-hit', duplicate).forEach((button) => { button.tabIndex = -1; });
    track.appendChild(duplicate);

    marquee.classList.add('is-running');

    const toggle = $('[data-marquee-toggle]');
    const toggleLabel = toggle ? $('[data-marquee-label]', toggle) : null;
    const toggleIcon = toggle ? $('use', toggle) : null;
    let userPaused = false;

    if (toggle) {
      toggle.addEventListener('click', () => {
        userPaused = !userPaused;
        marquee.classList.toggle('is-paused', userPaused);
        toggle.setAttribute('aria-pressed', String(userPaused));
        if (toggleLabel) toggleLabel.textContent = userPaused ? 'Resume scroll' : 'Pause scroll';
        if (toggleIcon) toggleIcon.setAttribute('href', userPaused ? '#i-play' : '#i-pause');
      });
    }

    return marquee;
  }

  function buildWorkIndex() {
    const indexEl = $('#work-index');
    if (!indexEl) return;

    PROJECT_ORDER.forEach((key) => {
      const project = PROJECTS[key];
      if (!project) return;

      const card = $(`.work-card .work-card-hit[data-project="${key}"]`);
      const article = card ? card.closest('.work-card') : null;
      const link = document.createElement('a');
      link.href = `#${key}`;
      link.className = 'work-index-item';
      link.dataset.project = key;

      if (article) {
        const preview = $('.work-preview', article).cloneNode(true);
        preview.setAttribute('aria-hidden', 'true');
        link.appendChild(preview);
      }

      const info = document.createElement('div');
      info.className = 'work-index-info';
      info.innerHTML = `
        <span class="badge${project.badgeType === 'focus' ? ' is-focus' : ''}"><i aria-hidden="true"></i>${escapeHtml(project.badge)}</span>
        <div class="work-index-title">
          <h3>${escapeHtml(project.title)}</h3>
          <svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
        </div>
        <p>${escapeHtml(project.tagline)}</p>
      `;
      link.appendChild(info);
      indexEl.appendChild(link);
    });
  }

  /* ========================================================================
     Project modal
     ======================================================================== */
  let currentProjectKey = null;

  function renderProject(key) {
    const project = PROJECTS[key];
    if (!project) return;
    currentProjectKey = key;

    const index = PROJECT_ORDER.indexOf(key);
    const total = PROJECT_ORDER.length;
    const prevKey = PROJECT_ORDER[(index - 1 + total) % total];
    const nextKey = PROJECT_ORDER[(index + 1) % total];

    const countEl = $('#project-count');
    const badgeEl = $('#project-badge');
    const badgeText = $('#project-badge-text');
    const titleEl = $('#project-modal-title');
    const taglineEl = $('#project-tagline');
    const overviewEl = $('#project-overview');
    const pointsEl = $('#project-points');
    const factsEl = $('#project-facts');
    const linksEl = $('#project-links');
    const previewEl = $('#project-preview');
    const scrollEl = $('#project-scroll');

    if (countEl) {
      countEl.textContent = `${pad2(index + 1)} / ${pad2(total)}`;
      countEl.setAttribute('aria-live', 'polite');
    }

    if (badgeEl) badgeEl.classList.toggle('is-focus', project.badgeType === 'focus');
    if (badgeText) badgeText.textContent = project.badge;
    if (titleEl) titleEl.textContent = project.title;
    if (taglineEl) taglineEl.textContent = project.tagline;
    if (overviewEl) overviewEl.textContent = project.overview;

    if (pointsEl) {
      pointsEl.replaceChildren(...project.points.map((point) => {
        const li = document.createElement('li');
        li.textContent = point;
        return li;
      }));
    }

    if (factsEl) {
      factsEl.replaceChildren(...project.facts.map(([label, value]) => {
        const row = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = label;
        dd.textContent = value;
        row.append(dt, dd);
        return row;
      }));
    }

    if (linksEl) {
      linksEl.replaceChildren(...project.links.map((link) => {
        const anchor = document.createElement('a');
        anchor.className = 'btn btn-outline';
        anchor.href = link.url;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.innerHTML = `
          <span>${escapeHtml(link.label)}</span>
          <svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
        `;
        return anchor;
      }));
    }

    // Reuse the illustrated preview from the matching marquee card.
    if (previewEl) {
      const sourceCard = $(`.work-card .work-card-hit[data-project="${key}"]`);
      const sourcePreview = sourceCard ? sourceCard.closest('.work-card').querySelector('.work-preview') : null;
      previewEl.innerHTML = sourcePreview ? sourcePreview.innerHTML : '';
      scalePreview(previewEl);
    }

    $$('[data-project-prev]', $('#project-modal')).forEach((button) => {
      if (button.classList.contains('icon-btn')) {
        button.setAttribute('aria-label', `Previous project: ${PROJECTS[prevKey].title}`);
      } else {
        button.setAttribute('aria-label', `Previous project: ${PROJECTS[prevKey].title}`);
      }
    });
    $$('[data-project-next]', $('#project-modal')).forEach((button) => {
      button.setAttribute('aria-label', `Next project: ${PROJECTS[nextKey].title}`);
    });

    if (scrollEl) scrollEl.scrollTop = 0;
    scalePreview(previewEl);
  }

  function openProject(key, trigger) {
    if (!PROJECTS[key]) return;
    const modal = $('#project-modal');
    if (!modal) return;

    const alreadyOpen = modal.classList.contains('is-open');
    renderProject(key);

    if (!alreadyOpen) {
      openModal(modal, trigger);
      window.requestAnimationFrame(() => scalePreview($('#project-preview')));
    }
  }

  function stepProject(direction) {
    if (!currentProjectKey) return;
    const index = PROJECT_ORDER.indexOf(currentProjectKey);
    if (index === -1) return;
    const total = PROJECT_ORDER.length;
    const nextKey = PROJECT_ORDER[(index + direction + total) % total];
    renderProject(nextKey);
    window.requestAnimationFrame(() => scalePreview($('#project-preview')));
  }

  /* ========================================================================
     Search palette
     ======================================================================== */
  const SEARCH_ITEMS = [
    { group: 'Jump to', label: 'Projects', hint: 'Experience & GitHub projects', icon: 'layers', type: 'section', value: '#work', keywords: 'projects portfolio work experience curium codistan carousel cards' },
    { group: 'Jump to', label: 'About', hint: 'Bio, education & quick facts', icon: 'user', type: 'section', value: '#about', keywords: 'bio me profile education giki university background story' },
    { group: 'Jump to', label: 'Notes', hint: 'Field notes on LiDAR, pipelines & LLMs', icon: 'pen', type: 'section', value: '#notes', keywords: 'writing journal blog posts read lidar dashboards llm' },
    { group: 'Jump to', label: 'Skills', hint: 'Python, data engineering & more', icon: 'code', type: 'section', value: '#toolkit', keywords: 'skills toolkit tools python sql mongodb sqlite open3d lidar machine learning llms dashboards data structures certifications' },
    { group: 'Jump to', label: 'Contact', hint: 'Email, LinkedIn & phone', icon: 'arrow-up-right', type: 'section', value: '#contact', keywords: 'hire work message email linkedin get in touch contact phone collaborate' },
    ...PROJECT_ORDER.map((key) => {
      const project = PROJECTS[key];
      const focus = project.badgeType === 'focus';
      return {
        group: 'Work',
        label: project.title,
        hint: `${project.badge} — open write-up`,
        icon: focus ? 'spark' : 'layers',
        type: 'project',
        value: key,
        keywords: `${project.badge} ${project.tagline} ${project.overview} ${project.points.join(' ')} ${project.facts.map((fact) => fact.join(' ')).join(' ')}`
      };
    }),
    { group: 'Notes', label: 'What a crowd looks like as a point cloud', hint: 'Curium · 2025–2026 · Field note', icon: 'pen', type: 'note', value: 'note-lidar', keywords: 'lidar point cloud open3d crowd analytics footfall curium privacy 3d sensor' },
    { group: 'Notes', label: 'From raw data to a dashboard people trust', hint: 'Codistan · 2025 · Field note', icon: 'pen', type: 'note', value: 'note-pipelines', keywords: 'codistan dashboard pipeline data engineering client recommendation systems preprocessing' },
    { group: 'Notes', label: 'Making complex data easier to ask questions of', hint: 'Ongoing · Field notes', icon: 'pen', type: 'note', value: 'note-llm', keywords: 'llm generative ai natural language questions data askable schemas' },
    { group: 'Connect', label: 'Email Faaiz', hint: 'faaiziqbal7@gmail.com', icon: 'mail', type: 'email', value: `mailto:${EMAIL}`, keywords: 'email contact hire message mail reach out' },
    { group: 'Connect', label: 'LinkedIn profile', hint: 'linkedin.com/in/faaiziqbal7', icon: 'linkedin', iconFill: true, type: 'external', value: LINKEDIN_URL, keywords: 'social connect message hire contact linkedin' },
    { group: 'Connect', label: 'Copy email address', hint: 'Copy faaiziqbal7@gmail.com to the clipboard', icon: 'copy', type: 'action', value: 'copy-email', keywords: 'share clipboard email copy address' }
  ];

  let paletteResults = [];
  let paletteActive = 0;
  let paletteReturnFocus = null;

  function highlightText(text, tokens) {
    const safe = escapeHtml(text);
    if (!tokens.length) return safe;
    const pattern = tokens
      .map((token) => escapeRegExp(escapeHtml(token)))
      .filter(Boolean)
      .sort((a, b) => b.length - a.length)
      .join('|');
    if (!pattern) return safe;
    try {
      return safe.replace(new RegExp(`(${pattern})`, 'gi'), '<mark>$1</mark>');
    } catch (error) {
      return safe;
    }
  }

  function scoreSearchItem(item, tokens, phrase) {
    if (!tokens.length) return 0;
    const label = item.label.toLowerCase();
    const hint = item.hint.toLowerCase();
    const keywords = item.keywords.toLowerCase();
    let score = 0;

    if (phrase) {
      if (label.includes(phrase)) score += 120;
      else if (hint.includes(phrase)) score += 30;
    }
    tokens.forEach((token) => {
      if (label.includes(token)) score += 30;
      if (hint.includes(token)) score += 10;
      if (keywords.includes(token)) score += 4;
    });
    if (tokens.every((token) => label.includes(token))) score += 20;
    return score;
  }

  function renderPalette(query) {
    const resultsEl = $('#palette-results');
    const inputEl = $('#search-input');
    const statusEl = $('#palette-status');
    if (!resultsEl || !inputEl) return;

    const phrase = query.trim().toLowerCase().replace(/\s+/g, ' ');
    const tokens = phrase.split(/\s+/).filter(Boolean);

    // Score matches so a direct title hit (e.g. “Day 48”) beats an item that
    // only mentions the words in its keywords, then order the groups by their
    // strongest match. Each group stays contiguous so the list reads cleanly.
    const scored = SEARCH_ITEMS
      .map((item, order) => ({ item, order, score: scoreSearchItem(item, tokens, phrase) }))
      .filter(({ item }) => {
        const haystack = `${item.label} ${item.hint} ${item.keywords}`.toLowerCase();
        return tokens.every((token) => haystack.includes(token));
      });

    const groupMap = new Map();
    scored.forEach((entry) => {
      const name = entry.item.group;
      if (!groupMap.has(name)) groupMap.set(name, { name, order: entry.order, score: entry.score, items: [] });
      const group = groupMap.get(name);
      group.order = Math.min(group.order, entry.order);
      group.score = Math.max(group.score, entry.score);
      group.items.push(entry);
    });
    const groups = Array.from(groupMap.values()).sort((a, b) => {
      if (tokens.length) return (b.score - a.score) || (a.order - b.order);
      return a.order - b.order;
    });
    groups.forEach((group) => group.items.sort((a, b) => (b.score - a.score) || (a.order - b.order)));

    const matches = groups.flatMap((group) => group.items.map((entry) => entry.item));
    paletteResults = matches;
    paletteActive = 0;

    if (!matches.length) {
      resultsEl.innerHTML = `
        <div class="palette-empty">
          <strong>No matches found</strong>
          <p>Try “Curium”, “LiDAR”, “Python” or “contact”.</p>
        </div>
      `;
      inputEl.removeAttribute('aria-activedescendant');
      if (statusEl) statusEl.textContent = '0 results';
      return;
    }

    let html = '';
    let index = 0;
    groups.forEach((group, groupIndex) => {
      html += `<div class="palette-group" role="group" aria-labelledby="palette-group-${groupIndex}"><div class="palette-group-label" id="palette-group-${groupIndex}">${escapeHtml(group.name)}</div>`;
      group.items.forEach(({ item }) => {
        const itemIndex = index++;
        const active = itemIndex === 0;
        const iconClass = item.iconFill ? 'icon icon-fill' : 'icon';
        const enterIcon = item.type === 'external' ? '#i-arrow-up-right' : '#i-arrow-right';
        html += `
          <button class="palette-item${active ? ' is-active' : ''}" type="button" role="option" id="palette-opt-${itemIndex}" data-index="${itemIndex}" aria-selected="${active}">
            <span class="palette-item-icon"><svg class="${iconClass}" aria-hidden="true"><use href="#i-${item.icon}"></use></svg></span>
            <span class="palette-item-text">
              <span class="palette-item-label">${highlightText(item.label, tokens)}</span>
              <span class="palette-item-hint">${highlightText(item.hint, tokens)}</span>
            </span>
            <svg class="icon palette-item-enter" aria-hidden="true"><use href="${enterIcon}"></use></svg>
          </button>
        `;
      });
      html += '</div>';
    });

    resultsEl.innerHTML = html;
    resultsEl.scrollTop = 0;
    inputEl.setAttribute('aria-activedescendant', 'palette-opt-0');
    if (statusEl) statusEl.textContent = `${matches.length} ${matches.length === 1 ? 'result' : 'results'}`;
  }

  function setPaletteActive(index) {
    const items = $$('.palette-item', $('#palette-results'));
    if (!items.length) return;
    paletteActive = (index + items.length) % items.length;
    const inputEl = $('#search-input');

    items.forEach((item, itemIndex) => {
      const active = itemIndex === paletteActive;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
      if (active) {
        inputEl.setAttribute('aria-activedescendant', item.id);
        item.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function openSearch(trigger) {
    const modal = $('#search-palette');
    const inputEl = $('#search-input');
    if (!modal || !inputEl) return;

    paletteReturnFocus = trigger || document.activeElement;
    inputEl.value = '';
    renderPalette('');
    openModal(modal, paletteReturnFocus);
    window.requestAnimationFrame(() => inputEl.focus({ preventScroll: true }));
  }

  function activatePaletteItem(index) {
    const item = paletteResults[index];
    if (!item) return;
    const palette = $('#search-palette');
    const paletteInput = $('#search-input');

    if (item.type === 'section') {
      const target = $(item.value);
      closeModal(palette);
      if (target) target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      return;
    }

    if (item.type === 'project') {
      const returnTo = paletteReturnFocus;
      closeModal(palette, false);
      openProject(item.value, returnTo);
      return;
    }

    if (item.type === 'note') {
      const note = document.getElementById(item.value);
      closeModal(palette, false);
      if (note) {
        openNote(note, true);
        note.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
        const trigger = $('.note-trigger', note);
        if (trigger) trigger.focus({ preventScroll: true });
      }
      return;
    }

    if (item.type === 'email') {
      closeModal(palette);
      window.location.href = item.value;
      return;
    }

    if (item.type === 'external') {
      window.open(item.value, '_blank', 'noopener,noreferrer');
      closeModal(palette);
      return;
    }

    if (item.type === 'action' && item.value === 'copy-email') {
      closeModal(palette);
      copyText(EMAIL).then((copied) => {
        showToast(copied ? 'Email address copied to clipboard' : `Could not copy automatically. The email is ${EMAIL}`);
      });
      return;
    }

    if (paletteInput) paletteInput.value = '';
  }

  function initSearch() {
    const palette = $('#search-palette');
    const inputEl = $('#search-input');
    const resultsEl = $('#palette-results');
    if (!palette || !inputEl || !resultsEl) return;

    inputEl.addEventListener('input', () => renderPalette(inputEl.value));

    inputEl.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setPaletteActive(paletteActive + 1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setPaletteActive(paletteActive - 1);
      } else if (event.key === 'Home' && paletteResults.length) {
        event.preventDefault();
        setPaletteActive(0);
      } else if (event.key === 'End' && paletteResults.length) {
        event.preventDefault();
        setPaletteActive(paletteResults.length - 1);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (paletteResults.length) activatePaletteItem(paletteActive);
      }
    });

    resultsEl.addEventListener('click', (event) => {
      const item = event.target.closest('.palette-item');
      if (!item) return;
      activatePaletteItem(Number(item.dataset.index));
    });

    // mousemove (not mouseover) so a stationary pointer that happens to sit
    // over the results after opening — e.g. the footer or mobile menu button —
    // does not hijack the default first result and scroll the list on open.
    resultsEl.addEventListener('mousemove', (event) => {
      const item = event.target.closest('.palette-item');
      if (!item) return;
      const index = Number(item.dataset.index);
      if (Number.isFinite(index) && index !== paletteActive) setPaletteActive(index);
    });

    $$('[data-open-search]').forEach((button) => {
      button.addEventListener('click', () => {
        const insideMenu = Boolean(button.closest('#mobile-menu'));
        const menuToggle = $('.menu-toggle');
        if (insideMenu) closeMobileMenu(false);
        openSearch(insideMenu ? menuToggle : button);
      });
    });
  }

  /* ========================================================================
     Notes accordion
     ======================================================================== */
  function setNoteState(note, open) {
    if (!note) return;
    const trigger = $('.note-trigger', note);
    const body = $('.note-body', note);
    const label = $('[data-note-label]', note);

    note.classList.toggle('is-open', open);
    if (trigger) trigger.setAttribute('aria-expanded', String(open));
    if (body) {
      if (open) body.removeAttribute('inert');
      else body.setAttribute('inert', '');
    }
    if (label) label.textContent = open ? 'Close note' : 'Read note';
  }

  function openNote(note, exclusive = true) {
    if (!note) return;
    if (exclusive) {
      $$('.note.is-open').forEach((other) => {
        if (other !== note) setNoteState(other, false);
      });
    }
    setNoteState(note, true);
  }

  function initNotes() {
    $$('.note').forEach((note) => {
      const trigger = $('.note-trigger', note);
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const isOpen = note.classList.contains('is-open');
        if (isOpen) setNoteState(note, false);
        else openNote(note, true);
      });
    });
  }

  /* ========================================================================
     Mobile menu
     ======================================================================== */
  function openMobileMenu() {
    const menu = $('#mobile-menu');
    const toggle = $('.menu-toggle');
    const header = $('#site-header');
    if (!menu || !toggle || menuOpen) return;

    menuOpen = true;
    menu.removeAttribute('inert');
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    if (header) header.classList.add('is-menu-open');
    syncScrollLock();

    window.requestAnimationFrame(() => {
      const first = $('a[href], button', menu);
      if (first) first.focus({ preventScroll: true });
    });
  }

  function closeMobileMenu(restoreFocus = true) {
    const menu = $('#mobile-menu');
    const toggle = $('.menu-toggle');
    const header = $('#site-header');
    if (!menu || !toggle || !menuOpen) return;

    menuOpen = false;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    menu.setAttribute('inert', '');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    if (header) header.classList.remove('is-menu-open');
    syncScrollLock();

    if (restoreFocus) toggle.focus({ preventScroll: true });
  }

  function trapMenuFocus(event) {
    const menu = $('#mobile-menu');
    const toggle = $('.menu-toggle');
    if (!menu || !toggle) return;
    const focusables = [toggle, ...getFocusable(menu)];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || !focusables.includes(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function initMobileMenu() {
    const toggle = $('.menu-toggle');
    const menu = $('#mobile-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
      if (menuOpen) closeMobileMenu();
      else openMobileMenu();
    });

    // Let in-page navigation links close the menu and then jump naturally.
    $$('.mobile-link, .mobile-menu-foot a', menu).forEach((link) => {
      link.addEventListener('click', () => closeMobileMenu(false));
    });
  }

  /* ========================================================================
     Header: scrolled state, reading progress, scrollspy
     ======================================================================== */
  function initHeaderScroll() {
    const header = $('#site-header');
    const progressBar = $('#scroll-progress-bar');
    const navLinks = $$('.nav-link');
    // DOM order matters: each qualifying section overwrites the last, so the
    // deepest section above the probe wins.
    const sectionIds = ['about', 'work', 'notes', 'toolkit', 'contact'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    let ticking = false;

    function update() {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', scrollY > 14);

      if (progressBar) {
        const max = HTML.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
        progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      const probe = scrollY + window.innerHeight * 0.34;
      let activeId = '';
      sections.forEach((section) => {
        const top = section.getBoundingClientRect().top + scrollY;
        if (top <= probe) activeId = section.id;
      });

      navLinks.forEach((link) => {
        const active = link.dataset.nav === activeId;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        update();
      });
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    update();
  }

  /* ========================================================================
     Scroll reveal
     ======================================================================== */
  function initReveal() {
    const items = $$('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window) || prefersReduced()) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.08 });

    items.forEach((item) => observer.observe(item));
  }

  /* ========================================================================
     Toast + clipboard
     ======================================================================== */
  let toastTimer = 0;

  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      // Fall through to the legacy path below.
    }

    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const copied = document.execCommand('copy');
      area.remove();
      return copied;
    } catch (error) {
      return false;
    }
  }

  function initCopyButtons() {
    $$('[data-copy-email]').forEach((button) => {
      button.addEventListener('click', async () => {
        const copied = await copyText(EMAIL);
        if (copied) {
          showToast('Email address copied to clipboard');
          const label = $('[data-copy-email-label]', button);
          if (label) {
            label.textContent = 'Email copied';
            window.setTimeout(() => { label.textContent = 'Copy email address'; }, 2200);
          }
        } else {
          showToast(`Could not copy automatically. The email is ${EMAIL}`);
        }
      });
    });
  }

  /* ========================================================================
     Islamabad clock (PKT)
     ======================================================================== */
  function initClock() {
    const clocks = $$('[data-clock], [data-clock-short]');
    if (!clocks.length) return;

    function update() {
      let time;
      try {
        time = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }).format(new Date());
      } catch (error) {
        const now = new Date(Date.now() + 5 * 60 * 60 * 1000);
        let hours = now.getUTCHours();
        const minutes = pad2(now.getUTCMinutes());
        const suffix = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        time = `${pad2(hours)}:${minutes} ${suffix}`;
      }
      clocks.forEach((clock) => { clock.textContent = time.replace(/\s+/g, ' '); });
    }

    update();
    window.setInterval(update, 15000);
  }

  /* ========================================================================
     Global events
     ======================================================================== */
  function initGlobalEvents() {
    // Open a project from any card or all-work entry.
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-project]');
      if (!trigger) return;
      event.preventDefault();
      openProject(trigger.dataset.project, trigger);
    });

    // Backdrops and close buttons.
    $$('[data-close-modal]').forEach((closer) => {
      closer.addEventListener('click', () => {
        const modal = closer.closest('.modal');
        if (modal) closeModal(modal);
      });
    });

    // All work modal.
    const workModal = $('#work-modal');
    $$('[data-open-all]').forEach((button) => {
      button.addEventListener('click', () => {
        if (!workModal) return;
        openModal(workModal, button);
        window.requestAnimationFrame(() => scaleAllPreviews(workModal));
      });
    });

    // Project next / previous controls.
    $$('[data-project-prev]').forEach((button) => {
      button.addEventListener('click', () => stepProject(-1));
    });
    $$('[data-project-next]').forEach((button) => {
      button.addEventListener('click', () => stepProject(1));
    });

    // Back to top.
    $$('[data-back-to-top]').forEach((button) => {
      button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
      });
    });

    // Keyboard shortcuts.
    document.addEventListener('keydown', (event) => {
      const key = event.key;
      const top = modalStack[modalStack.length - 1];

      // Cmd/Ctrl + K toggles the palette.
      if ((event.metaKey || event.ctrlKey) && key.toLowerCase() === 'k') {
        event.preventDefault();
        const palette = $('#search-palette');
        if (top && top.el === palette) {
          closeModal(palette);
        } else {
          if (menuOpen) closeMobileMenu(false);
          const trigger = top ? document.activeElement : (menuOpen ? $('.menu-toggle') : document.activeElement);
          openSearch(trigger);
        }
        return;
      }

      // Escape closes the top-most layer.
      if (key === 'Escape') {
        if (top) {
          event.preventDefault();
          closeModal(top.el);
          return;
        }
        if (menuOpen) {
          event.preventDefault();
          closeMobileMenu();
          return;
        }
      }

      // Keep focus inside the active layer.
      if (key === 'Tab') {
        if (top) {
          trapFocus(event, top.el);
          return;
        }
        if (menuOpen) {
          trapMenuFocus(event);
          return;
        }
      }

      if (top) {
        // Left / right arrows step through projects.
        if (top.el.id === 'project-modal' && !event.metaKey && !event.ctrlKey && !event.altKey) {
          if (key === 'ArrowLeft') {
            event.preventDefault();
            stepProject(-1);
          } else if (key === 'ArrowRight') {
            event.preventDefault();
            stepProject(1);
          }
        }
        return;
      }

      if (menuOpen) return;

      // "/" opens search when the visitor isn't already typing.
      const target = event.target;
      const isTyping = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
      if (key === '/' && !isTyping && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        openSearch(document.activeElement);
      }
    });

    // Platform-specific shortcut hint.
    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
    if (!isMac) {
      $$('[data-kbd]').forEach((kbd) => { kbd.textContent = 'Ctrl K'; });
    }

    // Keep modal previews crisp when the viewport changes.
    window.addEventListener('resize', () => {
      window.clearTimeout(previewResizeTimer);
      previewResizeTimer = window.setTimeout(() => scaleAllPreviews(document), 80);
    });
  }

  /* ========================================================================
     Init
     ======================================================================== */
  function init() {
    // Start the hero word-rise as early as possible.
    BODY.classList.add('is-loaded');

    initMarquee();
    buildWorkIndex();
    registerPreviews(document);
    initNotes();
    initSearch();
    initMobileMenu();
    initHeaderScroll();
    initReveal();
    initCopyButtons();
    initClock();
    initGlobalEvents();

    window.requestAnimationFrame(() => scaleAllPreviews(document));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
