import { useEffect, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export function ScrollAndCursorFX() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const [pointer, setPointer] = useState<{ x: number; y: number; visible: boolean }>({
    x: -200,
    y: -200,
    visible: false,
  });

  useEffect(() => {
    if (prefersReduced) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const handleMove = (e: PointerEvent) => {
      setPointer({ x: e.clientX, y: e.clientY, visible: true });
    };
    const handleLeave = () => {
      setPointer((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReduced]);

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        className="no-print fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[#0F5132]"
        style={{ scaleX }}
      />

      {/* Subtle Pointer Glow on Desktop Fine-Pointer Devices */}
      {!prefersReduced && pointer.visible && (
        <div
          aria-hidden="true"
          className="no-print pointer-events-none fixed inset-0 z-30 hidden md:block transition-opacity duration-200"
          style={{
            background: `radial-gradient(320px circle at ${pointer.x}px ${pointer.y}px, rgba(15, 81, 50, 0.06), transparent 70%)`,
          }}
        />
      )}
    </>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealBlock({ children, className = '', delay = 0 }: RevealBlockProps) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.92, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
