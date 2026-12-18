import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);

  useEffect(() => {
    // Check if device has coarse pointer (touch device) or user prefers reduced motion
    const coarseMedia = window.matchMedia('(pointer: coarse)');
    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');

    const checkDisabled = () => {
      return coarseMedia.matches || motionMedia.matches;
    };

    if (checkDisabled()) {
      setIsDisabled(true);
      return;
    }

    const onMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseEnter = () => setIsVisible(true);
    const onMouseLeave = () => setIsVisible(false);

    const onElementHover = (e) => {
      const target = e.target;
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('.interactive')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', onElementHover, { passive: true });
    document.body.addEventListener('mouseenter', onMouseEnter);
    document.body.addEventListener('mouseleave', onMouseLeave);

    const handleCoarseChange = () => setIsDisabled(checkDisabled());
    const handleMotionChange = () => setIsDisabled(checkDisabled());

    coarseMedia.addEventListener?.('change', handleCoarseChange);
    motionMedia.addEventListener?.('change', handleMotionChange);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onElementHover);
      document.body.removeEventListener('mouseenter', onMouseEnter);
      document.body.removeEventListener('mouseleave', onMouseLeave);
      coarseMedia.removeEventListener?.('change', handleCoarseChange);
      motionMedia.removeEventListener?.('change', handleMotionChange);
    };
  }, [isVisible]);

  if (isDisabled || !isVisible) return null;

  return (
    <div className={isHovering ? 'cursor-hover' : ''}>
      {/* Central bright tracking dot */}
      <div
        className="custom-cursor-dot"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`
        }}
      />
      {/* Outer trailing follower circle */}
      <div
        className="custom-cursor-follower"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`
        }}
      />
    </div>
  );
}
