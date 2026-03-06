'use client';
import { useState, useRef } from 'react';

const SIZES = [
  { name: 'favicon-16x16.png', size: 16 },
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'favicon-48x48.png', size: 48 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'android-chrome-192x192.png', size: 192 },
  { name: 'android-chrome-512x512.png', size: 512 },
];

const styles = {
  main: { maxWidth: '900px', margin: '0 auto', padding: '3rem 1rem' },
  header: { textAlign: 'center' as const, marginBottom: '3rem' },
  h1: { fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', background: 'linear-gradient(to right, #f472b6, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  subtitle: { color: '#9ca3af', fontSize: '1.125rem' },
  dropzone: { border: '2px dashed #374151', borderRadius: '1rem', padding: '3rem', textAlign: 'center' as const, cursor: 'pointer', transition: 'all 0.2s' },
  dropzoneHover: { borderColor: '#a855f7', backgroundColor: '#1f1f1f' },
  preview: { marginTop: '2rem' },
  previewImg: { width: '128px', height: '128px', objectFit: 'contain' as const, borderRadius: '0.5rem', border: '1px solid #374151' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem', marginTop: '2rem' },
  card: { backgroundColor: '#1f1f1f', borderRadius: '0.5rem', padding: '1rem', textAlign: 'center' as const },
  cardImg: { width: '64px', height: '64px', objectFit: 'contain' as const, margin: '0 auto 0.5rem', display: 'block' },
  cardName: { fontSize: '0.75rem', color: '#9ca3af', wordBreak: 'break-all' as const },
  downloadBtn: { display: 'inline-block', marginTop: '0.5rem', padding: '0.25rem 0.5rem', backgroundColor: '#a855f7', borderRadius: '0.25rem', color: '#fff', textDecoration: 'none', fontSize: '0.75rem' },
  codeSection: { marginTop: '2rem', backgroundColor: '#111', borderRadius: '0.5rem', padding: '1rem' },
  codeTitle: { fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem' },
  pre: { fontSize: '0.75rem', color: '#a5f3fc', overflow: 'auto', whiteSpace: 'pre-wrap' as const },
  footer: { marginTop: '4rem', textAlign: 'center' as const, color: '#6b7280', fontSize: '0.875rem' },
  link: { color: '#a855f7' },
};

export default function Home() {
  const [image, setImage] = useState<string | null>(null);
  const [favicons, setFavicons] = useState<{name: string, url: string}[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const processImage = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        setImage(e.target?.result as string);
        const generated = SIZES.map(({ name, size }) => {
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d')!;
          ctx.drawImage(img, 0, 0, size, size);
          return { name, url: canvas.toDataURL('image/png') };
        });
        setFavicons(generated);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith('image/')) processImage(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processImage(file);
  };

  const htmlCode = `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">`;

  const manifestCode = `{
  "icons": [
    { "src": "/android-chrome-192x192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/android-chrome-512x512.png", "sizes": "512x512", "type": "image/png" }
  ]
}`;

  return (
    <main style={styles.main}>
      <div style={styles.header}>
        <h1 style={styles.h1}>Favicon Generator</h1>
        <p style={styles.subtitle}>Upload an image → Get all favicon sizes. Free.</p>
      </div>

      <div
        style={{ ...styles.dropzone, ...(isDragging ? styles.dropzoneHover : {}) }}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input ref={inputRef} type="file" accept="image/*" onChange={handleChange} style={{ display: 'none' }} />
        <p style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>📁 Drop image here or click to upload</p>
        <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>PNG, JPG, SVG recommended (square works best)</p>
      </div>

      {image && (
        <div style={styles.preview}>
          <p style={{ marginBottom: '1rem', color: '#9ca3af' }}>Original:</p>
          <img src={image} alt="Original" style={styles.previewImg} />
        </div>
      )}

      {favicons.length > 0 && (
        <>
          <div style={styles.grid}>
            {favicons.map((f) => (
              <div key={f.name} style={styles.card}>
                <img src={f.url} alt={f.name} style={styles.cardImg} />
                <p style={styles.cardName}>{f.name}</p>
                <a href={f.url} download={f.name} style={styles.downloadBtn}>Download</a>
              </div>
            ))}
          </div>

          <div style={styles.codeSection}>
            <h3 style={styles.codeTitle}>Add to your HTML &lt;head&gt;:</h3>
            <pre style={styles.pre}>{htmlCode}</pre>
          </div>

          <div style={styles.codeSection}>
            <h3 style={styles.codeTitle}>site.webmanifest:</h3>
            <pre style={styles.pre}>{manifestCode}</pre>
          </div>
        </>
      )}

      <footer style={styles.footer}>
        <p>Built by <a href="https://revolutionai.io" style={styles.link}>RevolutionAI</a></p>
      </footer>
    </main>
  );
}
