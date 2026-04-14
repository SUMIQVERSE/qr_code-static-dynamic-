"use client";

import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function DynamicQR() {
  const [longUrl, setLongUrl] = useState("");
  const [shortId, setShortId] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const res = await fetch("YOUR_BACKEND_URL/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ longUrl, shortId }),
      });

      const data = await res.json();

      if (res.ok) {
        // FIXED: Now points to the Render backend where the redirect logic lives
        setGeneratedLink(`YOUR_BACKEND_URL/qr/${shortId}`);
        setMsg(data.message);
      } else {
        setMsg("Error: " + data.detail);
      }
    } catch (err) {
      setMsg("Backend se connect nahi ho paya!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: '2rem', textAlign: 'center' }}>
      <h2>Dynamic QR Code</h2>
      
      <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px', margin: '1rem auto' }}>
        <input
          type="url"
          placeholder="Destination URL (e.g. https://google.com)"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          required
          style={{ padding: '0.75rem', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <input
          type="text"
          placeholder="Short ID (e.g. sale2024)"
          value={shortId}
          onChange={(e) => setShortId(e.target.value)}
          required
          style={{ padding: '0.75rem', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <button 
          type="submit" 
          disabled={loading}
          style={{ padding: '0.75rem', backgroundColor: '#0070f3', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
        >
          {loading ? "Saving..." : "Generate / Update QR"}
        </button>
      </form>

      {msg && <p style={{ color: msg.includes("Error") ? "red" : "green" }}>{msg}</p>}

      {generatedLink && (
        <div style={{ marginTop: '2rem', background: '#f0f0f0', padding: '1rem', borderRadius: '10px' }}>
          <p style={{ fontSize: '0.8rem' }}>Scan this QR to go to your link:</p>
          <QRCodeCanvas value={generatedLink} size={200} />
        </div>
      )}
    </div>
  );
}