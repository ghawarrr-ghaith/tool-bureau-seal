import React, { useState } from 'react';
import { LogoBuilder } from './components/LogoBuilder';
import { Layers } from 'lucide-react';

export default function App() {
  return (
    <div className="h-screen bg-slate-50 overflow-hidden">
      <main className="h-full relative">
        <LogoBuilder />
      </main>
    </div>
  );
}