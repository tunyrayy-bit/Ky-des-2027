import { useCallback, useEffect, useRef, useState } from 'react';
import type { ChangeEvent, DragEvent, PointerEvent } from 'react';
import {
  Download,
  ImagePlus,
  Move,
  RotateCcw,
  Share2,
  Trash2,
} from 'lucide-react';
import { KpyfLogoMark } from './components/KpyfLogoMark';
import { ShareCaptionSection } from './components/ShareCaptionSection';
import { CAMPAIGN_MESSAGE, SUMMIT_DETAILS } from './lib/campaign';
import {
  FLYER_FORMAT_DIMENSIONS,
  FLYER_THEMES,
  getPortraitCircleBounds,
  renderAttendanceFlyer,
  type FlyerFormatId,
  type FlyerThemeId,
  type PhotoFraming,
} from './lib/flyerRenderer';
import { loadOfficialKpyfLogo } from './lib/kpyfLogo';

const DEFAULT_FRAMING: PhotoFraming = {
  zoom: 1,
  offsetX: 0,
  offsetY: -0.15,
};

const THEME_LIST: FlyerThemeId[] = ['sage', 'eucalyptus', 'celadon'];
const FORMAT_LIST: FlyerFormatId[] = ['portrait', 'square'];

function slugifyName(input: string): string {
  const cleaned = input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return cleaned || 'participant';
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const photoUrlRef = useRef<string | null>(null);
  const dragStateRef = useRef<{
    startX: number;
    startY: number;
    startOffsetX: number;
    startOffsetY: number;
    pointerId: number;
  } | null>(null);

  const [attendeeName, setAttendeeName] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [theme, setTheme] = useState<FlyerThemeId>('sage');
  const [format, setFormat] = useState<FlyerFormatId>('portrait');
  const [framing, setFraming] = useState<PhotoFraming>(DEFAULT_FRAMING);
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  const [photoFileName, setPhotoFileName] = useState<string>('');
  const [logo, setLogo] = useState<HTMLImageElement | null>(null);
  const [fontsReady, setFontsReady] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);
  const [statusMessage, setStatusMessage] = useState(
    'Enter your full name and upload a clear portrait photo to personalise your flyer.',
  );
  const [statusTone, setStatusTone] = useState<'neutral' | 'ready' | 'error'>('neutral');
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  // Load permanent official KPYF logo once on mount
  useEffect(() => {
    let active = true;
    loadOfficialKpyfLogo()
      .then((img) => {
        if (active) setLogo(img);
      })
      .catch(() => {
        // Fallback vector crest is drawn directly on canvas if SVG decode fails
      });

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        if (active) setFontsReady(true);
      });
    } else {
      setFontsReady(true);
    }

    return () => {
      active = false;
      if (photoUrlRef.current) {
        URL.revokeObjectURL(photoUrlRef.current);
      }
    };
  }, []);

  // Re-render high-resolution flyer canvas whenever any input changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderAttendanceFlyer(canvas, {
      name: attendeeName,
      role: roleTitle,
      photo,
      logo,
      theme,
      format,
      framing,
    });
  }, [attendeeName, roleTitle, photo, logo, theme, format, framing, fontsReady]);

  const loadPhotoFile = useCallback((file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setStatusTone('error');
      setStatusMessage('Please choose an image file (JPG, PNG, or WebP).');
      return;
    }

    if (photoUrlRef.current) {
      URL.revokeObjectURL(photoUrlRef.current);
    }

    const objectUrl = URL.createObjectURL(file);
    photoUrlRef.current = objectUrl;

    const img = new Image();
    img.onload = () => {
      setPhoto(img);
      setPhotoFileName(file.name);
      setFraming(DEFAULT_FRAMING);
      setStatusTone('ready');
      setStatusMessage(
        'Portrait loaded. Drag directly on the flyer photo or use the sliders to frame your face.',
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      photoUrlRef.current = null;
      setStatusTone('error');
      setStatusMessage('Could not read that image. Please try another photograph.');
    };
    img.src = objectUrl;
  }, []);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    loadPhotoFile(file);
    event.target.value = '';
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(false);
    const file = event.dataTransfer.files?.[0];
    loadPhotoFile(file);
  };

  const handleRemovePhoto = () => {
    if (photoUrlRef.current) {
      URL.revokeObjectURL(photoUrlRef.current);
      photoUrlRef.current = null;
    }
    setPhoto(null);
    setPhotoFileName('');
    setFraming(DEFAULT_FRAMING);
    setStatusTone('neutral');
    setStatusMessage('Photograph removed. Upload a portrait photo to preview it on the flyer.');
  };

  const handleResetAll = () => {
    if (photoUrlRef.current) {
      URL.revokeObjectURL(photoUrlRef.current);
      photoUrlRef.current = null;
    }
    setAttendeeName('');
    setRoleTitle('');
    setPhoto(null);
    setPhotoFileName('');
    setTheme('sage');
    setFormat('portrait');
    setFraming(DEFAULT_FRAMING);
    setStatusTone('neutral');
    setStatusMessage(
      'Enter your full name and upload a clear portrait photo to personalise your flyer.',
    );
  };

  const validateReady = (): boolean => {
    if (!attendeeName.trim()) {
      setStatusTone('error');
      setStatusMessage('Please enter your full name before downloading or sharing.');
      nameInputRef.current?.focus();
      return false;
    }
    if (!photo) {
      setStatusTone('error');
      setStatusMessage('Please upload your portrait photograph first.');
      fileInputRef.current?.click();
      return false;
    }
    return true;
  };

  const createCanvasBlob = async (): Promise<Blob> => {
    const canvas = canvasRef.current;
    if (!canvas) throw new Error('Canvas unavailable');
    if ('fonts' in document) {
      await document.fonts.ready;
    }
    renderAttendanceFlyer(canvas, {
      name: attendeeName,
      role: roleTitle,
      photo,
      logo,
      theme,
      format,
      framing,
    });
    return new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Could not export image'));
        },
        'image/png',
        1,
      );
    });
  };

  const handleDownload = async () => {
    if (!validateReady()) return;
    setIsDownloading(true);
    try {
      const blob = await createCanvasBlob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `KY-DES-2027-Attending-${slugifyName(attendeeName)}-${format}.png`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatusTone('ready');
      setStatusMessage('Your high-resolution KY-DES 2027 flyer has been downloaded.');
    } catch {
      setStatusTone('error');
      setStatusMessage('Unable to export the PNG in this browser. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShare = async () => {
    if (!validateReady()) return;
    setIsSharing(true);
    try {
      const blob = await createCanvasBlob();
      const file = new File(
        [blob],
        `KY-DES-2027-Attending-${slugifyName(attendeeName)}.png`,
        { type: 'image/png' },
      );

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'I am attending KY-DES 2027',
          text: `${CAMPAIGN_MESSAGE} Join me on ${SUMMIT_DETAILS.date} at ${SUMMIT_DETAILS.time}.`,
        });
        setStatusTone('ready');
        setStatusMessage('Flyer shared. Thank you for spreading the movement.');
      } else {
        setStatusTone('neutral');
        setStatusMessage(
          'Direct file sharing is not supported on this device. Download the PNG and post it with the caption below.',
        );
      }
    } catch (err) {
      if (err instanceof Error && err.name !== 'AbortError') {
        setStatusTone('neutral');
        setStatusMessage(
          'Sharing was unavailable. Download the PNG and post it on your social platforms.',
        );
      }
    } finally {
      setIsSharing(false);
    }
  };

  // Interactive pointer drag on the circular portrait area inside the canvas preview
  const handleCanvasPointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!photo || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const bounds = getPortraitCircleBounds(format);
    const scaleX = bounds.width / rect.width;
    const scaleY = bounds.height / rect.height;
    const cx = (event.clientX - rect.left) * scaleX;
    const cy = (event.clientY - rect.top) * scaleY;
    const dist = Math.hypot(cx - bounds.cx, cy - bounds.cy);

    if (dist <= bounds.radius + 16) {
      dragStateRef.current = {
        startX: event.clientX,
        startY: event.clientY,
        startOffsetX: framing.offsetX,
        startOffsetY: framing.offsetY,
        pointerId: event.pointerId,
      };
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDraggingPhoto(true);
    }
  };

  const handleCanvasPointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!dragStateRef.current || !photo) return;
    const dx = event.clientX - dragStateRef.current.startX;
    const dy = event.clientY - dragStateRef.current.startY;
    const sensitivity = 0.0065 / Math.max(1, framing.zoom * 0.75);

    setFraming((prev) => ({
      ...prev,
      offsetX: Math.max(-1, Math.min(1, dragStateRef.current!.startOffsetX - dx * sensitivity)),
      offsetY: Math.max(-1, Math.min(1, dragStateRef.current!.startOffsetY - dy * sensitivity)),
    }));
  };

  const handleCanvasPointerUp = (event: PointerEvent<HTMLCanvasElement>) => {
    if (dragStateRef.current?.pointerId === event.pointerId) {
      dragStateRef.current = null;
      setIsDraggingPhoto(false);
    }
  };

  const scrollToGenerator = () => {
    const el = document.getElementById('generator');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => nameInputRef.current?.focus(), 320);
  };

  const currentDims = FLYER_FORMAT_DIMENSIONS[format];
  const isReadyToExport = Boolean(attendeeName.trim() && photo);

  return (
    <div className="min-h-screen flex flex-col text-[#163022]">
      {/* Clean 3-zone Top Navigation Bar */}
      <header className="w-full border-b border-[#c5d9c3]/80 bg-[#f4f8f2]/85 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-extrabold tracking-tight text-[#163022] whitespace-nowrap shrink-0"
          >
            KY-DES 2027
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3d5c4a]"
          >
            <a
              href="#generator"
              className="hover:text-[#163022] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Generator
            </a>
            <a
              href="#details"
              className="hover:text-[#163022] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Details
            </a>
            <a
              href="#share"
              className="hover:text-[#163022] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Share
            </a>
          </nav>

          <button
            type="button"
            onClick={scrollToGenerator}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#20422f] text-[#f6faf4] hover:bg-[#2d533d] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
          >
            Create Flyer
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Focused Editorial Campaign Hero */}
        <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-10 sm:pt-14 sm:pb-12">
          <div className="flex flex-col md:flex-row md:items-center gap-7 md:gap-10">
            <KpyfLogoMark size={138} className="shrink-0" />
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-semibold text-[#4a6b52] mb-3">
                <span>{SUMMIT_DETAILS.organizer}</span>
                <span aria-hidden="true" className="mx-2 text-[#8ba58c]">
                  ·
                </span>
                <span className="tabular-nums">{SUMMIT_DETAILS.date}</span>
                <span aria-hidden="true" className="mx-2 text-[#8ba58c]">
                  ·
                </span>
                <span>{SUMMIT_DETAILS.format}</span>
              </div>

              <h1 className="font-display text-[clamp(2.1rem,4.2vw,3.35rem)] leading-[1.08] font-extrabold tracking-tight text-[#163022] max-w-3xl text-balance">
                Be part of the conversation shaping Kwara’s democratic future.
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#3d5c4a] max-w-2xl">
                {CAMPAIGN_MESSAGE}
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Attendance Flyer Studio */}
        <section
          id="generator"
          className="mx-auto max-w-6xl px-5 sm:px-8 pb-8 scroll-mt-8"
          aria-label="Flyer generator workspace"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Control Panel */}
            <div className="lg:col-span-5 bg-[#fafcfa] border border-[#c5d9c3] rounded-2xl p-6 sm:p-7 shadow-[0_14px_40px_rgba(32,66,47,0.06)]">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#dde9da]">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#163022]">
                    Personalise your flyer
                  </h2>
                  <p className="text-xs text-[#55715e] mt-1">
                    Official KPYF logo is applied permanently to every flyer.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetAll}
                  title="Reset flyer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4a6552] hover:text-[#163022] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1.5 px-2 rounded-md hover:bg-[#ebf3e8]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>

              <div className="mt-6 space-y-5">
                {/* Attendee Name */}
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <label
                      htmlFor="attendee-name"
                      className="text-sm font-semibold text-[#1e3d2b]"
                    >
                      Your full name
                    </label>
                    <span className="text-xs text-[#647e6b] tabular-nums">
                      {attendeeName.length}/48
                    </span>
                  </div>
                  <input
                    ref={nameInputRef}
                    id="attendee-name"
                    type="text"
                    maxLength={48}
                    value={attendeeName}
                    onChange={(e) => {
                      setAttendeeName(e.target.value);
                      if (statusTone === 'error') {
                        setStatusTone('neutral');
                        setStatusMessage(
                          photo
                            ? 'Ready to download or share your personalised flyer.'
                            : 'Upload your portrait photograph to complete your flyer.',
                        );
                      }
                    }}
                    placeholder="e.g. Amina Abdullahi"
                    className="w-full rounded-xl border border-[#b9cfb8] bg-[#f4f9f2] px-4 py-3 text-sm text-[#163022] placeholder:text-[#78927c] focus:border-[#2d533d] focus:bg-white transition-colors min-h-[44px]"
                  />
                </div>

                {/* Optional Role / LGA / Chapter */}
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <label
                      htmlFor="attendee-role"
                      className="text-sm font-semibold text-[#1e3d2b]"
                    >
                      Role or chapter{' '}
                      <span className="font-normal text-[#647e6b]">(optional)</span>
                    </label>
                    <span className="text-xs text-[#647e6b] tabular-nums">
                      {roleTitle.length}/34
                    </span>
                  </div>
                  <input
                    id="attendee-role"
                    type="text"
                    maxLength={34}
                    value={roleTitle}
                    onChange={(e) => setRoleTitle(e.target.value)}
                    placeholder="Defaults to Proud Participant"
                    className="w-full rounded-xl border border-[#b9cfb8] bg-[#f4f9f2] px-4 py-3 text-sm text-[#163022] placeholder:text-[#78927c] focus:border-[#2d533d] focus:bg-white transition-colors min-h-[44px]"
                  />
                </div>

                {/* Portrait Photo Upload */}
                <div>
                  <span className="block text-sm font-semibold text-[#1e3d2b] mb-1.5">
                    Your photograph
                  </span>
                  <input
                    ref={fileInputRef}
                    id="photo-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragOver(true);
                    }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={handleDrop}
                    className={`rounded-xl border border-dashed px-4 py-4 transition-colors cursor-pointer ${
                      isDragOver
                        ? 'border-[#20422f] bg-[#e3efe1]'
                        : 'border-[#9fb99e] bg-[#f3f8f1] hover:bg-[#ebf4e9]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-[#dcead8] flex items-center justify-center text-[#20422f] shrink-0">
                          <ImagePlus className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#1c3d2a] truncate">
                            {photo ? photoFileName || 'Portrait uploaded' : 'Upload portrait photo'}
                          </p>
                          <p className="text-xs text-[#55715e]">
                            {photo
                              ? 'Click or drop a new image to replace'
                              : 'JPG, PNG or WebP · Processed locally'}
                          </p>
                        </div>
                      </div>

                      {photo && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemovePhoto();
                          }}
                          aria-label="Remove uploaded photograph"
                          className="p-2 rounded-lg text-[#55715e] hover:text-[#7c3b2b] hover:bg-[#e7efe5] transition-colors shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Photo Framing Controls (visible once a portrait is loaded) */}
                {photo && (
                  <div className="pt-2 pb-1 space-y-3 border-t border-[#dde9da]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2a4a36]">
                        <Move className="w-3.5 h-3.5 text-[#55715e]" aria-hidden="true" />
                        Frame portrait
                      </span>
                      <button
                        type="button"
                        onClick={() => setFraming(DEFAULT_FRAMING)}
                        className="text-xs font-medium text-[#45684d] hover:text-[#163022] underline underline-offset-2 cursor-pointer"
                      >
                        Center
                      </button>
                    </div>
                    <div className="space-y-2.5">
                      <label className="flex items-center gap-3 text-xs text-[#4a6552]">
                        <span className="w-12 shrink-0">Zoom</span>
                        <input
                          type="range"
                          min={1}
                          max={2.4}
                          step={0.02}
                          value={framing.zoom}
                          onChange={(e) =>
                            setFraming((prev) => ({
                              ...prev,
                              zoom: parseFloat(e.target.value),
                            }))
                          }
                          className="sage-slider flex-1"
                        />
                        <span className="w-9 text-right tabular-nums text-[#2a4a36]">
                          {framing.zoom.toFixed(1)}×
                        </span>
                      </label>
                      <label className="flex items-center gap-3 text-xs text-[#4a6552]">
                        <span className="w-12 shrink-0">Vertical</span>
                        <input
                          type="range"
                          min={-1}
                          max={1}
                          step={0.02}
                          value={framing.offsetY}
                          onChange={(e) =>
                            setFraming((prev) => ({
                              ...prev,
                              offsetY: parseFloat(e.target.value),
                            }))
                          }
                          className="sage-slider flex-1"
                        />
                        <span className="w-9 text-right tabular-nums text-[#2a4a36]">
                          {Math.round(framing.offsetY * 100)}
                        </span>
                      </label>
                      <label className="flex items-center gap-3 text-xs text-[#4a6552]">
                        <span className="w-12 shrink-0">Side</span>
                        <input
                          type="range"
                          min={-1}
                          max={1}
                          step={0.02}
                          value={framing.offsetX}
                          onChange={(e) =>
                            setFraming((prev) => ({
                              ...prev,
                              offsetX: parseFloat(e.target.value),
                            }))
                          }
                          className="sage-slider flex-1"
                        />
                        <span className="w-9 text-right tabular-nums text-[#2a4a36]">
                          {Math.round(framing.offsetX * 100)}
                        </span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Pastel Green Style Selector */}
                <div className="pt-2 border-t border-[#dde9da]">
                  <span className="block text-sm font-semibold text-[#1e3d2b] mb-2.5">
                    Flyer style
                  </span>
                  <div
                    role="group"
                    aria-label="Flyer colour theme"
                    className="grid grid-cols-3 gap-2"
                  >
                    {THEME_LIST.map((themeId) => {
                      const item = FLYER_THEMES[themeId];
                      const active = theme === themeId;
                      return (
                        <button
                          key={themeId}
                          type="button"
                          onClick={() => setTheme(themeId)}
                          className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer min-h-[42px] whitespace-nowrap ${
                            active
                              ? 'bg-[#e3efe1] text-[#163022] ring-1.5 ring-[#20422f]'
                              : 'bg-[#f4f8f2] text-[#45614e] hover:bg-[#eaf2e8] border border-[#d2e1cf]'
                          }`}
                        >
                          <span
                            className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                            style={{ background: item.swatch }}
                            aria-hidden="true"
                          />
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Aspect Format Selector */}
                <div>
                  <span className="block text-sm font-semibold text-[#1e3d2b] mb-2">
                    Format
                  </span>
                  <div
                    role="group"
                    aria-label="Flyer aspect ratio"
                    className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#e7f0e5]"
                  >
                    {FORMAT_LIST.map((fmtId) => {
                      const info = FLYER_FORMAT_DIMENSIONS[fmtId];
                      const active = format === fmtId;
                      return (
                        <button
                          key={fmtId}
                          type="button"
                          onClick={() => setFormat(fmtId)}
                          className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[38px] whitespace-nowrap ${
                            active
                              ? 'bg-[#fafcfa] text-[#163022] shadow-xs'
                              : 'text-[#496852] hover:text-[#163022]'
                          }`}
                        >
                          {info.label} ({info.ratioLabel})
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Primary Actions */}
                <div className="pt-2 space-y-2.5">
                  <button
                    type="button"
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold bg-[#20422f] text-[#f6faf4] hover:bg-[#2b563e] disabled:opacity-60 transition-colors cursor-pointer min-h-[48px]"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    {isDownloading ? 'Preparing PNG…' : 'Download PNG Flyer'}
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    disabled={isSharing}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold bg-[#e6efe4] text-[#1c3d2a] hover:bg-[#d8e7d5] border border-[#bfd3bd] disabled:opacity-60 transition-colors cursor-pointer min-h-[46px]"
                  >
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                    {isSharing ? 'Opening share sheet…' : 'Share flyer'}
                  </button>
                </div>

                <p
                  aria-live="polite"
                  className={`text-xs leading-relaxed pt-1 ${
                    statusTone === 'error'
                      ? 'text-[#7c3b2b] font-medium'
                      : statusTone === 'ready'
                        ? 'text-[#20422f] font-medium'
                        : 'text-[#55715e]'
                  }`}
                >
                  {statusMessage}
                </p>
              </div>
            </div>

            {/* Live High-Resolution Canvas Preview */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="w-full bg-[#fafcfa] border border-[#c5d9c3] rounded-2xl p-5 sm:p-8 shadow-[0_14px_40px_rgba(32,66,47,0.06)] flex flex-col items-center">
                <div className="w-full flex items-center justify-between gap-4 mb-4">
                  <h2 className="font-display text-lg font-bold text-[#163022]">
                    Live preview
                  </h2>
                  <span className="text-xs text-[#55715e] tabular-nums whitespace-nowrap">
                    {isReadyToExport ? 'Ready to export' : 'Draft preview'}
                  </span>
                </div>

                <div
                  className={`w-full overflow-hidden rounded-xl border border-[#b9cfb8]/80 shadow-[0_22px_50px_rgba(24,52,37,0.16)] ${
                    format === 'square' ? 'max-w-[490px]' : 'max-w-[445px]'
                  }`}
                >
                  <canvas
                    ref={canvasRef}
                    width={currentDims.width}
                    height={currentDims.height}
                    onPointerDown={handleCanvasPointerDown}
                    onPointerMove={handleCanvasPointerMove}
                    onPointerUp={handleCanvasPointerUp}
                    onPointerCancel={handleCanvasPointerUp}
                    aria-label="KY-DES 2027 attendance flyer preview"
                    className={`block w-full h-auto touch-none select-none ${
                      photo ? (isDraggingPhoto ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'
                    }`}
                  />
                </div>

                <p className="mt-4 text-xs text-[#55715e] text-center leading-relaxed max-w-md tabular-nums">
                  {currentDims.width} × {currentDims.height} px · High-resolution PNG · Processed in
                  your browser with no server upload
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Event Details + Shareable Campaign Caption */}
        <ShareCaptionSection attendeeName={attendeeName} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#c5d9c3] bg-[#edf4ea]/70">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4f6a56]">
          <div className="flex items-center gap-3.5">
            <KpyfLogoMark size={44} />
            <span className="font-semibold text-[#1f3e2b]">
              {SUMMIT_DETAILS.organizer}
            </span>
          </div>
          <p className="text-center sm:text-right">
            {SUMMIT_DETAILS.tagline.charAt(0) +
              SUMMIT_DETAILS.tagline.slice(1).toLowerCase()}{' '}
            · {SUMMIT_DETAILS.footerTagline}
          </p>
        </div>
      </footer>
    </div>
  );
}
