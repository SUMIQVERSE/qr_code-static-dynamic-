"use client";

import { useState } from "react";
import StaticQR from "./components/StaticQR";
import DynamicQR from "./components/DynamicQR";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"static" | "dynamic">("static");

  return (
    <main style={{ maxWidth: '500px', margin: '2rem auto', fontFamily: 'sans-serif', padding: '1rem' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>The Ultimate QR Generator</h1>

      {/* Toggle Buttons */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', backgroundColor: '#f0f0f0', padding: '0.5rem', borderRadius: '8px' }}>
        <button
          onClick={() => setActiveTab("static")}
          style={{
            flex: 1,
            padding: '0.5rem 1rem',
            borderRadius: '5px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold',
            backgroundColor: activeTab === "static" ? '#fff' : 'transparent',
            boxShadow: activeTab === "static" ? '0 2px 4px rgba(0,0,0,0.1)' : 'none',
          }}
        >
          Static
        </button>
        <button
          onClick={() => setActiveTab("dynamic")}
          style={{
            flex: 1,
            padding: '0.5rem 1rem',
            borderRadius: '5px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold',
            backgroundColor: activeTab === "dynamic" ? '#fff' : 'transparent',
            boxShadow: activeTab === "dynamic" ? '0 2px 4px rgba(0,0,0,0.1)' : 'none',
          }}
        >
          Dynamic
        </button>
      </div>

      {activeTab === "static" ? <StaticQR /> : <DynamicQR />}

    </main>
  );
}