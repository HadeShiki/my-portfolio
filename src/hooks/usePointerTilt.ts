'use client';

import { useRef } from 'react';
import type { PointerEvent } from 'react';

type PointerTiltEvent = PointerEvent<HTMLElement>;

export function usePointerTilt(maxTilt = 8) {
  const boundsRef = useRef<DOMRect | null>(null);

  function isMotionAllowed(event: PointerTiltEvent) {
    return (
      event.pointerType !== 'touch' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function handlePointerEnter(event: PointerTiltEvent) {
    if (isMotionAllowed(event)) {
      boundsRef.current = event.currentTarget.getBoundingClientRect();
      event.currentTarget.dataset.tilting = 'true';
    }
  }

  function handlePointerMove(event: PointerTiltEvent) {
    if (!isMotionAllowed(event)) return;

    const card = event.currentTarget;
    const bounds = boundsRef.current;
    if (!bounds) return;

    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));

    card.style.setProperty('--tilt-x', `${((0.5 - y) * maxTilt).toFixed(2)}deg`);
    card.style.setProperty('--tilt-y', `${((x - 0.5) * maxTilt).toFixed(2)}deg`);
    card.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`);
    card.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`);
  }

  function handlePointerLeave(event: PointerTiltEvent) {
    boundsRef.current = null;
    const card = event.currentTarget;
    delete card.dataset.tilting;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
    card.style.setProperty('--pointer-x', '50%');
    card.style.setProperty('--pointer-y', '50%');
  }

  return {
    onPointerEnter: handlePointerEnter,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    onPointerCancel: handlePointerLeave,
  };
}
