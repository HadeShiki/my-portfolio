'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';
import styles from './UnicornAura.module.css';

declare global {
  interface Window {
    UnicornStudio?: {
      init?: () => void;
      isInitialized?: boolean;
    };
  }
}

function initializeUnicornStudio() {
  const studio = window.UnicornStudio;
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (!studio || studio.isInitialized || prefersReducedMotion) return;

  studio.init?.();
  studio.isInitialized = true;
}

export function UnicornAura() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const supportsMouse = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!scene || !supportsMouse || prefersReducedMotion) return;

    let frameId = 0;

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;

      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        scene.style.setProperty('--mouse-x', `${event.clientX}px`);
        scene.style.setProperty('--mouse-y', `${event.clientY}px`);
        scene.dataset.mouseActive = 'true';
      });
    }

    function handlePointerLeave() {
      scene.dataset.mouseActive = 'false';
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, []);

  return (
    <div ref={sceneRef} className={styles.scene} aria-hidden="true">
      <div className={styles.project} data-us-project="tPmIIl0vKqHO9yqmtge2" />
      <div className={styles.whiteAura} />
      <div className={styles.mouseAura} />
      <Script
        src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js"
        strategy="afterInteractive"
        onLoad={initializeUnicornStudio}
      />
    </div>
  );
}