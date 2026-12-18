import React, { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR = 'a, button, input, textarea, [data-cursor], .interactive';

function getCursorLabel(el) {
  if (!el) return '';
  if (el.dataset?.cursor) return el.dataset.cursor;

  const tag = el.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea') return 'INPUT';

  if (tag === 'a') {
    const href = el.getAttribute('href') || '';
    if (el.hasAttribute('download') || href.endsWith('.pdf')) return 'RESUME ↗';
    if (href.startsWith('mailto:')) return 'EMAIL ↗';
    if (href.startsWith('tel:')) return 'CALL ↗';
    if (href.includes('github.com')) return '</> CODE';
    if (el.getAttribute('target') === '_blank') return 'OPEN ↗';
    if (href.startsWith('#')) return 'NAV';
    return 'OPEN';
  }

  if (tag === 'button') {
    if (el.getAttribute('type') === 'submit') return 'SEND';
    const labelText = (el.getAttribute('aria-label') || el.textContent || '').toLowerCase();
    if (labelText.includes('copy')) return 'COPY';
    if (labelText.includes('top')) return 'TOP ↑';
    return 'CLICK';
  }

  return 'VIEW';
}

export default function CustomCursor() {
  const [isDisabled, setIsDisabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState('');

  const dotRef = useRef(null);
  const reticleRef = useRef(null);
  const labelRef = useRef(null);

  const mouseRef = useRef({ x: -100, y: -100, clicking: false });
  const smoothRef = useRef({ x: -100, y: -100, w: 28, h: 28 });
  const hoveredElRef = useRef(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    const coarseMedia = window.matchMedia('(pointer: coarse)');
    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateDisabled = () => {
      const disabled = coarseMedia.matches || motionMedia.matches;
      setIsDisabled(disabled);
      return disabled;
    };

    if (updateDisabled()) return;

    const onMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;

      if (!visibleRef.current) {
        visibleRef.current = true;
        smoothRef.current.x = e.clientX;
        smoothRef.current.y = e.clientY;
        setIsVisible(true);
      }

      const target = e.target?.closest?.(INTERACTIVE_SELECTOR) || null;
      if (target !== hoveredElRef.current) {
        hoveredElRef.current = target;
        setHoverLabel(target ? getCursorLabel(target) : '');
      }
    };

    const onMouseLeave = () => {
      visibleRef.current = false;
      hoveredElRef.current = null;
      setIsVisible(false);
      setHoverLabel('');
    };

    const onMouseDown = (e) => {
      mouseRef.current.clicking = true;
      const ripple = document.createElement('div');
      ripple.className = 'cursor-click-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 450);
    };

    const onMouseUp = () => {
      mouseRef.current.clicking = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    coarseMedia.addEventListener?.('change', updateDisabled);
    motionMedia.addEventListener?.('change', updateDisabled);

    let rafId;
    const render = () => {
      const { x: mx, y: my, clicking } = mouseRef.current;
      const targetEl = hoveredElRef.current;

      let targetX = mx;
      let targetY = my;
      let targetW = clicking ? 20 : 28;
      let targetH = clicking ? 20 : 28;

      if (targetEl && document.body.contains(targetEl)) {
        const rect = targetEl.getBoundingClientRect();
        // Snap brackets to element bounds if reasonably sized, otherwise keep a compact reticle
        if (rect.width > 0 && rect.height > 0 && rect.width <= 520 && rect.height <= 420) {
          targetX = rect.left + rect.width / 2;
          targetY = rect.top + rect.height / 2;
          targetW = rect.width + 10;
          targetH = rect.height + 10;
        } else {
          targetW = 42;
          targetH = 42;
        }
      }

      const lerp = 0.24;
      const s = smoothRef.current;
      s.x += (targetX - s.x) * lerp;
      s.y += (targetY - s.y) * lerp;
      s.w += (targetW - s.w) * lerp;
      s.h += (targetH - s.h) * lerp;

      if (dotRef.current) {
        const scale = clicking ? 0.65 : targetEl ? 1.2 : 1;
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) translate(-50%, -50%)`;
        reticleRef.current.style.width = `${s.w}px`;
        reticleRef.current.style.height = `${s.h}px`;
      }

      if (labelRef.current && targetEl) {
        const labelX = Math.min(window.innerWidth - 80, s.x + s.w / 2 - 6);
        const labelY = Math.max(8, s.y - s.h / 2 - 18);
        labelRef.current.style.transform = `translate3d(${labelX}px, ${labelY}px, 0)`;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      coarseMedia.removeEventListener?.('change', updateDisabled);
      motionMedia.removeEventListener?.('change', updateDisabled);
    };
  }, [isDisabled]);

  if (isDisabled || !isVisible) return null;

  const isHovering = Boolean(hoverLabel);

  return (
    <>
      <div
        ref={dotRef}
        className={`cursor-dot ${isHovering ? 'is-hovering' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={reticleRef}
        className={`cursor-reticle ${isHovering ? 'is-hovering' : ''}`}
        aria-hidden="true"
      >
        <span className="cursor-bracket cursor-bracket-tl" />
        <span className="cursor-bracket cursor-bracket-tr" />
        <span className="cursor-bracket cursor-bracket-bl" />
        <span className="cursor-bracket cursor-bracket-br" />
      </div>
      {isHovering && (
        <div
          ref={labelRef}
          className="cursor-label"
          aria-hidden="true"
        >
          {hoverLabel}
        </div>
      )}
    </>
  );
}
