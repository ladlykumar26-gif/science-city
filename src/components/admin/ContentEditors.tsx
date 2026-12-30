import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type {
  AttractionItem,
  GalleryPhoto,
  MediaAsset,
  SiteCmsData,
} from '../../../shared/cmsTypes';
import { ResilientImage } from '../AttractionArtwork';
import {
  ADMIN_CARD_CLASS,
  ADMIN_FIELD_CLASS,
  ADMIN_LABEL_CLASS,
} from './adminTypes';

export function HomepageEditor({
  draft,
  media,
  onChange,
}: {
  draft: SiteCmsData;
  media: MediaAsset[];
  onChange: (next: SiteCmsData) => void;
}) {
  return (
    <div className="space-y-6">
      <div className={`${ADMIN_CARD_CLASS} space-y-4`}>
        <h3 className="font-display text-lg text-[#F5F3EE]">Brand &amp; Hero Section</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Website Brand Name</label>
            <input
              value={draft.brandName}
              onChange={(e) => onChange({ ...draft, brandName: e.target.value })}
              className={ADMIN_FIELD_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Hero Location Kicker</label>
            <input
              value={draft.hero.kicker}
              onChange={(e) =>
                onChange({ ...draft, hero: { ...draft.hero, kicker: e.target.value } })
              }
              className={ADMIN_FIELD_CLASS}
            />
          </div>
        </div>
        <div>
          <label className={ADMIN_LABEL_CLASS}>Homepage Heading</label>
          <input
            value={draft.hero.heading}
            onChange={(e) =>
              onChange({ ...draft, hero: { ...draft.hero, heading: e.target.value } })
            }
            className={ADMIN_FIELD_CLASS}
          />
        </div>
        <div>
          <label className={ADMIN_LABEL_CLASS}>Homepage Subtitle</label>
          <input
            value={draft.hero.subtitle}
            onChange={(e) =>
              onChange({ ...draft, hero: { ...draft.hero, subtitle: e.target.value } })
            }
            className={ADMIN_FIELD_CLASS}
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Primary Button Text</label>
            <input
              value={draft.hero.primaryCtaText}
              onChange={(e) =>
                onChange({
                  ...draft,
                  hero: { ...draft.hero, primaryCtaText: e.target.value },
                })
              }
              className={ADMIN_FIELD_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Secondary Button Text</label>
            <input
              value={draft.hero.secondaryCtaText}
              onChange={(e) =>
                onChange({
                  ...draft,
                  hero: { ...draft.hero, secondaryCtaText: e.target.value },
                })
              }
              className={ADMIN_FIELD_CLASS}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-4 items-center pt-2">
          <div className="md:col-span-4 aspect-[16/9] border border-white/15 overflow-hidden bg-[#050814]">
            <ResilientImage
              src={draft.hero.backgroundImage}
              alt="Hero background"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-8 space-y-2">
            <label className={ADMIN_LABEL_CLASS}>Hero Background Image</label>
            <select
              value={draft.hero.backgroundImage}
              onChange={(e) =>
                onChange({
                  ...draft,
                  hero: { ...draft.hero, backgroundImage: e.target.value },
                })
              }
              className={ADMIN_FIELD_CLASS}
            >
              {media.map((m) => (
                <option key={m.id} value={m.url}>
                  {m.title}
                </option>
              ))}
            </select>
            <input
              value={draft.hero.backgroundImage}
              onChange={(e) =>
                onChange({
                  ...draft,
                  hero: { ...draft.hero, backgroundImage: e.target.value },
                })
              }
              placeholder="Or enter image URL / uploaded path"
              className={ADMIN_FIELD_CLASS}
            />
          </div>
        </div>
      </div>

      {/* Highlights Stats */}
      <div className={`${ADMIN_CARD_CLASS} space-y-4`}>
        <h3 className="font-display text-lg text-[#F5F3EE]">
          Homepage Statistics Strip
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {draft.hero.stats.map((stat, idx) => (
            <div key={idx} className="p-3 bg-[#070C1B] border border-white/10 space-y-2">
              <input
                value={stat.value}
                onChange={(e) => {
                  const stats = draft.hero.stats.map((s, i) =>
                    i === idx ? { ...s, value: e.target.value } : s
                  );
                  onChange({ ...draft, hero: { ...draft.hero, stats } });
                }}
                placeholder="Value"
                className={ADMIN_FIELD_CLASS}
              />
              <input
                value={stat.label}
                onChange={(e) => {
                  const stats = draft.hero.stats.map((s, i) =>
                    i === idx ? { ...s, label: e.target.value } : s
                  );
                  onChange({ ...draft, hero: { ...draft.hero, stats } });
                }}
                placeholder="Label"
                className={ADMIN_FIELD_CLASS}
              />
              <input
                value={stat.detail}
                onChange={(e) => {
                  const stats = draft.hero.stats.map((s, i) =>
                    i === idx ? { ...s, detail: e.target.value } : s
                  );
                  onChange({ ...draft, hero: { ...draft.hero, stats } });
                }}
                placeholder="Subtitle"
                className={ADMIN_FIELD_CLASS}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Intro Section */}
      <div className={`${ADMIN_CARD_CLASS} space-y-4`}>
        <h3 className="font-display text-lg text-[#F5F3EE]">
          Quick Introduction Section
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Kicker</label>
            <input
              value={draft.intro.kicker}
              onChange={(e) =>
                onChange({ ...draft, intro: { ...draft.intro, kicker: e.target.value } })
              }
              className={ADMIN_FIELD_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Heading</label>
            <input
              value={draft.intro.heading}
              onChange={(e) =>
                onChange({ ...draft, intro: { ...draft.intro, heading: e.target.value } })
              }
              className={ADMIN_FIELD_CLASS}
            />
          </div>
        </div>
        <div>
          <label className={ADMIN_LABEL_CLASS}>Paragraph 1</label>
          <textarea
            rows={3}
            value={draft.intro.body1}
            onChange={(e) =>
              onChange({ ...draft, intro: { ...draft.intro, body1: e.target.value } })
            }
            className={ADMIN_FIELD_CLASS}
          />
        </div>
        <div>
          <label className={ADMIN_LABEL_CLASS}>Paragraph 2</label>
          <textarea
            rows={3}
            value={draft.intro.body2}
            onChange={(e) =>
              onChange({ ...draft, intro: { ...draft.intro, body2: e.target.value } })
            }
            className={ADMIN_FIELD_CLASS}
          />
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Link Text</label>
            <input
              value={draft.intro.ctaText}
              onChange={(e) =>
                onChange({ ...draft, intro: { ...draft.intro, ctaText: e.target.value } })
              }
              className={ADMIN_FIELD_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Introduction Image</label>
            <select
              value={draft.intro.image}
              onChange={(e) =>
                onChange({ ...draft, intro: { ...draft.intro, image: e.target.value } })
              }
              className={ADMIN_FIELD_CLASS}
            >
              {media.map((m) => (
                <option key={m.id} value={m.url}>
                  {m.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Closing CTA */}
      <div className={`${ADMIN_CARD_CLASS} space-y-4`}>
        <h3 className="font-display text-lg text-[#F5F3EE]">
          Closing Call-to-Action Banner
        </h3>
        <div>
          <label className={ADMIN_LABEL_CLASS}>Heading</label>
          <input
            value={draft.closingCta.heading}
            onChange={(e) =>
              onChange({
                ...draft,
                closingCta: { ...draft.closingCta, heading: e.target.value },
              })
            }
            className={ADMIN_FIELD_CLASS}
          />
        </div>
        <div>
          <label className={ADMIN_LABEL_CLASS}>Subtitle</label>
          <textarea
            rows={2}
            value={draft.closingCta.subtitle}
            onChange={(e) =>
              onChange({
                ...draft,
                closingCta: { ...draft.closingCta, subtitle: e.target.value },
              })
            }
            className={ADMIN_FIELD_CLASS}
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            value={draft.closingCta.primaryCtaText}
            onChange={(e) =>
              onChange({
                ...draft,
                closingCta: { ...draft.closingCta, primaryCtaText: e.target.value },
              })
            }
            className={ADMIN_FIELD_CLASS}
            placeholder="Primary Button"
          />
          <input
            value={draft.closingCta.secondaryCtaText}
            onChange={(e) =>
              onChange({
                ...draft,
                closingCta: { ...draft.closingCta, secondaryCtaText: e.target.value },
              })
            }
            className={ADMIN_FIELD_CLASS}
            placeholder="Secondary Button"
          />
        </div>
      </div>
    </div>
  );
}

export function AboutEditor({
  draft,
  media,
  onChange,
}: {
  draft: SiteCmsData;
  media: MediaAsset[];
  onChange: (next: SiteCmsData) => void;
}) {
  const a = draft.about;
  const set = <K extends keyof typeof a>(key: K, value: (typeof a)[K]) =>
    onChange({ ...draft, about: { ...a, [key]: value } });

  return (
    <div className="space-y-6">
      <div className={`${ADMIN_CARD_CLASS} space-y-4`}>
        <h3 className="font-display text-lg text-[#F5F3EE]">About Page Header &amp; History</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Kicker</label>
            <input value={a.kicker} onChange={(e) => set('kicker', e.target.value)} className={ADMIN_FIELD_CLASS} />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Page Heading</label>
            <input value={a.heading} onChange={(e) => set('heading', e.target.value)} className={ADMIN_FIELD_CLASS} />
          </div>
        </div>
        <div>
          <label className={ADMIN_LABEL_CLASS}>Header Subtitle</label>
          <textarea rows={2} value={a.subtitle} onChange={(e) => set('subtitle', e.target.value)} className={ADMIN_FIELD_CLASS} />
        </div>
        <div>
          <label className={ADMIN_LABEL_CLASS}>History Title</label>
          <input value={a.historyTitle} onChange={(e) => set('historyTitle', e.target.value)} className={ADMIN_FIELD_CLASS} />
        </div>
        <div>
          <label className={ADMIN_LABEL_CLASS}>History Lead Paragraph</label>
          <textarea rows={4} value={a.historyLead} onChange={(e) => set('historyLead', e.target.value)} className={ADMIN_FIELD_CLASS} />
        </div>
        <div>
          <label className={ADMIN_LABEL_CLASS}>History Second Paragraph</label>
          <textarea rows={3} value={a.historyBody2} onChange={(e) => set('historyBody2', e.target.value)} className={ADMIN_FIELD_CLASS} />
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Banner Image</label>
            <select value={a.bannerImage} onChange={(e) => set('bannerImage', e.target.value)} className={ADMIN_FIELD_CLASS}>
              {media.map((m) => (
                <option key={m.id} value={m.url}>{m.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>History Side Image</label>
            <select value={a.sideImage} onChange={(e) => set('sideImage', e.target.value)} className={ADMIN_FIELD_CLASS}>
              {media.map((m) => (
                <option key={m.id} value={m.url}>{m.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Innovation Image</label>
            <select value={a.innovationImage} onChange={(e) => set('innovationImage', e.target.value)} className={ADMIN_FIELD_CLASS}>
              {media.map((m) => (
                <option key={m.id} value={m.url}>{m.title}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className={`${ADMIN_CARD_CLASS} space-y-3`}>
          <h3 className="font-display text-lg text-[#F5F3EE]">Mission</h3>
          <input value={a.missionTitle} onChange={(e) => set('missionTitle', e.target.value)} className={ADMIN_FIELD_CLASS} />
          <textarea rows={4} value={a.missionText} onChange={(e) => set('missionText', e.target.value)} className={ADMIN_FIELD_CLASS} />
        </div>
        <div className={`${ADMIN_CARD_CLASS} space-y-3`}>
          <h3 className="font-display text-lg text-[#F5F3EE]">Vision</h3>
          <input value={a.visionTitle} onChange={(e) => set('visionTitle', e.target.value)} className={ADMIN_FIELD_CLASS} />
          <textarea rows={4} value={a.visionText} onChange={(e) => set('visionText', e.target.value)} className={ADMIN_FIELD_CLASS} />
        </div>
      </div>

      <div className={`${ADMIN_CARD_CLASS} space-y-4`}>
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg text-[#F5F3EE]">Timeline Milestones</h3>
          <button
            type="button"
            onClick={() =>
              set('timeline', [
                ...a.timeline,
                { year: 'New Era', title: 'Milestone Title', description: 'Describe this milestone.' },
              ])
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs text-[#EBD07A] border border-[#D4AF37]/40 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Milestone
          </button>
        </div>
        <div className="space-y-3">
          {a.timeline.map((item, idx) => (
            <div key={idx} className="p-4 bg-[#070C1B] border border-white/10 space-y-2">
              <div className="grid sm:grid-cols-12 gap-3">
                <input
                  value={item.year}
                  onChange={(e) => {
                    const timeline = a.timeline.map((t, i) =>
                      i === idx ? { ...t, year: e.target.value } : t
                    );
                    set('timeline', timeline);
                  }}
                  className={`${ADMIN_FIELD_CLASS} sm:col-span-3`}
                  placeholder="Year"
                />
                <input
                  value={item.title}
                  onChange={(e) => {
                    const timeline = a.timeline.map((t, i) =>
                      i === idx ? { ...t, title: e.target.value } : t
                    );
                    set('timeline', timeline);
                  }}
                  className={`${ADMIN_FIELD_CLASS} sm:col-span-8`}
                  placeholder="Title"
                />
                <button
                  type="button"
                  onClick={() => set('timeline', a.timeline.filter((_, i) => i !== idx))}
                  className="sm:col-span-1 inline-flex items-center justify-center text-[#E08A92] hover:text-[#FFB3BA] cursor-pointer"
                  aria-label="Remove milestone"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <textarea
                rows={2}
                value={item.description}
                onChange={(e) => {
                  const timeline = a.timeline.map((t, i) =>
                    i === idx ? { ...t, description: e.target.value } : t
                  );
                  set('timeline', timeline);
                }}
                className={ADMIN_FIELD_CLASS}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AttractionsEditor({
  draft,
  media,
  onChange,
}: {
  draft: SiteCmsData;
  media: MediaAsset[];
  onChange: (next: SiteCmsData) => void;
}) {
  const updateItem = (id: string, patch: Partial<AttractionItem>) => {
    onChange({
      ...draft,
      attractions: draft.attractions.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    });
  };

  const addAttraction = () => {
    const nextIdx = String(draft.attractions.length + 1).padStart(2, '0');
    const newItem: AttractionItem = {
      id: `attraction-${Date.now()}`,
      index: nextIdx,
      title: 'New Exhibition Hall',
      subtitle: 'Curated Scientific Experience',
      category: 'Science Galleries',
      shortDescription: 'Describe this experience briefly.',
      fullDescription: 'Add the full curatorial overview for visitors.',
      highlights: ['Hands-on educational exhibits'],
      experienceDuration: 'Approx. 45 min',
      audience: 'All ages',
      image: media[0]?.url,
      featured: false,
    };
    onChange({ ...draft, attractions: [...draft.attractions, newItem] });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-[#A7B0C4]">
          Manage all {draft.attractions.length} attractions, images, highlights, and homepage featured placement.
        </p>
        <button
          type="button"
          onClick={addAttraction}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#060811] bg-gradient-to-r from-[#C89F2D] via-[#EBD07A] to-[#C89F2D] cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" /> Add Attraction
        </button>
      </div>

      <div className="space-y-5">
        {draft.attractions.map((item) => (
          <div key={item.id} className={`${ADMIN_CARD_CLASS} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#EBD07A]">{item.index}.</span>
                <h3 className="font-display text-lg text-[#F5F3EE]">{item.title}</h3>
              </div>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-2 text-xs text-[#C8CFE0] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(item.featured)}
                    onChange={(e) => updateItem(item.id, { featured: e.target.checked })}
                    className="accent-[#D4AF37]"
                  />
                  Featured on Home
                </label>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...draft,
                      attractions: draft.attractions.filter((a) => a.id !== item.id),
                    })
                  }
                  className="text-xs text-[#E08A92] hover:text-[#FFB3BA] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className={ADMIN_LABEL_CLASS}>Title</label>
                <input value={item.title} onChange={(e) => updateItem(item.id, { title: e.target.value })} className={ADMIN_FIELD_CLASS} />
              </div>
              <div>
                <label className={ADMIN_LABEL_CLASS}>Subtitle</label>
                <input value={item.subtitle} onChange={(e) => updateItem(item.id, { subtitle: e.target.value })} className={ADMIN_FIELD_CLASS} />
              </div>
              <div>
                <label className={ADMIN_LABEL_CLASS}>Category</label>
                <select
                  value={item.category}
                  onChange={(e) =>
                    updateItem(item.id, {
                      category: e.target.value as AttractionItem['category'],
                    })
                  }
                  className={ADMIN_FIELD_CLASS}
                >
                  <option value="Space & Cinema">Space &amp; Cinema</option>
                  <option value="Science Galleries">Science Galleries</option>
                  <option value="Natural History">Natural History</option>
                  <option value="Outdoor & Interactive">Outdoor &amp; Interactive</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className={ADMIN_LABEL_CLASS}>Short Description</label>
                <textarea rows={2} value={item.shortDescription} onChange={(e) => updateItem(item.id, { shortDescription: e.target.value })} className={ADMIN_FIELD_CLASS} />
              </div>
              <div>
                <label className={ADMIN_LABEL_CLASS}>Full Description (Detail Modal)</label>
                <textarea rows={2} value={item.fullDescription} onChange={(e) => updateItem(item.id, { fullDescription: e.target.value })} className={ADMIN_FIELD_CLASS} />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className={ADMIN_LABEL_CLASS}>Image Selection</label>
                <select
                  value={item.image ?? ''}
                  onChange={(e) =>
                    updateItem(item.id, { image: e.target.value || undefined })
                  }
                  className={ADMIN_FIELD_CLASS}
                >
                  <option value="">Use Geometric Exhibit Plate</option>
                  {media.map((m) => (
                    <option key={m.id} value={m.url}>{m.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={ADMIN_LABEL_CLASS}>Duration</label>
                <input value={item.experienceDuration} onChange={(e) => updateItem(item.id, { experienceDuration: e.target.value })} className={ADMIN_FIELD_CLASS} />
              </div>
              <div>
                <label className={ADMIN_LABEL_CLASS}>Audience</label>
                <input value={item.audience} onChange={(e) => updateItem(item.id, { audience: e.target.value })} className={ADMIN_FIELD_CLASS} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GalleryEditor({
  draft,
  media,
  onChange,
}: {
  draft: SiteCmsData;
  media: MediaAsset[];
  onChange: (next: SiteCmsData) => void;
}) {
  const updatePhoto = (id: string, patch: Partial<GalleryPhoto>) => {
    onChange({
      ...draft,
      gallery: draft.gallery.map((g) => (g.id === id ? { ...g, ...patch } : g)),
    });
  };

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= draft.gallery.length) return;
    const gallery = [...draft.gallery];
    const [item] = gallery.splice(index, 1);
    gallery.splice(target, 0, item);
    onChange({ ...draft, gallery });
  };

  const addPhoto = () => {
    const num = String(draft.gallery.length + 1).padStart(2, '0');
    onChange({
      ...draft,
      gallery: [
        ...draft.gallery,
        {
          id: `gal-${Date.now()}`,
          figure: `Fig. ${num}`,
          title: 'New Gallery Photograph',
          category: 'Exhibitions',
          caption: 'Describe this gallery scene.',
          locationNote: 'Science City Kolkata',
          image: media[0]?.url ?? '',
        },
      ],
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-[#A7B0C4]">
          Curate gallery photographs, order, captions, and categories.
        </p>
        <button
          type="button"
          onClick={addPhoto}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#060811] bg-gradient-to-r from-[#C89F2D] via-[#EBD07A] to-[#C89F2D] cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" /> Add Gallery Photo
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {draft.gallery.map((photo, idx) => (
          <div key={photo.id} className={`${ADMIN_CARD_CLASS} space-y-3`}>
            <div className="relative aspect-[16/9] overflow-hidden border border-white/10 bg-[#050814]">
              <ResilientImage
                src={photo.image}
                alt={photo.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <input
                value={photo.figure}
                onChange={(e) => updatePhoto(photo.id, { figure: e.target.value })}
                className={ADMIN_FIELD_CLASS}
                placeholder="Fig. 01"
              />
              <select
                value={photo.category}
                onChange={(e) =>
                  updatePhoto(photo.id, {
                    category: e.target.value as GalleryPhoto['category'],
                  })
                }
                className={`${ADMIN_FIELD_CLASS} col-span-2`}
              >
                <option value="Architecture">Architecture</option>
                <option value="Space & Astronomy">Space &amp; Astronomy</option>
                <option value="Exhibitions">Exhibitions</option>
                <option value="Prehistoric Models">Prehistoric Models</option>
                <option value="Innovation & Park">Innovation &amp; Park</option>
              </select>
            </div>

            <input
              value={photo.title}
              onChange={(e) => updatePhoto(photo.id, { title: e.target.value })}
              className={ADMIN_FIELD_CLASS}
              placeholder="Photo title"
            />

            <select
              value={photo.image}
              onChange={(e) => updatePhoto(photo.id, { image: e.target.value })}
              className={ADMIN_FIELD_CLASS}
            >
              {media.map((m) => (
                <option key={m.id} value={m.url}>
                  Use: {m.title}
                </option>
              ))}
            </select>

            <textarea
              rows={2}
              value={photo.caption}
              onChange={(e) => updatePhoto(photo.id, { caption: e.target.value })}
              className={ADMIN_FIELD_CLASS}
              placeholder="Caption"
            />

            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => move(idx, -1)}
                  disabled={idx === 0}
                  className="p-1.5 border border-white/15 disabled:opacity-30 cursor-pointer"
                  aria-label="Move photo up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => move(idx, 1)}
                  disabled={idx === draft.gallery.length - 1}
                  className="p-1.5 border border-white/15 disabled:opacity-30 cursor-pointer"
                  aria-label="Move photo down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...draft,
                    gallery: draft.gallery.filter((g) => g.id !== photo.id),
                  })
                }
                className="text-xs text-[#E08A92] hover:text-[#FFB3BA] inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContactAndVisitorEditor({
  draft,
  onChange,
}: {
  draft: SiteCmsData;
  onChange: (next: SiteCmsData) => void;
}) {
  const v = draft.visitorInfo;
  const c = draft.contact;

  return (
    <div className="space-y-6">
      <div className={`${ADMIN_CARD_CLASS} space-y-4`}>
        <h3 className="font-display text-lg text-[#F5F3EE]">
          Contact Details, WhatsApp &amp; Google Maps Link
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Contact Phone Number</label>
            <input
              value={v.samplePhone}
              onChange={(e) =>
                onChange({ ...draft, visitorInfo: { ...v, samplePhone: e.target.value } })
              }
              className={ADMIN_FIELD_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>WhatsApp Number</label>
            <input
              value={v.whatsappNumber}
              onChange={(e) =>
                onChange({ ...draft, visitorInfo: { ...v, whatsappNumber: e.target.value } })
              }
              className={ADMIN_FIELD_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Email Address</label>
            <input
              value={v.sampleEmail}
              onChange={(e) =>
                onChange({ ...draft, visitorInfo: { ...v, sampleEmail: e.target.value } })
              }
              className={ADMIN_FIELD_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Google Maps Link</label>
            <input
              value={v.mapsUrl}
              onChange={(e) =>
                onChange({ ...draft, visitorInfo: { ...v, mapsUrl: e.target.value } })
              }
              className={ADMIN_FIELD_CLASS}
            />
          </div>
        </div>
        <div>
          <label className={ADMIN_LABEL_CLASS}>Full Street Address</label>
          <input
            value={v.fullAddress}
            onChange={(e) =>
              onChange({ ...draft, visitorInfo: { ...v, fullAddress: e.target.value } })
            }
            className={ADMIN_FIELD_CLASS}
          />
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <input
            value={v.city}
            onChange={(e) => onChange({ ...draft, visitorInfo: { ...v, city: e.target.value } })}
            className={ADMIN_FIELD_CLASS}
            placeholder="City"
          />
          <input
            value={v.state}
            onChange={(e) => onChange({ ...draft, visitorInfo: { ...v, state: e.target.value } })}
            className={ADMIN_FIELD_CLASS}
            placeholder="State"
          />
          <input
            value={v.country}
            onChange={(e) => onChange({ ...draft, visitorInfo: { ...v, country: e.target.value } })}
            className={ADMIN_FIELD_CLASS}
            placeholder="Country"
          />
        </div>
      </div>

      <div className={`${ADMIN_CARD_CLASS} space-y-4`}>
        <h3 className="font-display text-lg text-[#F5F3EE]">
          Social Media Accounts &amp; Footer Content
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Website URL</label>
            <input
              value={c.socialLinks.website}
              onChange={(e) =>
                onChange({
                  ...draft,
                  contact: {
                    ...c,
                    socialLinks: { ...c.socialLinks, website: e.target.value },
                  },
                })
              }
              placeholder="https://"
              className={ADMIN_FIELD_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Instagram URL</label>
            <input
              value={c.socialLinks.instagram}
              onChange={(e) =>
                onChange({
                  ...draft,
                  contact: {
                    ...c,
                    socialLinks: { ...c.socialLinks, instagram: e.target.value },
                  },
                })
              }
              placeholder="https://instagram.com/..."
              className={ADMIN_FIELD_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>YouTube URL</label>
            <input
              value={c.socialLinks.youtube}
              onChange={(e) =>
                onChange({
                  ...draft,
                  contact: {
                    ...c,
                    socialLinks: { ...c.socialLinks, youtube: e.target.value },
                  },
                })
              }
              placeholder="https://youtube.com/..."
              className={ADMIN_FIELD_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Share / Facebook URL</label>
            <input
              value={c.socialLinks.share}
              onChange={(e) =>
                onChange({
                  ...draft,
                  contact: {
                    ...c,
                    socialLinks: { ...c.socialLinks, share: e.target.value },
                  },
                })
              }
              placeholder="https://"
              className={ADMIN_FIELD_CLASS}
            />
          </div>
        </div>
        <div>
          <label className={ADMIN_LABEL_CLASS}>Footer Tagline</label>
          <textarea
            rows={2}
            value={c.footerTagline}
            onChange={(e) =>
              onChange({ ...draft, contact: { ...c, footerTagline: e.target.value } })
            }
            className={ADMIN_FIELD_CLASS}
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Copyright Line</label>
            <input
              value={c.copyrightText}
              onChange={(e) =>
                onChange({ ...draft, contact: { ...c, copyrightText: e.target.value } })
              }
              className={ADMIN_FIELD_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Footer Disclaimer Note</label>
            <input
              value={c.footerNote}
              onChange={(e) =>
                onChange({ ...draft, contact: { ...c, footerNote: e.target.value } })
              }
              className={ADMIN_FIELD_CLASS}
            />
          </div>
        </div>
      </div>

      {/* Opening Hours & Ticket Tiers */}
      <div className={`${ADMIN_CARD_CLASS} space-y-4`}>
        <h3 className="font-display text-lg text-[#F5F3EE]">
          Visitor Schedule &amp; Ticket Tiers
        </h3>
        <div>
          <label className={ADMIN_LABEL_CLASS}>Hours Verification Notice</label>
          <input
            value={v.hoursNotice}
            onChange={(e) =>
              onChange({ ...draft, visitorInfo: { ...v, hoursNotice: e.target.value } })
            }
            className={ADMIN_FIELD_CLASS}
          />
        </div>
        <div className="space-y-2">
          {v.hours.map((row, idx) => (
            <div key={idx} className="grid sm:grid-cols-12 gap-2">
              <input
                value={row.day}
                onChange={(e) => {
                  const hours = v.hours.map((h, i) =>
                    i === idx ? { ...h, day: e.target.value } : h
                  );
                  onChange({ ...draft, visitorInfo: { ...v, hours } });
                }}
                className={`${ADMIN_FIELD_CLASS} sm:col-span-4`}
              />
              <input
                value={row.hours}
                onChange={(e) => {
                  const hours = v.hours.map((h, i) =>
                    i === idx ? { ...h, hours: e.target.value } : h
                  );
                  onChange({ ...draft, visitorInfo: { ...v, hours } });
                }}
                className={`${ADMIN_FIELD_CLASS} sm:col-span-6`}
              />
              <input
                value={row.status}
                onChange={(e) => {
                  const hours = v.hours.map((h, i) =>
                    i === idx ? { ...h, status: e.target.value } : h
                  );
                  onChange({ ...draft, visitorInfo: { ...v, hours } });
                }}
                className={`${ADMIN_FIELD_CLASS} sm:col-span-2`}
              />
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-white/10 space-y-3">
          <p className="text-xs font-mono text-[#EBD07A]">Ticket Options</p>
          {v.ticketOptions.map((opt, idx) => (
            <div key={opt.id} className="grid sm:grid-cols-12 gap-2">
              <input
                value={opt.label}
                onChange={(e) => {
                  const ticketOptions = v.ticketOptions.map((t, i) =>
                    i === idx ? { ...t, label: e.target.value } : t
                  );
                  onChange({ ...draft, visitorInfo: { ...v, ticketOptions } });
                }}
                className={`${ADMIN_FIELD_CLASS} sm:col-span-4`}
              />
              <input
                value={opt.description}
                onChange={(e) => {
                  const ticketOptions = v.ticketOptions.map((t, i) =>
                    i === idx ? { ...t, description: e.target.value } : t
                  );
                  onChange({ ...draft, visitorInfo: { ...v, ticketOptions } });
                }}
                className={`${ADMIN_FIELD_CLASS} sm:col-span-6`}
              />
              <input
                type="number"
                min={0}
                value={opt.samplePriceInr}
                onChange={(e) => {
                  const ticketOptions = v.ticketOptions.map((t, i) =>
                    i === idx ? { ...t, samplePriceInr: Number(e.target.value) || 0 } : t
                  );
                  onChange({ ...draft, visitorInfo: { ...v, ticketOptions } });
                }}
                className={`${ADMIN_FIELD_CLASS} sm:col-span-2`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Manager */}
      <div className={`${ADMIN_CARD_CLASS} space-y-4`}>
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg text-[#F5F3EE]">FAQ Section Editor</h3>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...draft,
                faqs: [
                  ...draft.faqs,
                  {
                    id: `faq-${Date.now()}`,
                    question: 'New Visitor Question',
                    answer: 'Write the answer here.',
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs text-[#EBD07A] border border-[#D4AF37]/40 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add FAQ
          </button>
        </div>

        <div className="space-y-3">
          {draft.faqs.map((faq) => (
            <div key={faq.id} className="p-4 bg-[#070C1B] border border-white/10 space-y-2">
              <div className="flex gap-2">
                <input
                  value={faq.question}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      faqs: draft.faqs.map((f) =>
                        f.id === faq.id ? { ...f, question: e.target.value } : f
                      ),
                    })
                  }
                  className={ADMIN_FIELD_CLASS}
                />
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...draft,
                      faqs: draft.faqs.filter((f) => f.id !== faq.id),
                    })
                  }
                  className="px-3 text-[#E08A92] hover:text-[#FFB3BA] cursor-pointer"
                  aria-label="Delete FAQ"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    faqs: draft.faqs.map((f) =>
                      f.id === faq.id ? { ...f, answer: e.target.value } : f
                    ),
                  })
                }
                className={ADMIN_FIELD_CLASS}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SeoEditor({
  draft,
  onChange,
}: {
  draft: SiteCmsData;
  onChange: (next: SiteCmsData) => void;
}) {
  const seo = draft.seo;
  const set = <K extends keyof typeof seo>(key: K, value: (typeof seo)[K]) =>
    onChange({ ...draft, seo: { ...seo, [key]: value } });

  return (
    <div className="space-y-6">
      <div className={`${ADMIN_CARD_CLASS} space-y-4`}>
        <h3 className="font-display text-lg text-[#F5F3EE]">
          SEO &amp; Social Share Metadata
        </h3>
        <div>
          <label className={ADMIN_LABEL_CLASS}>
            Site Title ({seo.siteTitle.length} / 60 recommended)
          </label>
          <input value={seo.siteTitle} onChange={(e) => set('siteTitle', e.target.value)} className={ADMIN_FIELD_CLASS} />
        </div>
        <div>
          <label className={ADMIN_LABEL_CLASS}>
            Meta Description ({seo.metaDescription.length} / 160 recommended)
          </label>
          <textarea rows={3} value={seo.metaDescription} onChange={(e) => set('metaDescription', e.target.value)} className={ADMIN_FIELD_CLASS} />
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>OpenGraph Social Title</label>
            <input value={seo.ogTitle} onChange={(e) => set('ogTitle', e.target.value)} className={ADMIN_FIELD_CLASS} />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>Keywords</label>
            <input value={seo.keywords} onChange={(e) => set('keywords', e.target.value)} className={ADMIN_FIELD_CLASS} />
          </div>
        </div>
        <div>
          <label className={ADMIN_LABEL_CLASS}>OpenGraph Social Description</label>
          <textarea rows={2} value={seo.ogDescription} onChange={(e) => set('ogDescription', e.target.value)} className={ADMIN_FIELD_CLASS} />
        </div>
      </div>

      {/* Search Snippet Preview */}
      <div className={`${ADMIN_CARD_CLASS} space-y-2`}>
        <p className="text-xs font-mono text-[#EBD07A]">Search Result Preview</p>
        <div className="p-5 bg-[#050814] border border-white/10 max-w-2xl space-y-1">
          <p className="text-xs text-[#8E98B0]">sciencecitykolkata.org</p>
          <p className="text-lg text-[#93B4FF] font-medium">{seo.siteTitle}</p>
          <p className="text-sm text-[#B7C0D4] leading-relaxed">{seo.metaDescription}</p>
        </div>
      </div>
    </div>
  );
}
