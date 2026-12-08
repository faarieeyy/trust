'use client';

import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 160;
const FRAME_WIDTH = 1440;
const FRAME_HEIGHT = 810;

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
    const heroEl = document.getElementById('main-hero');

    if (!runway || !canvas || !stage || !ctx) {
      return () => {
        delete document.documentElement.dataset.introPhase;
      };
    }

    let cancelled = false;
    const bitmaps: (ImageBitmap | HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);
    const loaded: boolean[] = new Array(TOTAL_FRAMES).fill(false);

    let rafId = 0;
    let smoothedScroll = 0;
    let rawScroll = 0;
    let lastDrawnIndex = -1;
    let lastPhase = '';
    let lastStageOpacity = '';
    let lastHeroOpacity = '';
    let lastTickTime = performance.now();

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
      const source = bitmaps[best];
      if (!source) return;
      ctx.drawImage(source, 0, 0, FRAME_WIDTH, FRAME_HEIGHT);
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
        if (typeof createImageBitmap === 'function') {
          createImageBitmap(img)
            .then((bmp) => {
              if (cancelled) {
                bmp.close();
                return;
              }
              bitmaps[idx] = bmp;
              loaded[idx] = true;
              if (idx === 0 && lastDrawnIndex === -1) {
                drawFrame(0);
              }
            })
            .catch(() => {
              bitmaps[idx] = img;
              loaded[idx] = true;
              if (idx === 0 && lastDrawnIndex === -1) {
                drawFrame(0);
              }
            });
        } else {
          bitmaps[idx] = img;
          loaded[idx] = true;
          if (idx === 0 && lastDrawnIndex === -1) {
            drawFrame(0);
          }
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

    loadFrame(0, true);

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
      const nextPhase = p >= 0.96 ? 'done' : p >= 0.72 ? 'handoff' : 'video';
      if (nextPhase !== lastPhase) {
        lastPhase = nextPhase;
        document.documentElement.dataset.introPhase = nextPhase;
      }

      const fadeOutT = clamp((p - 0.72) / 0.26, 0, 1);
      const stageAlpha = 1 - easeInOutSine(fadeOutT);
      const nextStageOpacity = stageAlpha.toFixed(3);
      if (nextStageOpacity !== lastStageOpacity) {
        lastStageOpacity = nextStageOpacity;
        stage.style.opacity = nextStageOpacity;
        stage.style.visibility = stageAlpha <= 0.005 ? 'hidden' : 'visible';
        stage.style.pointerEvents = p >= 0.95 ? 'none' : 'auto';
      }

      if (heroEl) {
        const heroInT = clamp((p - 0.75) / 0.24, 0, 1);
        const easedHero = easeInOutSine(heroInT);
        const nextHeroOpacity = easedHero.toFixed(3);
        if (nextHeroOpacity !== lastHeroOpacity) {
          lastHeroOpacity = nextHeroOpacity;
          heroEl.style.opacity = nextHeroOpacity;
        }
      }

      if (stageAlpha > 0.005) {
        const scrubProgress = clamp(p / 0.8, 0, 1);
        const targetIndex = Math.round(scrubProgress * (TOTAL_FRAMES - 1));
        drawFrame(targetIndex);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTickTime) / 1000));
      lastTickTime = now;

      rawScroll = computeRawProgress();
      const diff = rawScroll - smoothedScroll;
      const speed = smoothedScroll > 0.78 ? 10 : 8.5;
      const factor = 1 - Math.exp(-speed * dt);

      if (Math.abs(diff) > 0.0002) {
        smoothedScroll += diff * factor;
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
      bitmaps.forEach((b) => {
        if (b && typeof ImageBitmap !== 'undefined' && b instanceof ImageBitmap) {
          b.close();
        }
      });
      if (heroEl) {
        heroEl.style.opacity = '';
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
