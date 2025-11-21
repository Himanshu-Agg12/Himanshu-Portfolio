
import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      // Check if target or any parent is interactive
      const isClickable = window.getComputedStyle(target).cursor === 'pointer' || 
                          target.tagName === 'A' || 
                          target.tagName === 'BUTTON';
      setIsPointer(isClickable);
    };

    window.addEventListener('mousemove', updateCursor);
    return () => window.removeEventListener('mousemove', updateCursor);
  }, []);

  return (
    <>
      <style>
        {`
          body { cursor: none; }
          a, button, input, textarea { cursor: none; }
        `}
      </style>
      {/* Main Dot */}
      <div
        className="fixed top-0 left-0 w-3 h-3 bg-emerald-500 rounded-full pointer-events-none z-[100] mix-blend-difference"
        style={{
          transform: `translate3d(${position.x - 6}px, ${position.y - 6}px, 0)`,
          transition: 'transform 0.1s ease-out',
          pointerEvents: 'none'
        }}
      />
      {/* Trailing Ring */}
      <div
        className={`fixed top-0 left-0 w-8 h-8 border border-emerald-500 rounded-full pointer-events-none z-[99] transition-all duration-200 ease-out ${
          isPointer ? 'scale-150 bg-emerald-500/20' : 'scale-100'
        }`}
        style={{
          transform: `translate3d(${position.x - 16}px, ${position.y - 16}px, 0)`,
          pointerEvents: 'none'
        }}
      />
    </>
  );
};
