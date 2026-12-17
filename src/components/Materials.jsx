import { useState } from 'react';
import './Materials.css';
import { routeHref } from '../utils/routes';

const Materials = () => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadText, setDownloadText] = useState('Pobierz arkusz (PDF)');

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Matura_Rozszerzenie_DCMath.pdf';
    link.download = 'Matura_Rozszerzenie_DCMath.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setIsDownloading(true);
    setDownloadText('✓ Pobrano, sprawdź folder Pobrane');
    setTimeout(() => {
      setIsDownloading(false);
      setDownloadText('Pobierz arkusz (PDF)');
    }, 2500);
  };

  return (
    <section id="materials">
      <div className="grid-bg"></div>
      <div className="materials-glow"></div>
      <div className="container">
        <div className="section-header">
          <span className="tag">// Wymagający trening</span>
          <h2>Matematyczny<br /><span className="gradient-text">poligon</span></h2>
        </div>

        <div className="material-card">
          <h3>Autorski arkusz maturalny: rozszerzenie</h3>
          <p>
            Udostępniam autorski arkusz, który wymaga pełnego zaangażowania i weryfikuje rzeczywistą wiedzę. 
            Zasady są przejrzyste: <strong style={{ color: 'var(--text)' }}>brak gotowych odpowiedzi i omówień.</strong>{' '}
            To doskonała okazja, aby samodzielnie zmierzyć się z zadaniami o wysokim stopniu trudności przed przystąpieniem do właściwego egzaminu.
          </p>

          <div className="pdf-preview">
            <div className="pdf-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="8" y1="13" x2="16" y2="13" />
                <line x1="8" y1="17" x2="13" y2="17" />
              </svg>
            </div>
            <div className="pdf-meta">
              <strong>Arkusz maturalny: rozszerzenie</strong>
              <span>DC Math · Plik PDF · 0,4 MB · 27 stron</span>
            </div>
          </div>

          <button 
            className={`btn btn-violet ${isDownloading ? 'downloading' : ''}`} 
            style={{ width: '100%' }} 
            onClick={handleDownload}
            disabled={isDownloading}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>{downloadText}</span>
          </button>

          <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.8rem', textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
            Rzetelna praca z błędami i konsekwentne dążenie do celu to podstawa moich zajęć.
          </p>
        </div>

        <div className="cke-links">
          <a className="cke-link" href={routeHref('/arkusze')} data-nav="">
            <span className="cke-link-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </span>
            <span className="cke-link-text">
              <strong>Arkusze CKE</strong>
              <span>Wszystkie matury z matematyki z kluczami</span>
            </span>
            <span className="cke-link-arrow" aria-hidden="true">→</span>
          </a>
          <a className="cke-link" href={routeHref('/wzory')} data-nav="">
            <span className="cke-link-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 4H6l6 8-6 8h12" />
              </svg>
            </span>
            <span className="cke-link-text">
              <strong>Wzory maturalne</strong>
              <span>Karta wzorów i zależności spoza karty</span>
            </span>
            <span className="cke-link-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Materials;