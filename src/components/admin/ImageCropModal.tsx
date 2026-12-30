import { useEffect, useRef, useState } from 'react';
import { Check, Crop, RotateCcw, X } from 'lucide-react';
import { ADMIN_FIELD_CLASS, ADMIN_LABEL_CLASS } from './adminTypes';

interface ImageCropModalProps {
  sourceUrl: string;
  initialTitle: string;
  onCancel: () => void;
  onSave: (result: {
    dataUrl: string;
    title: string;
    width: number;
    height: number;
  }) => void;
}

type AspectPreset = 'free' | '16:9' | '4:3' | '1:1';
type OutputFormat = 'image/webp' | 'image/jpeg' | 'image/png';

export function ImageCropModal({
  sourceUrl,
  initialTitle,
  onCancel,
  onSave,
}: ImageCropModalProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [naturalSize, setNaturalSize] = useState({ w: 0, h: 0 });
  const [aspect, setAspect] = useState<AspectPreset>('16:9');
  const [zoom, setZoom] = useState(1);
  const [offsetX, setOffsetX] = useState(0); // -1..1
  const [offsetY, setOffsetY] = useState(0); // -1..1
  const [targetWidth, setTargetWidth] = useState(1280);
  const [format, setFormat] = useState<OutputFormat>('image/webp');
  const [quality, setQuality] = useState(0.88);
  const [title, setTitle] = useState(initialTitle);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imgRef.current = img;
      setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
      setTargetWidth(Math.min(1400, img.naturalWidth));
      setReady(true);
    };
    img.src = sourceUrl;
  }, [sourceUrl]);

  const computeCrop = () => {
    const { w, h } = naturalSize;
    if (!w || !h) return { sx: 0, sy: 0, sw: 1, sh: 1, outW: 1, outH: 1 };

    let ratio = w / h;
    if (aspect === '16:9') ratio = 16 / 9;
    if (aspect === '4:3') ratio = 4 / 3;
    if (aspect === '1:1') ratio = 1;

    let baseW = w;
    let baseH = w / ratio;
    if (baseH > h) {
      baseH = h;
      baseW = h * ratio;
    }

    const sw = baseW / zoom;
    const sh = baseH / zoom;
    const maxShiftX = Math.max(0, (w - sw) / 2);
    const maxShiftY = Math.max(0, (h - sh) / 2);
    const sx = (w - sw) / 2 + offsetX * maxShiftX;
    const sy = (h - sh) / 2 + offsetY * maxShiftY;

    const outW = Math.max(120, Math.min(2400, Math.round(targetWidth)));
    const outH = Math.max(120, Math.round(outW / ratio));
    return { sx, sy, sw, sh, outW, outH };
  };

  useEffect(() => {
    if (!ready || !imgRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { sx, sy, sw, sh, outW, outH } = computeCrop();
    const previewScale = Math.min(1, 640 / outW);
    canvas.width = Math.round(outW * previewScale);
    canvas.height = Math.round(outH * previewScale);

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(imgRef.current, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
  }, [ready, aspect, zoom, offsetX, offsetY, targetWidth]);

  const handleApply = () => {
    if (!imgRef.current) return;
    const { sx, sy, sw, sh, outW, outH } = computeCrop();
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = outW;
    exportCanvas.height = outH;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(imgRef.current, sx, sy, sw, sh, 0, 0, outW, outH);
    const dataUrl = exportCanvas.toDataURL(
      format,
      format === 'image/png' ? undefined : quality
    );
    onSave({ dataUrl, title: title.trim() || initialTitle, width: outW, height: outH });
  };

  const cropMeta = computeCrop();

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#03040A]/88 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Crop and resize image"
    >
      <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#090F22] border border-[#D4AF37]/30 p-6 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <Crop className="w-5 h-5 text-[#EBD07A]" />
            <h2 className="font-display text-xl text-[#F5F3EE]">
              Crop &amp; Resize Image
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="p-2 text-[#A7B0C4] hover:text-[#F5F3EE] cursor-pointer"
            aria-label="Cancel crop"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 flex flex-col items-center justify-center bg-[#04060E] border border-white/10 p-4 min-h-[280px]">
            {ready ? (
              <canvas
                ref={canvasRef}
                className="max-w-full max-h-[380px] border border-[#D4AF37]/25"
              />
            ) : (
              <p className="text-xs text-[#8E98B0]">Loading image...</p>
            )}
            {ready && (
              <p className="text-[11px] font-mono text-[#A7B0C4] mt-3 tabular-nums">
                Original: {naturalSize.w}×{naturalSize.h}px · Output: {cropMeta.outW}×{cropMeta.outH}px
              </p>
            )}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div>
              <label className={ADMIN_LABEL_CLASS}>Photo Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={ADMIN_FIELD_CLASS}
              />
            </div>

            <div>
              <label className={ADMIN_LABEL_CLASS}>Aspect Ratio</label>
              <div className="grid grid-cols-4 gap-1.5">
                {(['16:9', '4:3', '1:1', 'free'] as AspectPreset[]).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAspect(opt)}
                    className={`py-2 text-xs font-mono border cursor-pointer transition-colors ${
                      aspect === opt
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#EBD07A]'
                        : 'border-white/12 bg-[#070C1B] text-[#B7C0D4]'
                    }`}
                  >
                    {opt === 'free' ? 'Original' : opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={ADMIN_LABEL_CLASS}>
                Zoom ({zoom.toFixed(2)}×)
              </label>
              <input
                type="range"
                min={1}
                max={3}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-[#D4AF37]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={ADMIN_LABEL_CLASS}>Pan X</label>
                <input
                  type="range"
                  min={-1}
                  max={1}
                  step={0.05}
                  value={offsetX}
                  onChange={(e) => setOffsetX(Number(e.target.value))}
                  className="w-full accent-[#D4AF37]"
                />
              </div>
              <div>
                <label className={ADMIN_LABEL_CLASS}>Pan Y</label>
                <input
                  type="range"
                  min={-1}
                  max={1}
                  step={0.05}
                  value={offsetY}
                  onChange={(e) => setOffsetY(Number(e.target.value))}
                  className="w-full accent-[#D4AF37]"
                />
              </div>
            </div>

            <div>
              <label className={ADMIN_LABEL_CLASS}>
                Resize Width ({targetWidth}px)
              </label>
              <input
                type="range"
                min={320}
                max={1920}
                step={40}
                value={targetWidth}
                onChange={(e) => setTargetWidth(Number(e.target.value))}
                className="w-full accent-[#D4AF37]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={ADMIN_LABEL_CLASS}>Format</label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value as OutputFormat)}
                  className={ADMIN_FIELD_CLASS}
                >
                  <option value="image/webp">WebP</option>
                  <option value="image/jpeg">JPG</option>
                  <option value="image/png">PNG</option>
                </select>
              </div>
              <div>
                <label className={ADMIN_LABEL_CLASS}>
                  Quality ({Math.round(quality * 100)}%)
                </label>
                <input
                  type="range"
                  min={0.5}
                  max={1}
                  step={0.02}
                  disabled={format === 'image/png'}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full accent-[#D4AF37] mt-2"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setOffsetX(0);
              setOffsetY(0);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs text-[#B7C0D4] border border-white/15 hover:text-[#F5F3EE] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Crop
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2.5 text-xs text-[#C8CFE0] border border-white/15 hover:border-white/30 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleApply}
              disabled={!ready}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold tracking-[0.06em] text-[#060811] bg-gradient-to-r from-[#C89F2D] via-[#EBD07A] to-[#C89F2D] cursor-pointer disabled:opacity-50"
            >
              <Check className="w-4 h-4" />
              Save &amp; Upload
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
