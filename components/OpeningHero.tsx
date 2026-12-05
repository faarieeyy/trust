'use client';

import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 160;
const FRAME_WIDTH = 3840;
const FRAME_HEIGHT = 2160;

function frameSrc(index: number) {
  const padded = String(index + 1).padStart(3, '0');
  return `/assets/opening-frames/frame-${padded}.webp`;
}

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val));
}

function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

export default function OpeningHero() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [fallbackMode, setFallbackMode] = useState<'none' | 'reduced' | 'error'>('none');

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setFallbackMode('reduced');
      document.documentElement.dataset.introPhase = 'done';
      return () => {
        delete document.documentElement.dataset.introPhase;
      };
    }

    document.documentElement.dataset.introPhase = 'video';

    const runway = runwayRef.current;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const ctx = canvas?.getContext('2d', { alpha: false });

    if (!runway || !canvas || !stage || !ctx) {
      return () => {
        delete document.documentElement.dataset.introPhase;
      };
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    let cancelled = false;
    const frames: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);
    const loaded: boolean[] = new Array(TOTAL_FRAMES).fill(false);

    let rafId = 0;
    let smoothedScroll = 0;
    let rawScroll = 0;
    let lastDrawnIndex = -1;

    const findBestFrame = (targetIdx: number): number => {
      if (loaded[targetIdx]) return targetIdx;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const down = targetIdx - offset;
        if (down >= 0 && loaded[down]) return down;
        const up = targetIdx + offset;
        if (up < TOTAL_FRAMES && loaded[up]) return up;
      }
      return -1;
    };

    const drawFrame = (idx: number) => {
      const best = findBestFrame(idx);
      if (best === -1 || best === lastDrawnIndex) return;
      const img = frames[best];
      if (!img) return;
      ctx.drawImage(img, 0, 0, FRAME_WIDTH, FRAME_HEIGHT);
      lastDrawnIndex = best;
    };

    const loadFrame = (idx: number, highPriority = false) => {
      const img = new Image();
      img.decoding = 'async';
      if (highPriority) {
        (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = 'high';
      }
      img.onload = () => {
        if (cancelled) return;
        frames[idx] = img;
        loaded[idx] = true;
        if (idx === 0 && lastDrawnIndex === -1) {
          drawFrame(0);
        }
      };
      img.onerror = () => {
        if (idx === 0 && !cancelled) {
          setFallbackMode('error');
          document.documentElement.dataset.introPhase = 'done';
        }
      };
      img.src = frameSrc(idx);
    };

    // Load frame 0 immediately so there is no flash of any placeholder photo
    loadFrame(0, true);

    // Preload coarse stride first for instant scrubbing, then fill all remaining frames
    const order: number[] = [];
    for (let stride = 8; stride >= 1; stride = Math.floor(stride / 2)) {
      for (let i = 0; i < TOTAL_FRAMES; i += stride) {
        if (i !== 0 && !order.includes(i)) {
          order.push(i);
        }
      }
    }
    order.forEach((idx) => loadFrame(idx));

    const computeRawProgress = () => {
      const rect = runway.getBoundingClientRect();
      const travel = Math.max(1, runway.offsetHeight - window.innerHeight);
      return clamp(-rect.top / travel, 0, 1);
    };

    rawScroll = computeRawProgress();
    smoothedScroll = rawScroll;

    const updateVisuals = (p: number) => {
      if (p >= 0.96) {
        document.documentElement.dataset.introPhase = 'done';
      } else if (p >= 0.72) {
        document.documentElement.dataset.introPhase = 'handoff';
      } else {
        document.documentElement.dataset.introPhase = 'video';
      }

      // Slow, gentle cross-dissolve at the end of the scroll (0.72 -> 0.98)
      const fadeOutT = clamp((p - 0.72) / 0.26, 0, 1);
      const easedFade = easeInOutSine(fadeOutT);
      const stageAlpha = 1 - easedFade;
      stage.style.opacity = stageAlpha.toFixed(3);
      stage.style.transform = `scale(${(1 + easedFade * 0.025).toFixed(4)})`;
      stage.style.visibility = stageAlpha <= 0.005 ? 'hidden' : 'visible';
      stage.style.pointerEvents = p >= 0.95 ? 'none' : 'auto';

      // Simultaneously bring #main-hero in slowly as the opening video fades out
      const heroEl = document.getElementById('main-hero');
      if (heroEl) {
        const heroInT = clamp((p - 0.75) / 0.24, 0, 1);
        const easedHero = easeInOutSine(heroInT);
        heroEl.style.opacity = easedHero.toFixed(3);
        heroEl.style.transform = `translate3d(0, ${((1 - easedHero) * 24).toFixed(1)}px, 0) scale(${(0.985 + easedHero * 0.015).toFixed(4)})`;
      }

      if (stageAlpha > 0.005) {
        const scrubProgress = clamp(p / 0.8, 0, 1);
        const targetIndex = Math.round(scrubProgress * (TOTAL_FRAMES - 1));
        drawFrame(targetIndex);
      }
    };

    const tick = () => {
      rawScroll = computeRawProgress();
      const diff = rawScroll - smoothedScroll;
      const lerp = smoothedScroll > 0.8 ? 0.18 : 0.11;

      if (Math.abs(diff) > 0.0003) {
        smoothedScroll += diff * lerp;
      } else {
        smoothedScroll = rawScroll;
      }

      updateVisuals(smoothedScroll);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      const heroEl = document.getElementById('main-hero');
      if (heroEl) {
        heroEl.style.opacity = '';
        heroEl.style.transform = '';
      }
      delete document.documentElement.dataset.introPhase;
    };
  }, []);

  if (fallbackMode !== 'none') {
    return (
      <section className="opening-fallback" aria-label="Aashritha Charitable Trust introduction">
        <div className="opening-fallback-bg" aria-hidden="true">
          <img src="/assets/opening-frames/frame-001.webp" alt="" fetchPriority="high" />
          <div className="opening-fallback-scrim"></div>
        </div>
        <div className="opening-fallback-inner section-pad">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-dot"></span> Aashritha Charitable Trust · Kozhikode
          </p>
          <a className="button button-yellow" href="#main-hero">
            Enter website <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
    );
  }

  return (
    <section
      className="opening-runway"
      ref={runwayRef}
      aria-label="Opening brand story sequence"
    >
      <div className="opening-stage" ref={stageRef}>
        <canvas
          ref={canvasRef}
          width={FRAME_WIDTH}
          height={FRAME_HEIGHT}
          className="opening-video"
        />
        <div className="opening-vignette" aria-hidden="true"></div>
      </div>
    </section>
  );
}
