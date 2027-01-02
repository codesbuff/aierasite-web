/*!
 * Yosemite Motion Kit (motion-kit.js) v1.0.0
 * Declarative, zero-invasive web motion upgrade layer powered by Anime.js v4.
 * Created by 优设美地 (Yosemite) · Not affiliated with Anime.js officially.
 * License: MIT
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.YosemiteMotion = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const PRESETS = {
    // 克制苹果风：稳重、干净、几乎无多余回弹
    apple: {
      name: 'apple',
      label: '苹果克制风',
      spring: { stiffness: 260, damping: 24, mass: 1 },
      microSpring: { stiffness: 360, damping: 24, mass: 0.9 },
      dragRelease: { stiffness: 210, damping: 18 },
      staggerMs: 32,
      charStaggerMs: 28,
      travelY: 18,
      rotateX: -32,
      tiltDeg: -0.6,
      svgDuration: 920,
      countDuration: 1000,
    },
    // Linear 科技风：利落、紧绷、响应极快
    linear: {
      name: 'linear',
      label: 'Linear 科技风',
      spring: { stiffness: 360, damping: 23, mass: 0.9 },
      microSpring: { stiffness: 440, damping: 20, mass: 0.85 },
      dragRelease: { stiffness: 280, damping: 16 },
      staggerMs: 26,
      charStaggerMs: 22,
      travelY: 22,
      rotateX: -55,
      tiltDeg: -1.1,
      svgDuration: 820,
      countDuration: 920,
    },
    // 灵动独立开发风：有弹性、活泼、强微交互记忆点
    playful: {
      name: 'playful',
      label: '灵动独立开发风',
      spring: { stiffness: 240, damping: 13, mass: 1 },
      microSpring: { stiffness: 420, damping: 11, mass: 0.9 },
      dragRelease: { stiffness: 220, damping: 10 },
      staggerMs: 46,
      charStaggerMs: 40,
      travelY: 32,
      rotateX: -82,
      tiltDeg: -2.0,
      svgDuration: 1100,
      countDuration: 1200,
    },
  };

  const BURST_COLORS = ['#ff5d5d', '#f97316', '#fbbf24', '#34d399', '#60a5fa', '#c084fc'];

  let activePreset = PRESETS.linear;
  let enabled = true;
  let cleanupTasks = [];
  let runningLoops = [];
  let initializedRoot = null;

  function getAnime(customLib) {
    return customLib || (typeof window !== 'undefined' ? window.anime : null);
  }

  function prefersReducedMotion() {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function addListener(el, evt, fn, opts) {
    el.addEventListener(evt, fn, opts);
    cleanupTasks.push(() => el.removeEventListener(evt, fn, opts));
  }

  function getPreset(name) {
    return PRESETS[name] || PRESETS.linear;
  }

  function splitTitleChars(el) {
    if (el.dataset.ymSplitReady === '1') {
      return el.querySelectorAll('.ym-char');
    }
    const raw = el.textContent || '';
    el.dataset.ymOriginalText = raw;
    el.dataset.ymSplitReady = '1';
    el.textContent = '';
    for (const ch of raw) {
      const span = document.createElement('span');
      span.className = 'ym-char';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      el.appendChild(span);
    }
    return el.querySelectorAll('.ym-char');
  }

  function restoreSplitTitles(scope) {
    scope.querySelectorAll('[data-motion="split-title"][data-ym-split-ready="1"]').forEach((el) => {
      if (el.dataset.ymOriginalText != null) {
        el.textContent = el.dataset.ymOriginalText;
      }
      delete el.dataset.ymSplitReady;
      el.style.opacity = '';
      el.style.transform = '';
    });
  }

  function setupSplitTitle(el, anime, preset) {
    const chars = splitTitleChars(el);
    const parent = el.parentElement;
    if (parent && !parent.style.perspective) {
      parent.style.perspective = '720px';
    }

    const play = () => {
      anime.animate(chars, {
        opacity: [0, 1],
        y: [preset.travelY, 0],
        rotateX: [preset.rotateX, 0],
        scale: [0.88, 1],
        delay: anime.stagger(preset.charStaggerMs),
        ease: anime.createSpring(preset.spring),
      });
    };

    if (el.dataset.motionHover === 'true') {
      chars.forEach((ch) => {
        addListener(ch, 'mouseenter', () => {
          anime.animate(ch, {
            y: [0, -10, 0],
            scale: [1, 1.14, 1],
            ease: anime.createSpring(preset.microSpring),
          });
        });
      });
    }

    play();
    el._ymReplay = play;
  }

  function setupStaggerGrid(el, anime, preset) {
    const items = Array.from(el.children);
    if (!items.length) return;

    const gridSpec = (el.dataset.motionGrid || '').split('x').map(Number);
    const hasGrid = gridSpec.length === 2 && gridSpec[0] > 0 && gridSpec[1] > 0;
    const staggerOpts = hasGrid
      ? { grid: [gridSpec[0], gridSpec[1]], from: el.dataset.motionFrom || 'center' }
      : { from: el.dataset.motionFrom || 'first' };

    const play = () => {
      anime.animate(items, {
        opacity: [0, 1],
        y: [preset.travelY, 0],
        scale: [0.9, 1],
        delay: anime.stagger(preset.staggerMs, staggerOpts),
        ease: anime.createSpring(preset.spring),
      });
    };

    if (el.dataset.motionRipple === 'true') {
      items.forEach((item, idx) => {
        addListener(item, 'click', () => {
          const opts = hasGrid
            ? { grid: [gridSpec[0], gridSpec[1]], from: idx }
            : { from: idx };
          anime.animate(items, {
            scale: [
              { to: 1.08, duration: 140, ease: 'outQuad' },
              { to: 1, ease: anime.createSpring(preset.spring) },
            ],
            delay: anime.stagger(preset.staggerMs, opts),
          });
        });
      });
    }

    play();
    el._ymReplay = play;
    cleanupTasks.push(() => {
      items.forEach((it) => {
        it.style.opacity = '';
        it.style.transform = '';
      });
    });
  }

  function setupSvgDraw(el, anime, preset) {
    const selector = el.querySelector('.draw-path') ? '.draw-path' : 'path, circle, rect, line, polyline';
    const targets = el.querySelectorAll(selector);
    if (!targets.length || !anime.svg || !anime.svg.createDrawable) return;

    const drawables = anime.svg.createDrawable(targets);
    const play = () => {
      anime.animate(drawables, {
        draw: ['0 0', '0 1'],
        duration: preset.svgDuration,
        delay: anime.stagger(140),
        ease: 'inOutQuart',
      });
    };

    play();
    el._ymReplay = play;
    cleanupTasks.push(() => {
      targets.forEach((t) => {
        t.removeAttribute('stroke-dasharray');
        t.removeAttribute('stroke-dashoffset');
      });
    });
  }

  function setupDraggable(el, anime, preset) {
    if (!anime.createDraggable) return;
    const containerSel = el.dataset.motionContainer;
    const container = containerSel ? document.querySelector(containerSel) : el.parentElement;

    const instance = anime.createDraggable(el, {
      container: container || undefined,
      x: { snap: 0 },
      y: { snap: 0 },
      releaseStiffness: preset.dragRelease.stiffness,
      releaseDamping: preset.dragRelease.damping,
      velocityMultiplier: preset.name === 'playful' ? 1.5 : 1.0,
    });

    cleanupTasks.push(() => {
      if (instance && typeof instance.disable === 'function') instance.disable();
      el.style.transform = '';
    });

    el._ymReplay = () => {
      anime.createTimeline({
        onComplete: () => instance && typeof instance.refresh === 'function' && instance.refresh(),
      })
        .add(el, { x: 76, y: -32, rotate: preset.name === 'apple' ? 3 : 8, duration: 260, ease: 'outCubic' })
        .add(el, { x: 0, y: 0, rotate: 0, ease: anime.createSpring(preset.dragRelease) });
    };
  }

  function setupCountUp(el, anime, preset) {
    const rawTarget = Number(el.dataset.target);
    if (Number.isNaN(rawTarget)) return;
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const decimals = Number(el.dataset.decimals || 0);

    const play = () => {
      const state = { val: 0 };
      anime.animate(state, {
        val: rawTarget,
        duration: preset.countDuration,
        ease: 'outExpo',
        onUpdate: () => {
          const formatted = decimals > 0
            ? state.val.toFixed(decimals)
            : Math.round(state.val).toLocaleString();
          el.textContent = `${prefix}${formatted}${suffix}`;
        },
      });
    };

    play();
    el._ymReplay = play;
  }

  function setupLikeBurst(el, anime, preset) {
    let layer = el.querySelector('.ym-burst-layer');
    if (!layer) {
      layer = document.createElement('span');
      layer.className = 'ym-burst-layer';
      layer.setAttribute('aria-hidden', 'true');
      const count = preset.name === 'apple' ? 6 : 10;
      for (let i = 0; i < count; i++) {
        const dot = document.createElement('span');
        dot.className = 'ym-burst-dot';
        dot.style.background = BURST_COLORS[i % BURST_COLORS.length];
        layer.appendChild(dot);
      }
      el.appendChild(layer);
    }

    let toast = el.querySelector('.ym-burst-toast');
    if (!toast && el.dataset.motionToast) {
      toast = document.createElement('span');
      toast.className = 'ym-burst-toast';
      toast.textContent = el.dataset.motionToast;
      toast.style.color = '#ff5d5d';
      el.appendChild(toast);
    }

    const trigger = () => {
      anime.animate(el, {
        scale: [0.9, 1.06, 1],
        ease: anime.createSpring(preset.microSpring),
      });
      const icon = el.querySelector('svg');
      if (icon) {
        anime.animate(icon, {
          scale: [0.6, 1.35, 1],
          rotate: preset.name === 'apple' ? [0, 0] : [-14, 10, 0],
          ease: anime.createSpring(preset.microSpring),
        });
      }
      const dots = layer.querySelectorAll('.ym-burst-dot');
      dots.forEach((dot, i) => {
        const angle = (Math.PI * 2 * i) / dots.length;
        const dist = preset.name === 'apple' ? 32 : 46 + (i % 2) * 14;
        anime.animate(dot, {
          x: [0, Math.cos(angle) * dist],
          y: [0, Math.sin(angle) * dist],
          scale: [1.1, 0],
          opacity: [1, 0],
          duration: 560,
          ease: 'outExpo',
        });
      });
      if (toast) {
        anime.animate(toast, {
          y: [0, -28],
          opacity: [1, 0],
          duration: 620,
          ease: 'outCubic',
        });
      }
    };

    addListener(el, 'click', trigger);
    el._ymReplay = trigger;

    cleanupTasks.push(() => {
      if (layer && layer.parentNode === el) layer.remove();
      if (toast && toast.parentNode === el) toast.remove();
    });
  }

  function setupNavPill(el, anime, preset, reduced) {
    const tabs = Array.from(el.querySelectorAll('[data-motion-tab]'));
    if (!tabs.length) return;

    let pill = el.querySelector('.ym-nav-pill');
    if (!pill) {
      pill = document.createElement('span');
      pill.className = 'ym-nav-pill';
      pill.setAttribute('aria-hidden', 'true');
      el.prepend(pill);
    }

    let activeTab = tabs.find((t) => t.classList.contains('is-active') || t.getAttribute('aria-selected') === 'true') || tabs[0];

    function moveTo(tab, immediate) {
      activeTab = tab;
      tabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      const left = tab.offsetLeft;
      const top = tab.offsetTop;
      const width = tab.offsetWidth;
      const height = tab.offsetHeight;
      if (immediate || reduced || !anime) {
        pill.style.width = `${width}px`;
        pill.style.height = `${height}px`;
        pill.style.transform = `translateX(${left}px) translateY(${top}px)`;
      } else {
        pill.style.height = `${height}px`;
        anime.animate(pill, {
          x: left,
          y: top,
          width,
          scaleX: preset.name === 'apple' ? [1, 1.04, 1] : [1, 1.12, 1],
          ease: anime.createSpring(preset.spring),
        });
        anime.animate(tab, {
          scale: [0.95, 1.04, 1],
          ease: anime.createSpring(preset.microSpring),
        });
      }
    }

    requestAnimationFrame(() => moveTo(activeTab, true));

    tabs.forEach((tab) => {
      addListener(tab, 'click', () => moveTo(tab, false));
    });
    if (typeof window !== 'undefined') {
      addListener(window, 'resize', () => moveTo(activeTab, true));
    }

    cleanupTasks.push(() => {
      if (pill && pill.parentNode === el) pill.remove();
    });
  }

  function setupScrollReveal(el, anime, preset) {
    const rootSel = el.dataset.motionRoot;
    const rootEl = rootSel ? document.querySelector(rootSel) : null;
    let shown = false;

    const reset = () => {
      shown = false;
      el.style.opacity = '0';
      el.style.transform = `translateY(${preset.travelY}px) scale(0.97)`;
      el.querySelectorAll('[data-motion-bar]').forEach((b) => {
        b.style.transformOrigin = 'left center';
        b.style.transform = 'scaleX(0)';
      });
    };

    const reveal = () => {
      if (shown) return;
      shown = true;
      anime.animate(el, {
        opacity: [0, 1],
        y: [preset.travelY, 0],
        rotate: [preset.tiltDeg, 0],
        scale: [0.97, 1],
        ease: anime.createSpring(preset.spring),
      });
      const bars = el.querySelectorAll('[data-motion-bar]');
      if (bars.length) {
        anime.animate(bars, {
          scaleX: [0, 1],
          duration: 720,
          delay: 120,
          ease: 'outExpo',
        });
      }
    };

    reset();

    if (typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              reveal();
              io.unobserve(el);
            }
          });
        },
        { root: rootEl, threshold: 0.15 }
      );
      io.observe(el);
      cleanupTasks.push(() => {
        io.disconnect();
        el.style.opacity = '';
        el.style.transform = '';
        el.querySelectorAll('[data-motion-bar]').forEach((b) => { b.style.transform = ''; });
      });
    } else {
      reveal();
    }

    el._ymReplay = () => {
      reset();
      requestAnimationFrame(reveal);
    };
  }

  function setupAccordion(el, anime, preset, reduced) {
    const items = Array.from(el.querySelectorAll('[data-motion-accordion-item]'));
    if (!items.length) return;
    const single = el.dataset.motionSingle === 'true';

    function setOpen(item, open, immediate) {
      const trigger = item.querySelector('[data-motion-trigger]');
      const body = item.querySelector('[data-motion-body]');
      const chevron = item.querySelector('[data-motion-chevron]');
      if (!body) return;

      item.dataset.open = open ? 'true' : 'false';
      if (trigger) trigger.setAttribute('aria-expanded', String(open));

      const innerItems = body.querySelectorAll('[data-motion-item]');
      if (immediate || reduced || !anime) {
        body.style.height = open ? 'auto' : '0px';
        body.style.opacity = open ? '1' : '0';
        body.style.overflow = open ? 'visible' : 'hidden';
        innerItems.forEach((c) => { c.style.opacity = ''; c.style.transform = ''; });
        if (chevron) chevron.style.transform = open ? 'rotate(180deg)' : 'rotate(0deg)';
        return;
      }

      if (open) {
        body.style.overflow = 'hidden';
        body.style.height = 'auto';
        const targetH = body.scrollHeight;
        body.style.height = '0px';
        innerItems.forEach((c) => {
          c.style.opacity = '0';
          c.style.transform = 'translateY(8px)';
        });

        anime.animate(body, {
          height: [0, targetH],
          opacity: [0, 1],
          ease: anime.createSpring(preset.spring),
          onComplete: () => {
            if (item.dataset.open === 'true') {
              body.style.height = 'auto';
              body.style.overflow = 'visible';
            }
          },
        });
        if (chevron) {
          anime.animate(chevron, { rotate: 180, ease: anime.createSpring(preset.microSpring) });
        }
        if (innerItems.length) {
          anime.animate(innerItems, {
            opacity: [0, 1],
            y: [8, 0],
            delay: anime.stagger(36),
            duration: 240,
            ease: 'outCubic',
          });
        }
      } else {
        const currentH = body.scrollHeight;
        body.style.overflow = 'hidden';
        body.style.height = `${currentH}px`;
        anime.animate(body, {
          height: [currentH, 0],
          opacity: [1, 0],
          duration: 240,
          ease: 'outCubic',
        });
        if (chevron) {
          anime.animate(chevron, { rotate: 0, ease: anime.createSpring(preset.microSpring) });
        }
      }
    }

    items.forEach((item) => {
      const trigger = item.querySelector('[data-motion-trigger]');
      setOpen(item, item.dataset.open === 'true', true);
      if (trigger) {
        addListener(trigger, 'click', () => {
          const next = item.dataset.open !== 'true';
          if (single && next) {
            items.forEach((other) => {
              if (other !== item && other.dataset.open === 'true') setOpen(other, false, false);
            });
          }
          setOpen(item, next, false);
        });
      }
    });
  }

  function setupHoverPill(el, anime, preset, reduced) {
    const getItems = () => {
      const explicit = Array.from(el.querySelectorAll('[data-motion-hover-item]'));
      if (explicit.length) return explicit;
      return Array.from(el.children).filter((child) =>
        child.matches('a, button, [role="tab"], [role="menuitem"]')
      );
    };
    const items = getItems();
    if (!items.length) return;

    const allowActive = el.dataset.motionHoverActive === 'true';
    const targetOpacity = Number(el.dataset.motionHoverOpacity) || 0.08;
    const pill = document.createElement('span');
    pill.className = 'ym-hover-pill';
    pill.setAttribute('aria-hidden', 'true');
    el.insertBefore(pill, el.firstChild);

    let visible = false;
    let currentAnim = null;

    function isActive(item) {
      return !allowActive && (item.classList.contains('is-active') || item.classList.contains('active') || item.getAttribute('aria-current') === 'page');
    }

    function stopAnim() {
      if (currentAnim && typeof currentAnim.pause === 'function') {
        try { currentAnim.pause(); } catch {}
      }
      currentAnim = null;
    }

    function hidePill() {
      if (!visible) return;
      visible = false;
      stopAnim();
      if (reduced || !anime) {
        pill.style.opacity = '0';
        return;
      }
      currentAnim = anime.animate(pill, {
        opacity: 0,
        duration: 160,
        ease: 'outQuad',
      });
    }

    function moveTo(item) {
      if (!item || isActive(item) || !item.offsetWidth) {
        hidePill();
        return;
      }
      const x = item.offsetLeft;
      const y = item.offsetTop;
      const w = item.offsetWidth;
      const h = item.offsetHeight;
      stopAnim();

      if (reduced || !anime) {
        pill.style.width = `${w}px`;
        pill.style.height = `${h}px`;
        pill.style.transform = `translateX(${x}px) translateY(${y}px)`;
        pill.style.opacity = String(targetOpacity);
        visible = true;
        return;
      }

      if (!visible) {
        pill.style.width = `${w}px`;
        pill.style.height = `${h}px`;
        pill.style.transform = `translateX(${x}px) translateY(${y}px)`;
        visible = true;
        currentAnim = anime.animate(pill, {
          opacity: [0, targetOpacity],
          x,
          y,
          scale: [0.96, 1],
          duration: 180,
          ease: 'outCubic',
        });
      } else {
        currentAnim = anime.animate(pill, {
          x,
          y,
          width: w,
          height: h,
          opacity: targetOpacity,
          scale: 1,
          ease: anime.createSpring({
            stiffness: preset.spring.stiffness + 80,
            damping: preset.spring.damping + 4,
          }),
        });
      }
    }

    addListener(el, 'pointerover', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const item = items.find((node) => node === e.target || node.contains(e.target));
      if (item) moveTo(item);
    });
    addListener(el, 'pointerleave', hidePill);
    addListener(el, 'click', hidePill, true);

    cleanupTasks.push(() => {
      stopAnim();
      pill.remove();
    });
  }

  function setupWaveLoader(el, anime) {
    const dots = el.children;
    if (!dots.length) return;
    const anim = anime.animate(dots, {
      scaleY: [1, 2.4, 1],
      y: [0, -5, 0],
      delay: anime.stagger(90),
      duration: 660,
      ease: 'inOutSine',
      loop: true,
    });
    runningLoops.push(anim);
    cleanupTasks.push(() => {
      if (anim && typeof anim.pause === 'function') anim.pause();
      Array.from(dots).forEach((d) => { d.style.transform = ''; });
    });
  }

  function openModal(modalEl, backdropEl, customLib) {
    const anime = getAnime(customLib);
    if (!modalEl) return;
    modalEl.hidden = false;
    if (backdropEl) backdropEl.hidden = false;

    if (!enabled || !anime || prefersReducedMotion()) {
      modalEl.style.opacity = '1';
      modalEl.style.transform = '';
      modalEl.querySelectorAll('[data-motion-item]').forEach((el) => {
        el.style.opacity = '';
        el.style.transform = '';
      });
      if (backdropEl) backdropEl.style.opacity = '1';
      return;
    }

    const items = modalEl.querySelectorAll('[data-motion-item]');
    // Pre-hide staggered children so they never flash at opacity:1 while modal enters
    modalEl.style.opacity = '0';
    if (backdropEl) backdropEl.style.opacity = '0';
    items.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(12px)';
    });

    const tl = anime.createTimeline();
    if (backdropEl) {
      tl.add(backdropEl, { opacity: [0, 1], duration: 220, ease: 'outQuad' }, 0);
    }
    tl.add(
      modalEl,
      {
        opacity: [0, 1],
        y: [activePreset.travelY, 0],
        scale: [0.93, 1],
        rotateX: [activePreset.name === 'apple' ? -4 : -12, 0],
        ease: anime.createSpring(activePreset.spring),
      },
      backdropEl ? 45 : 0
    );
    if (items.length) {
      tl.add(
        items,
        {
          opacity: [0, 1],
          y: [12, 0],
          delay: anime.stagger(42),
          duration: 280,
          ease: 'outCubic',
        },
        backdropEl ? 110 : 65
      );
    }
  }

  function closeModal(modalEl, backdropEl, customLib) {
    const anime = getAnime(customLib);
    if (!modalEl) return;
    if (!enabled || !anime || prefersReducedMotion()) {
      modalEl.hidden = true;
      if (backdropEl) backdropEl.hidden = true;
      return;
    }
    const tl = anime.createTimeline({
      onComplete: () => {
        modalEl.hidden = true;
        if (backdropEl) backdropEl.hidden = true;
      },
    });
    tl.add(modalEl, { opacity: 0, y: 10, scale: 0.96, duration: 180, ease: 'inQuad' });
    if (backdropEl) {
      tl.add(backdropEl, { opacity: 0, duration: 180 }, '-=120');
    }
  }

  function openFromCard(cardEl, modalEl, backdropEl, customLib) {
    const anime = getAnime(customLib);
    if (!modalEl) return;
    if (!cardEl || typeof cardEl.getBoundingClientRect !== 'function') {
      openModal(modalEl, backdropEl, customLib);
      return;
    }

    const cardRect = cardEl.getBoundingClientRect();
    modalEl._ymOriginCard = cardEl;
    modalEl.hidden = false;
    if (backdropEl) backdropEl.hidden = false;

    if (!enabled || !anime || prefersReducedMotion() || !cardRect.width || !cardRect.height) {
      modalEl.style.opacity = '1';
      modalEl.style.transform = '';
      modalEl.querySelectorAll('[data-motion-item]').forEach((el) => {
        el.style.opacity = '';
        el.style.transform = '';
      });
      if (backdropEl) backdropEl.style.opacity = '1';
      return;
    }

    modalEl.style.transform = '';
    const modalRect = modalEl.getBoundingClientRect();
    const dx = (cardRect.left + cardRect.width / 2) - (modalRect.left + modalRect.width / 2);
    const dy = (cardRect.top + cardRect.height / 2) - (modalRect.top + modalRect.height / 2);
    const sx = Math.max(0.45, Math.min(0.92, cardRect.width / Math.max(1, modalRect.width)));
    const sy = Math.max(0.45, Math.min(0.92, cardRect.height / Math.max(1, modalRect.height)));

    // Keep visual media solid during FLIP; only stagger copy/action [data-motion-item] nodes
    const items = modalEl.querySelectorAll('[data-motion-item]');
    if (backdropEl) backdropEl.style.opacity = '0';
    items.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(10px)';
    });

    const tl = anime.createTimeline();
    if (backdropEl) {
      tl.add(backdropEl, { opacity: [0, 1], duration: 220, ease: 'outQuad' }, 0);
    }
    tl.add(
      modalEl,
      {
        x: [dx, 0],
        y: [dy, 0],
        scaleX: [sx, 1],
        scaleY: [sy, 1],
        opacity: [0.85, 1],
        ease: anime.createSpring({
          stiffness: activePreset.spring.stiffness,
          damping: activePreset.spring.damping + 3,
        }),
      },
      0
    );
    if (items.length) {
      tl.add(
        items,
        {
          opacity: [0, 1],
          y: [10, 0],
          delay: anime.stagger(44),
          duration: 280,
          ease: 'outCubic',
        },
        95
      );
    }
  }

  function closeToCard(modalEl, backdropEl, cardEl, customLib) {
    const anime = getAnime(customLib);
    if (!modalEl) return;
    const origin = cardEl || modalEl._ymOriginCard;
    if (!enabled || !anime || prefersReducedMotion() || !origin || !origin.isConnected) {
      closeModal(modalEl, backdropEl, customLib);
      return;
    }

    const cardRect = origin.getBoundingClientRect();
    const modalRect = modalEl.getBoundingClientRect();
    if (!cardRect.width || !cardRect.height || !modalRect.width) {
      closeModal(modalEl, backdropEl, customLib);
      return;
    }

    const dx = (cardRect.left + cardRect.width / 2) - (modalRect.left + modalRect.width / 2);
    const dy = (cardRect.top + cardRect.height / 2) - (modalRect.top + modalRect.height / 2);
    const sx = Math.max(0.45, Math.min(0.92, cardRect.width / modalRect.width));
    const sy = Math.max(0.45, Math.min(0.92, cardRect.height / modalRect.height));

    const tl = anime.createTimeline({
      onComplete: () => {
        modalEl.hidden = true;
        modalEl.style.transform = '';
        modalEl.style.opacity = '';
        if (backdropEl) {
          backdropEl.hidden = true;
          backdropEl.style.opacity = '';
        }
      },
    });
    tl.add(modalEl, { x: dx, y: dy, scaleX: sx, scaleY: sy, opacity: 0, duration: 200, ease: 'inQuad' }, 0);
    if (backdropEl) {
      tl.add(backdropEl, { opacity: 0, duration: 180, ease: 'inQuad' }, 0);
    }
  }

  function destroy() {
    while (runningLoops.length) {
      const a = runningLoops.pop();
      try { a.pause(); } catch {}
    }
    while (cleanupTasks.length) {
      const fn = cleanupTasks.pop();
      try { fn(); } catch {}
    }
    if (initializedRoot) {
      restoreSplitTitles(initializedRoot);
      initializedRoot.querySelectorAll('[data-motion]').forEach((el) => {
        delete el._ymReplay;
        el.style.opacity = '';
        el.style.transform = '';
      });
    }
  }

  function init(options = {}) {
    destroy();
    const scope = options.root || (typeof document !== 'undefined' ? document : null);
    if (!scope) return api;
    initializedRoot = scope;

    const attrPreset = typeof document !== 'undefined'
      ? document.documentElement.dataset.motionPreset
      : null;
    activePreset = getPreset(options.preset || attrPreset || 'linear');
    enabled = options.enabled !== undefined ? Boolean(options.enabled) : true;

    const anime = getAnime(options.anime);
    const reduced = !enabled || !anime || prefersReducedMotion();

    scope.querySelectorAll('[data-motion]').forEach((el) => {
      const type = el.dataset.motion;
      // Interactive controls (accordion, nav-pill) MUST remain functional even under reduced motion
      if (type === 'accordion') {
        setupAccordion(el, anime, activePreset, reduced);
        return;
      }
      if (type === 'nav-pill') {
        setupNavPill(el, anime, activePreset, reduced);
        return;
      }
      if (type === 'hover-pill') {
        setupHoverPill(el, anime, activePreset, reduced);
        return;
      }
      if (reduced) return;

      if (type === 'split-title') setupSplitTitle(el, anime, activePreset);
      else if (type === 'stagger-grid') setupStaggerGrid(el, anime, activePreset);
      else if (type === 'svg-draw') setupSvgDraw(el, anime, activePreset);
      else if (type === 'draggable') setupDraggable(el, anime, activePreset);
      else if (type === 'count-up') setupCountUp(el, anime, activePreset);
      else if (type === 'like-burst') setupLikeBurst(el, anime, activePreset);
      else if (type === 'scroll-reveal') setupScrollReveal(el, anime, activePreset);
      else if (type === 'wave-loader') setupWaveLoader(el, anime, activePreset);
    });

    return api;
  }

  function replay(root) {
    const scope = root || initializedRoot || document;
    if (!enabled) return;
    scope.querySelectorAll('[data-motion]').forEach((el) => {
      if (typeof el._ymReplay === 'function') el._ymReplay();
    });
  }

  const api = {
    PRESETS,
    init,
    destroy,
    replay,
    openModal,
    closeModal,
    openFromCard,
    closeToCard,
    setPreset(name, options = {}) {
      return init({ ...options, preset: name, enabled: true });
    },
    setEnabled(flag, options = {}) {
      return init({ ...options, preset: activePreset.name, enabled: flag });
    },
    getPresetName() {
      return activePreset.name;
    },
  };

  return api;
});
