
import React from 'react';
import Flowchart from './components/Flowchart';
import { KolamAILogo } from './components/Icons';

const HexagonBackground: React.FC = () => (
  <div className="absolute inset-0 z-0 overflow-hidden">
    <div
      className="absolute inset-0 bg-white"
      style={{
        backgroundImage: 'radial-gradient(#d1d5db 0.5px, transparent 0.5px)',
        backgroundSize: '1.25rem 1.25rem',
        maskImage: 'radial-gradient(ellipse 80% 50% at 50% 0%, #000 70%, transparent 110%)'
      }}
    ></div>
  </div>
);


const App: React.FC = () => {
  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center bg-white font-sans p-4 sm:p-6 lg:p-8 overflow-hidden">
      <HexagonBackground />
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-12 text-center">
          Kolam AI: Implementation Methodology
        </h1>
        <Flowchart />
      </div>
      <div className="absolute bottom-6 right-8 z-10">
        <KolamAILogo />
      </div>
    </main>
  );
};

export default App;
