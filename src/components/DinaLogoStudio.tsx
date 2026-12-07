import {useRef, useState} from 'react';
import {Download} from 'lucide-react';

type LogoVariant = 'light' | 'dark' | 'pink' | 'blue';

interface DinaLogoStudioProps {
  accentColor: 'pink' | 'blue';
}

const VARIANT_LABELS: {id: LogoVariant; label: string}[] = [
  {id: 'light', label: 'Putih'},
  {id: 'dark', label: 'Hitam'},
  {id: 'pink', label: 'Pink'},
  {id: 'blue', label: 'Biru'},
];

export function DinaLogoMark({
  className = 'h-8 w-auto',
  variant = 'light',
}: {
  className?: string;
  variant?: LogoVariant;
}) {
  const isDarkBg = variant === 'dark' || variant === 'pink' || variant === 'blue';
  const textColor = isDarkBg ? '#FFFFFF' : '#09090B';
  const mStrokeColor = variant === 'dark' ? '#FFFFFF' : '#09090B';
  const pinkColor = variant === 'pink' ? '#FFFFFF' : '#EC4899';
  const blueColor = variant === 'blue' ? '#FFFFFF' : '#2563EB';
  const darkAccent = variant === 'dark' ? '#27272A' : '#09090B';

  return (
    <svg
      viewBox="0 0 360 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Logo Dina Ma'rifah"
    >
      {/* Geometric DM Monogram */}
      <g transform="translate(88, 16)">
        {/* D Vertical Stem */}
        <path d="M8 8H36V100H8V8Z" fill={pinkColor} />
        {/* D Outer Curve */}
        <path
          d="M36 8H58C80.0914 8 98 25.9086 98 48V60C98 82.0914 80.0914 100 58 100H36V76H56C65.9411 76 74 67.9411 74 58V50C74 40.0589 65.9411 32 56 32H36V8Z"
          fill={blueColor}
        />
        {/* D Inner Triangle Accent */}
        <path d="M8 100L36 74V100H8Z" fill={darkAccent} />

        {/* M Geometric Monogram */}
        <path d="M106 8H132L152 46L172 8H198V100H174V46L152 84L130 46V100H106V8Z" fill={mStrokeColor} />
        <path d="M132 8L152 46L152 84L130 46L132 8Z" fill={blueColor} />
        <path d="M172 8L198 8L152 84V46L172 8Z" fill={pinkColor} />
      </g>

      {/* Wordmark */}
      <text
        x="180"
        y="148"
        textAnchor="middle"
        fill={textColor}
        fontFamily="'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif"
        fontSize="24"
        fontWeight="700"
        letterSpacing="2.4"
      >
        DINA MA’RIFAH
      </text>
    </svg>
  );
}

export function DinaLogoStudio({accentColor}: DinaLogoStudioProps) {
  const [variant, setVariant] = useState<LogoVariant>('light');
  const [statusNote, setStatusNote] = useState('');
  const svgContainerRef = useRef<HTMLDivElement>(null);

  const accentText =
    accentColor === 'pink'
      ? 'text-pink-600 dark:text-pink-400'
      : 'text-blue-600 dark:text-blue-400';

  const accentBg =
    accentColor === 'pink'
      ? 'bg-pink-600 hover:bg-pink-700 text-white'
      : 'bg-blue-600 hover:bg-blue-700 text-white';

  const previewSurface: Record<LogoVariant, string> = {
    light: 'bg-white border-zinc-200',
    dark: 'bg-zinc-950 border-zinc-800',
    pink: 'bg-pink-600 border-pink-700',
    blue: 'bg-blue-600 border-blue-700',
  };

  const handleDownloadSvg = () => {
    const svgEl = svgContainerRef.current?.querySelector('svg');
    if (!svgEl) return;

    const cloned = svgEl.cloneNode(true) as SVGSVGElement;
    cloned.setAttribute('width', '1200');
    cloned.setAttribute('height', '566');
    const serializer = new XMLSerializer();
    const source = `<?xml version="1.0" encoding="UTF-8"?>\n${serializer.serializeToString(cloned)}`;
    const blob = new Blob([source], {type: 'image/svg+xml;charset=utf-8'});
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `logo-dina-marifah-${variant}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setStatusNote('File SVG logo berhasil diunduh—siap dibuka di Adobe Photoshop atau CorelDRAW.');
  };

  const handleDownloadPng = () => {
    const svgEl = svgContainerRef.current?.querySelector('svg');
    if (!svgEl) return;

    const cloned = svgEl.cloneNode(true) as SVGSVGElement;
    cloned.setAttribute('width', '1440');
    cloned.setAttribute('height', '680');
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(cloned);
    const svgBlob = new Blob([svgString], {type: 'image/svg+xml;charset=utf-8'});
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1440;
      canvas.height = 680;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, 1440, 680);
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `logo-dina-marifah-${variant}-transparan.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setStatusNote('File PNG transparan (1440×680) berhasil diunduh—siap ditempel ke layer Photoshop.');
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Live Logo Preview */}
        <div
          ref={svgContainerRef}
          className={`lg:col-span-7 flex items-center justify-center p-8 sm:p-12 border-b lg:border-b-0 lg:border-r transition-colors ${previewSurface[variant]}`}
        >
          <DinaLogoMark variant={variant} className="w-full max-w-sm h-auto" />
        </div>

        {/* Right: Controls & Export for Photoshop */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className={`text-xs font-semibold ${accentText}`}>
              Logo Identitas · Monogram DM
            </p>
            <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Logo Nama “DINA MA’RIFAH”
            </h3>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              Logo resmi bertuliskan DINA MA’RIFAH dengan monogram geometris DM dalam palet
              Pink, Biru, Hitam, dan Putih. Sudah diterapkan di kanvas Photoshop dan dapat
              langsung diunduh sebagai SVG atau PNG transparan.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <p className="mb-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Variasi Latar Logo
              </p>
              <div className="grid grid-cols-4 gap-2">
                {VARIANT_LABELS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setVariant(item.id)}
                    className={`px-3 py-2 min-h-[38px] rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      variant === item.id
                        ? 'border-zinc-950 dark:border-white bg-zinc-950 dark:bg-white text-white dark:text-zinc-950'
                        : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleDownloadPng}
                className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${accentBg}`}
              >
                <Download className="h-3.5 w-3.5" />
                <span>Unduh PNG (Photoshop)</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Unduh SVG Vektor</span>
              </button>
            </div>

            {statusNote && (
              <p className={`text-xs font-medium ${accentText}`} role="status">
                {statusNote}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
