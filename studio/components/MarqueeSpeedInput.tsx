import { set, type NumberInputProps } from 'sanity';

/**
 * Input kecepatan geser kartu dengan pratinjau langsung.
 * Contoh baris kartu mini di bawah slider bergerak sesuai angka yang
 * sedang diatur, jadi pemiliknya bisa melihat hasilnya sebelum Publish.
 * Satu pengaturan dipakai baris arsip proyek dan sertifikat di beranda.
 */
const MIN = 10;
const MAX = 120;
const DEFAULT_SPEED = 48;
// Lebar satu set kartu contoh (6 kartu × 100px termasuk jarak).
// Durasi animasi = lebar set / kecepatan, sama seperti di website.
const SET_WIDTH = 600;
const LABELS = ['Proyek', 'Sertifikat', 'Proyek', 'Sertifikat', 'Proyek', 'Sertifikat'];

export function MarqueeSpeedInput(props: NumberInputProps) {
  const raw = typeof props.value === 'number' ? props.value : DEFAULT_SPEED;
  const speed = Math.min(MAX, Math.max(MIN, raw));
  const duration = SET_WIDTH / speed;

  const handleSlider = (event: React.ChangeEvent<HTMLInputElement>) => {
    props.onChange(set(Number(event.currentTarget.value)));
  };

  return (
    <div>
      {props.renderDefault(props)}
      <div style={{ marginTop: 12 }}>
        <input
          type="range"
          min={MIN}
          max={MAX}
          step={1}
          value={speed}
          onChange={handleSlider}
          aria-label="Geser untuk mengatur kecepatan"
          style={{ width: '100%' }}
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 12,
            opacity: 0.7,
          }}
        >
          <span>{MIN} pelan</span>
          <span>
            <strong>{speed} px/detik</strong>
          </span>
          <span>{MAX} cepat</span>
        </div>
      </div>

      <p style={{ fontSize: 12, opacity: 0.7, margin: '14px 0 6px' }}>
        Pratinjau — baris kartu di beranda akan bergerak secepat ini:
      </p>
      <div
        aria-hidden="true"
        style={{
          overflow: 'hidden',
          border: '1px solid rgba(128,128,128,0.35)',
          borderRadius: 8,
          padding: '10px 0',
          maskImage:
            'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
        }}
      >
        <div
          className="marquee-speed-preview-track"
          style={{
            display: 'flex',
            gap: 8,
            width: 'max-content',
            animationDuration: `${duration}s`,
          }}
        >
          {[...LABELS, ...LABELS].map((label, i) => (
            <div
              key={i}
              style={{
                flex: '0 0 92px',
                height: 56,
                borderRadius: 8,
                border: '1px solid rgba(128,128,128,0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 12,
                opacity: 0.85,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .marquee-speed-preview-track {
          animation-name: marquee-speed-preview;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        @keyframes marquee-speed-preview {
          to { transform: translateX(-${SET_WIDTH}px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-speed-preview-track { animation: none; }
        }
      `}</style>
    </div>
  );
}
