"use client";
import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function StaticQR() {
  const [data, setData] = useState("");

  return (
    <div style={{ marginTop: '2rem', textAlign: 'center' }}>
      <h2>Static QR Code</h2>
      <p style={{ color: '#666', marginBottom: '1rem' }}>Lifetime validity.</p>
      
      <input
        type="text"
        placeholder="Enter URL or text..."
        value={data}
        onChange={(e) => setData(e.target.value)}
        style={{ width: '100%', padding: '0.75rem', marginBottom: '1.5rem', borderRadius: '5px', border: '1px solid #ccc' }}
      />
      
      {data ? (
        <div style={{ background: 'white', padding: '1rem', display: 'inline-block', borderRadius: '10px' }}>
          <QRCodeCanvas value={data} size={200} />
        </div>
      ) : (
        <div style={{ width: '200px', height: '200px', backgroundColor: '#f0f0f0', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
          No Data
        </div>
      )}
    </div>
  );
}