import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import Cylinderslide from '../component/Cylinderslide';
import GuitarString from '../component/GuitarString';
import Fluffybutton from '../component/Fluffybutton';

const projectsData = [
  {
    id: '01',
    title: 'Interactive 3D Portfolio',
    tech: 'React • Three.js • GSAP',
    description:
      'A modern creative portfolio featuring custom SVG bezier physics and interactive 3D WebGL components.',
    liveLink: 'https://example.com',
  },
  {
    id: '02',
    title: 'E-Commerce Storefront',
    tech: 'React • Tailwind CSS • Stripe',
    description:
      'Full-stack shopping experience with smooth page transitions, cart management, and fast checkout.',
    liveLink: 'https://example.com',
  },
  {
    id: '03',
    title: 'Creative Agency Landing',
    tech: 'GSAP • ScrollTrigger • Vite',
    description:
      'High-converting agency website with scroll-based animations and custom interactive micro-interactions.',
    liveLink: 'https://example.com',
  },
];

const Work = () => {
  const [activeProject, setActiveProject] = useState(null);

  const currentProject =
    activeProject !== null ? projectsData[activeProject] : null;

  return (
    <>
      {/* Responsive Media Queries */}
      <style>{`
        .work-container {
          background-color: #000000;
          color: #ffffff;
          width: 100%;
          min-height: 90vh;
          padding: 40px 5%;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          box-sizing: border-box;
          overflow: hidden;
        }
        .work-left {
          width: 50%;
          min-width: 0;
          z-index: 2;
        }
        .work-right {
          width: 50%;
          min-width: 0;
          height: 480px;
        }

        /* Choti Screen (Mobile / Tablet) ke liye */
        @media (max-width: 768px) {
          .work-container {
            flex-direction: column;
            align-items: flex-start;
            padding: 30px 5%;
            gap: 10px;
          }
          .work-left {
            width: 100%;
          }
          .work-right {
            width: 100%;
            height: 360px;
            margin-top: 10px;
          }
        }
      `}</style>

      <section id="work" className="work-container">
        {/* LEFT / TOP SIDE: Selected Project Details */}
        <div className="work-left">
          <p style={{ color: '#ff0055', letterSpacing: '2px', fontSize: '16px', margin: 0 }}>
            INTERACTIVE SHOWCASE
          </p>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', margin: '8px 0 15px 0' }}>
            Selected Work
          </h2>

          {/* Guitar String Divider */}
          <div style={{ width: '100%', overflow: 'hidden' }}>
            <GuitarString />
          </div>

          {/* Details Area */}
          <div style={{ marginTop: '10px' }}>
            {currentProject ? (
              <div style={{ transition: 'all 0.3s ease' }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '8px',
                  }}
                >
                  <span style={{ color: '#ff0055', fontFamily: 'monospace', fontSize: '1.3rem' }}>
                    {currentProject.id}
                  </span>
                  <span style={{ color: '#888', fontSize: '0.95rem' }}>
                    {currentProject.tech}
                  </span>
                </div>

                <h3 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.2rem)', margin: '0 0 10px 0', color: '#fff' }}>
                  {currentProject.title}
                </h3>

                <p style={{ color: '#ccc', lineHeight: '1.6', fontSize: '1rem', margin: '0 0 5px 0' }}>
                  {currentProject.description}
                </p>

                {/* Visit Live Site Fluffy Button */}
                <div
                  style={{
                    width: '440px',
                    maxWidth: '100%',
                    height: '200px',
                    marginLeft: '-165px',
                    marginTop: '-45px',
                    marginBottom: '-30px',
                  }}
                >
                  <Fluffybutton
                    label="VISIT SITE"
                    href={currentProject.liveLink}
                    furColor="#ff0055"
                    textColor="#ffffff"
                    background="transparent"
                  />
                </div>
              </div>
            ) : (
              <div style={{ padding: '20px 0', color: '#777' }}>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
                  👈 Hover or touch any project on the 3D cylinder to pause and view details.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT / BOTTOM SIDE: 3D Cylinder Canvas */}
        <div className="work-right">
          <Canvas camera={{ fov: 35, position: [0, 0, 5] }}>
            <ambientLight intensity={1.5} />
            <directionalLight position={[2, 2, 5]} intensity={2} />
            <Cylinderslide
              activeProject={activeProject}
              setActiveProject={setActiveProject}
            />
          </Canvas>
        </div>
      </section>
    </>
  );
};

export default Work;
