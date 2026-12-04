import React, { useEffect, useRef, useState } from 'react';

interface AccessibleButtonProps {
  onActivate: (holdDurationMs: number) => void;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
  disabled?: boolean;
  pressedClassName?: string;
  title?: string;
}

/**
 * Specialized touch button for elderly users with poor tactile sensation & hand tremor.
 * - Immediate unmistakable visual feedback on pointer down (<16ms).
 * - Captures pointer so trembling / slight finger drift never cancels the press.
 * - Accepts long holds (0.5s - 2s+) as completely valid taps without firing context menus.
 */
export const AccessibleButton: React.FC<AccessibleButtonProps> = ({
  onActivate,
  children,
  className = '',
  style,
  ariaLabel,
  disabled = false,
  pressedClassName = '',
  title,
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const [isLongHold, setIsLongHold] = useState(false);
  const downTimeRef = useRef<number | null>(null);
  const pointerIdRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const lastActivatedRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current !== null) {
        window.clearTimeout(holdTimerRef.current);
      }
    };
  }, []);

  const clearPressState = () => {
    setIsPressed(false);
    setIsLongHold(false);
    downTimeRef.current = null;
    pointerIdRef.current = null;
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const triggerActivation = (durationMs: number) => {
    const now = Date.now();
    if (now - lastActivatedRef.current < 180) return;
    lastActivatedRef.current = now;
    onActivate(durationMs);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    downTimeRef.current = Date.now();
    pointerIdRef.current = e.pointerId;
    setIsPressed(true);
    setIsLongHold(false);

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if synthetic event cannot capture
    }

    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
    }
    holdTimerRef.current = window.setTimeout(() => {
      setIsLongHold(true);
    }, 450);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (downTimeRef.current === null) return;
    if (pointerIdRef.current !== null && e.pointerId !== pointerIdRef.current) return;

    const durationMs = Date.now() - downTimeRef.current;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }

    clearPressState();
    triggerActivation(durationMs);
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLButtonElement>) => {
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }
    clearPressState();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!isPressed) {
        downTimeRef.current = Date.now();
        setIsPressed(true);
      }
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const durationMs = downTimeRef.current ? Date.now() - downTimeRef.current : 0;
      clearPressState();
      triggerActivation(durationMs);
    }
  };

  const hasExplicitPosition = /\b(absolute|fixed|sticky|static)\b/.test(className);

  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={ariaLabel}
      title={title}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      style={style}
      className={`elderly-touch-target ${
        hasExplicitPosition ? '' : 'relative'
      } cursor-pointer transition-transform duration-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 ${
        isPressed
          ? `scale-[0.96] brightness-110 ring-4 ring-yellow-300 shadow-inner ${pressedClassName}`
          : 'hover:brightness-105'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
      {isPressed && isLongHold && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] border-4 border-yellow-300/90"
        />
      )}
    </button>
  );
};
