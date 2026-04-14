import React from 'react';
import { Link } from 'react-router-dom';

export default function Sitemap() {
  return (
    <div className="min-h-screen bg-[#172554] text-white flex flex-col items-center justify-center p-6 font-sans">
      <div className="max-w-2xl w-full bg-[#1e3a8a] p-8 rounded-2xl shadow-2xl border border-[#1e40af]">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">RC<span className="text-[#FBBF24]">.</span> Sitemap</h1>
          <p className="text-[#bfdbfe]">Ambiente de Desenvolvimento (Preview)</p>
        </div>
        
        <div className="space-y-4">
          <Link 
            to="/lp-video" 
            className="block p-4 bg-[#172554] rounded-xl border border-[#1e40af] hover:border-[#FBBF24] transition-colors group"
          >
            <h2 className="text-xl font-semibold text-white group-hover:text-[#FBBF24] transition-colors">
              Landing Page Principal
            </h2>
            <p className="text-[#93c5fd] text-sm mt-1">/lp-video</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
