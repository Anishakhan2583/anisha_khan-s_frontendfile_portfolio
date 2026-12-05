import  { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from './component/Navbar';
import HeroText from './component/Herotext'; // Aapka GSAP Hero component
import GuitarString from './component/GuitarString'
import Work from './pages/Work';
import About from './pages/About';
import Contact from './pages/Contact';
gsap.registerPlugin(ScrollTrigger);

function App() {
  const lenisRef =useRef(null)
 useEffect(()=>{
  const lenis = new Lenis({
    duration:1.2,
    smoothWheel:true
  })
lenisRef.current = lenis
lenis.on('scroll',ScrollTrigger.update)
gsap.ticker.add((time)=>{
  lenis.raf(time*1000)
})
gsap.ticker.lagSmoothing(0)
 

    // Cleanup jab component band ho
    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div>
      {/* Sticky Navbar */}
      <Navbar />

      {/* Sections (Har section ki ID navbar ke links se match karti hai) */}
      <section id="Home">
        <HeroText />
      </section>

      <section id="Work" style={{ minHeight: '100vh', backgroundColor: '#000000', padding: '0' }}>
      <div style={{width:'100%',overflow:'hidden'}}><GuitarString/></div>
      <Work/>
      </section>


    <div>
      <About/>
    </div>

      

      <div>
        <Contact/>
      </div>
    </div>
  );
}

export default App;
