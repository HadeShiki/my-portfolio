'use client';

import { useEffect } from 'react';

export function ScrollMotion() {
  useEffect(() => {
    const navigation = document.querySelector<HTMLElement>('.site-nav');
    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-scroll-reveal]')
    );
    let revealObserver: IntersectionObserver | undefined;

    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            entry.target.setAttribute('data-scroll-reveal', 'visible');
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -48px 0px', threshold: 0.15 }
      );

      revealElements.forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight * 0.85) {
          element.dataset.scrollReveal = 'visible';
          return;
        }

        element.dataset.scrollReveal = 'pending';
        revealObserver?.observe(element);
      });
    } else {
      revealElements.forEach((element) => {
        element.dataset.scrollReveal = 'visible';
      });
    }

    if (!navigation) return () => revealObserver?.disconnect();

    let previousY = window.scrollY;
    let latestY = previousY;
    let lastDirection = 0;
    let directionDistance = 0;
    let isHidden = false;
    let animationFrame = 0;

    const updateNavigation = () => {
      animationFrame = 0;
      const currentY = latestY;
      const delta = currentY - previousY;
      previousY = currentY;

      if (currentY <= 80) {
        lastDirection = 0;
        directionDistance = 0;
        if (isHidden) {
          isHidden = false;
          navigation.dataset.hidden = 'false';
        }
        return;
      }

      const direction = Math.sign(delta);
      if (direction === 0) return;

      if (direction !== lastDirection) {
        lastDirection = direction;
        directionDistance = 0;
      }

      directionDistance += Math.abs(delta);
      if (directionDistance < 8) return;

      const shouldHide = direction > 0;
      if (shouldHide === isHidden) return;

      isHidden = shouldHide;
      navigation.dataset.hidden = String(shouldHide);
    };

    const handleScroll = () => {
      latestY = window.scrollY;
      if (animationFrame !== 0) return;

      animationFrame = window.requestAnimationFrame(updateNavigation);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animationFrame !== 0) {
        window.cancelAnimationFrame(animationFrame);
      }
      revealObserver?.disconnect();
    };
  }, []);

  return null;
}
