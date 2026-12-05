import { useRef } from 'react';
import gsap from 'gsap';

const GuitarString = () => {
  const pathRef = useRef(null);
  const initialPath = "M 0 100 Q 500 100 1000 100";

  const handleMouseMove = (e) => {
    const svgRect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - svgRect.left) / svgRect.width) * 1000;
    const y = ((e.clientY - svgRect.top) / svgRect.height) * 200;

    const newPath = `M 0 100 Q ${x} ${y} 1000 100`;

    gsap.to(pathRef.current, {
      attr: { d: newPath },
      duration: 0.3,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(pathRef.current, {
      attr: { d: initialPath },
      duration: 1.5,
      ease: "elastic.out(1, 0.2)",
    });
  };

  return (
    <div style={{ width: '100vw', margin: 0, padding: 0, overflow: 'hidden' }}>
      <svg
        width="100%"
        height="100"
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ background: '#1111', cursor: 'pointer', display: 'block' }}
      >
        <path
          ref={pathRef}
          d={initialPath}
          stroke="white"
          strokeWidth="2"
          fill="transparent"
        />
      </svg>
    </div>
  );
};

export default GuitarString;
