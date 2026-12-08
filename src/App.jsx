import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function App() {
  const container = useRef();

  useGSAP(
    () => {
      gsap.from('.animate-in', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });
    },
    { scope: container }
  );

  return (
    <main
      ref={container}
      className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-8"
    >
      <h1 className="animate-in text-5xl font-bold tracking-tight text-emerald-400">
        Welcome to Event IQ
      </h1>
      <p className="animate-in mt-4 text-lg text-slate-300">
        React, GSAP, and Tailwind CSS are ready to go.
      </p>
    </main>
  );
}
