import React, { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef = useRef(null);
  const circleRef = useRef(null);

  useEffect(() => {
    // Only run on devices with a fine pointer (mouse)
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      
      const onMouseMove = (e) => {
        const { clientX, clientY } = e;
        
        if (dotRef.current) {
          dotRef.current.style.left = `${clientX}px`;
          dotRef.current.style.top = `${clientY}px`;
        }
        
        if (circleRef.current) {
          // Use Web Animations API for a slight delay/smooth follow effect
          circleRef.current.animate({
            left: `${clientX}px`,
            top: `${clientY}px`
          }, { duration: 150, fill: "forwards" });
        }
      };

      const onMouseOver = (e) => {
        const isInteractive = 
          e.target.tagName.toLowerCase() === 'a' || 
          e.target.tagName.toLowerCase() === 'button' ||
          e.target.closest('a') ||
          e.target.closest('button') ||
          e.target.tagName.toLowerCase() === 'input' ||
          e.target.tagName.toLowerCase() === 'textarea';

        if (isInteractive) {
          circleRef.current?.classList.add('hovered');
        } else {
          circleRef.current?.classList.remove('hovered');
        }
      };

      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseover', onMouseOver);

      return () => {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseover', onMouseOver);
      };
    }
  }, []);

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot"></div>
      <div ref={circleRef} className="custom-cursor-circle"></div>
    </>
  );
}
