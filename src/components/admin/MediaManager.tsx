import { useRef, useState } from 'react';
import {
  Check,
  Crop,
  ImagePlus,
  Pencil,
  Trash2,
  Upload,
} from 'lucide-react';
import type { MediaAsset, SiteCmsData } from '../../../shared/cmsTypes';
import { ResilientImage } from '../AttractionArtwork';
import { ImageCropModal } from './ImageCropModal';
import {
  ADMIN_CARD_CLASS,
  ADMIN_FIELD_CLASS,
  ADMIN_LABEL_CLASS,
} from './adminTypes';

interface MediaManagerProps {
  media: MediaAsset[];
  draft: SiteCmsData;
  token: string;
  onMediaChange: (media: MediaAsset[]) => void;
  onDraftChange: (next: SiteCmsData, sectionLabel?: string) => void;
  onNotify: (msg: string, type?: 'success' | 'error') => void;
}

const PHOTO_CATEGORIES = [
  'Architecture',
  'Space & Astronomy',
  'Exhibitions',
  'Prehistoric Models',
  'Innovation & Park',
  'General',
];

export function MediaManager({
  media,
  draft,
  token,
  onMediaChange,
  onDraftChange,
  onNotify,
}: MediaManagerProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [cropTarget, setCropTarget] = useState<{
    dataUrl: string;
    title: string;
    category: string;
  } | null>(null);
  const [editing, setEditing] = useState<MediaAsset | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editAlt, setEditAlt] = useState('');
  const [editCategory, setEditCategory] = useState('Exhibitions');
  const [selectedAttractionId, setSelectedAttractionId] = useState(
    draft.attractions[0]?.id ?? ''
  );

  const uploadDataUrl = async (payload: {
    dataUrl: string;
    title: string;
    description?: string;
    altText?: string;
    category?: string;
    width?: number;
    height?: number;
  }) => {
    setUploading(true);
    try {
      const res = await fetch('/api/admin/media', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        onNotify(data?.error || 'Photo upload failed.', 'error');
        return;
      }
      onMediaChange(data.media);
      onNotify(`Uploaded "${payload.title}" to Media Library.`);
    } catch {
      onNotify('Network error while uploading photo.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const list = Array.from(files);

    if (list.length === 1) {
      const file = list[0];
      if (!validTypes.includes(file.type)) {
        onNotify('Only JPG, PNG, and WebP formats are supported.', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setCropTarget({
            dataUrl: reader.result,
            title: file.name.replace(/\.[^.]+$/, ''),
            category: 'Exhibitions',
          });
        }
      };
      reader.readAsDataURL(file);
      return;
    }

    // Multiple upload directly
    list.forEach((file) => {
      if (!validTypes.includes(file.type)) {
        onNotify(`Skipped "${file.name}" (use JPG, PNG, or WebP).`, 'error');
        return;
      }
      if (file.size > 7 * 1024 * 1024) {
        onNotify(`Skipped "${file.name}" (exceeds 7 MB limit).`, 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          uploadDataUrl({
            dataUrl: reader.result,
            title: file.name.replace(/\.[^.]+$/, ''),
            category: 'Exhibitions',
          });
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDelete = async (asset: MediaAsset) => {
    try {
      const res = await fetch(`/api/admin/media/${encodeURIComponent(asset.id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) {
        onNotify(data?.error || 'Could not delete photo.', 'error');
        return;
      }
      onMediaChange(data.media);
      onNotify(`Deleted "${asset.title}".`);
    } catch {
      onNotify('Network error deleting photo.', 'error');
    }
  };

  const saveMetadata = async () => {
    if (!editing) return;
    try {
      const res = await fetch(
        `/api/admin/media/${encodeURIComponent(editing.id)}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: editTitle,
            description: editDesc,
            altText: editAlt,
            category: editCategory,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        onNotify(data?.error || 'Could not update photo details.', 'error');
        return;
      }
      onMediaChange(data.media);
      setEditing(null);
      onNotify('Photo details updated.');
    } catch {
      onNotify('Network error updating metadata.', 'error');
    }
  };

  const assignHero = (url: string) => {
    onDraftChange(
      { ...draft, hero: { ...draft.hero, backgroundImage: url } },
      'Homepage Hero Image'
    );
    onNotify('Assigned as Homepage background image (save & publish to go live).');
  };

  const addToGallery = (asset: MediaAsset) => {
    const nextFigure = `Fig. ${String(draft.gallery.length + 1).padStart(2, '0')}`;
    const validCat = (
      [
        'Architecture',
        'Space & Astronomy',
        'Exhibitions',
        'Prehistoric Models',
        'Innovation & Park',
      ] as const
    ).includes(asset.category as never)
      ? (asset.category as SiteCmsData['gallery'][number]['category'])
      : 'Exhibitions';

    onDraftChange(
      {
        ...draft,
        gallery: [
          ...draft.gallery,
          {
            id: `gal-${Date.now()}`,
            figure: nextFigure,
            title: asset.title,
            category: validCat,
            caption: asset.description || asset.title,
            locationNote: 'Science City Kolkata',
            image: asset.url,
          },
        ],
      },
      'Gallery Manager'
    );
    onNotify(`Added "${asset.title}" to website gallery draft.`);
  };

  const assignToAttraction = (url: string) => {
    if (!selectedAttractionId) return;
    const nextAttractions = draft.attractions.map((a) =>
      a.id === selectedAttractionId ? { ...a, image: url } : a
    );
    const target = draft.attractions.find((a) => a.id === selectedAttractionId);
    onDraftChange(
      { ...draft, attractions: nextAttractions },
      `Attraction Image: ${target?.title ?? ''}`
    );
    onNotify(`Assigned photo to "${target?.title}".`);
  };

  return (
    <div className="space-y-6">
      {/* Drag & Drop Upload Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`border-2 border-dashed p-8 sm:p-10 text-center transition-colors ${
          dragging
            ? 'border-[#EBD07A] bg-[#D4AF37]/10'
            : 'border-[#D4AF37]/30 bg-[#080E20]/80 hover:border-[#D4AF37]/55'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <Upload className="w-8 h-8 text-[#D4AF37] mx-auto mb-3" strokeWidth={1.5} />
        <h3 className="font-display text-lg text-[#F5F3EE]">
          Drag &amp; Drop Photos Here
        </h3>
        <p className="text-xs text-[#A7B0C4] mt-1 mb-5">
          Supports JPG, PNG, and WebP · Single photo opens the Crop &amp; Resize
          editor · Multiple photos upload together
        </p>
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold tracking-[0.06em] text-[#060811] bg-gradient-to-r from-[#C89F2D] via-[#EBD07A] to-[#C89F2D] hover:brightness-110 transition-all cursor-pointer disabled:opacity-60"
        >
          <ImagePlus className="w-4 h-4" />
          {uploading ? 'Uploading...' : 'Select Photos to Upload'}
        </button>
      </div>

      {/* Attraction Assignment Selector */}
      <div className={`${ADMIN_CARD_CLASS} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <div>
          <h3 className="font-display text-sm text-[#F5F3EE]">
            Quick Assign Target Attraction
          </h3>
          <p className="text-xs text-[#8E98B0]">
            Choose which attraction receives a photo when clicking &ldquo;Set Attraction&rdquo;
          </p>
        </div>
        <select
          value={selectedAttractionId}
          onChange={(e) => setSelectedAttractionId(e.target.value)}
          className="px-3.5 py-2 text-sm bg-[#070C1B] border border-white/15 text-[#F5F3EE] outline-none sm:w-64"
        >
          {draft.attractions.map((a) => (
            <option key={a.id} value={a.id}>
              {a.index}. {a.title}
            </option>
          ))}
        </select>
      </div>

      {/* Media Grid */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {media.map((asset) => (
          <div
            key={asset.id}
            className="bg-[#0A1022] border border-white/12 overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[16/10] bg-[#050814]">
              <ResilientImage
                src={asset.url}
                alt={asset.altText || asset.title}
                fallbackTitle={asset.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() =>
                  setCropTarget({
                    dataUrl: asset.url,
                    title: `${asset.title} (Cropped)`,
                    category: asset.category,
                  })
                }
                className="absolute top-2.5 right-2.5 p-2 bg-[#05070F]/82 border border-white/20 text-[#F5F3EE] hover:border-[#D4AF37] hover:text-[#EBD07A] cursor-pointer"
                title="Crop & Resize Copy"
                aria-label="Crop and resize"
              >
                <Crop className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[11px] font-mono text-[#EBD07A]">
                  {asset.category}
                  {asset.width && asset.height
                    ? ` · ${asset.width}×${asset.height}`
                    : ''}
                </p>
                <h4 className="font-medium text-sm text-[#F5F3EE] truncate">
                  {asset.title}
                </h4>
                <p className="text-xs text-[#8E98B0] line-clamp-2">
                  {asset.description || 'No description yet.'}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-white/10">
                <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => assignHero(asset.url)}
                    className="py-1.5 px-2 bg-[#131C38] border border-white/10 text-[#DCE0EC] hover:border-[#D4AF37] cursor-pointer"
                  >
                    Set Hero
                  </button>
                  <button
                    type="button"
                    onClick={() => addToGallery(asset)}
                    className="py-1.5 px-2 bg-[#131C38] border border-white/10 text-[#DCE0EC] hover:border-[#D4AF37] cursor-pointer"
                  >
                    + Gallery
                  </button>
                  <button
                    type="button"
                    onClick={() => assignToAttraction(asset.url)}
                    className="py-1.5 px-2 bg-[#131C38] border border-white/10 text-[#DCE0EC] hover:border-[#D4AF37] cursor-pointer"
                  >
                    Set Hall
                  </button>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(asset);
                      setEditTitle(asset.title);
                      setEditDesc(asset.description);
                      setEditAlt(asset.altText);
                      setEditCategory(asset.category);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-[#B7C0D4] hover:text-[#EBD07A] cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit Info
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(asset)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#E08A92] hover:text-[#FFB3BA] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Metadata Modal */}
      {editing && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-[#03040A]/84 backdrop-blur-md">
          <div className="w-full max-w-lg bg-[#090F22] border border-[#D4AF37]/30 p-6 space-y-4">
            <h3 className="font-display text-xl text-[#F5F3EE]">
              Edit Photo Details
            </h3>
            <div>
              <label className={ADMIN_LABEL_CLASS}>Title</label>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className={ADMIN_FIELD_CLASS}
              />
            </div>
            <div>
              <label className={ADMIN_LABEL_CLASS}>Category</label>
              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                className={ADMIN_FIELD_CLASS}
              >
                {PHOTO_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={ADMIN_LABEL_CLASS}>Description</label>
              <textarea
                rows={3}
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                className={ADMIN_FIELD_CLASS}
              />
            </div>
            <div>
              <label className={ADMIN_LABEL_CLASS}>Alt Text (SEO &amp; Accessibility)</label>
              <input
                value={editAlt}
                onChange={(e) => setEditAlt(e.target.value)}
                className={ADMIN_FIELD_CLASS}
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 text-xs text-[#C8CFE0] border border-white/15 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveMetadata}
                className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-[#060811] bg-gradient-to-r from-[#C89F2D] via-[#EBD07A] to-[#C89F2D] cursor-pointer"
              >
                <Check className="w-4 h-4" />
                Save Metadata
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Crop & Resize Modal */}
      {cropTarget && (
        <ImageCropModal
          sourceUrl={cropTarget.dataUrl}
          initialTitle={cropTarget.title}
          onCancel={() => setCropTarget(null)}
          onSave={async (res) => {
            const category = cropTarget.category;
            setCropTarget(null);
            await uploadDataUrl({
              dataUrl: res.dataUrl,
              title: res.title,
              category,
              width: res.width,
              height: res.height,
            });
          }}
        />
      )}
    </div>
  );
}
