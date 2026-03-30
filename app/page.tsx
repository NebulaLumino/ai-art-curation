'use client';

import { useState } from 'react';

const ACCENT = 'from-lime-500 to-lime-700';
const BG = 'bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900';
const ACCENT_TEXT = 'text-lime-400';
const ACCENT_BORDER = 'border-lime-500/30';
const ACCENT_BG = 'bg-lime-500/10';

interface FormState {
  spaceType: string;
  wallDimensions: string;
  existingArt: string;
  style: string;
  budget: string;
}

export default function ArtCurationPage() {
  const [form, setForm] = useState<FormState>({ spaceType: '', wallDimensions: '', existingArt: '', style: '', budget: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are a professional art curator and wall display specialist. Generate an art curation and wall display plan based on:

**Space Type:** ${form.spaceType || 'Not specified'}
**Wall Dimensions:** ${form.wallDimensions || 'Not specified'}
**Existing Art Collection:** ${form.existingArt || 'Not specified'}
**Preferred Art Style:** ${form.style || 'Not specified'}
**Budget for New Art:** ${form.budget || 'Not specified'}

Please provide:
1. Gallery wall layout and arrangement strategy
2. Mixing existing art with new recommendations
3. Frame and matting suggestions (matching vs. eclectic)
4. Scale and proportion guidance (how big should pieces be?)
5. Spacing and hanging height recommendations
6. Lighting plan for artwork (direction, temperature, fixtures)
7. Art style recommendations that complement the space
8. Where to find affordable art (prints, emerging artists, etc.)
9. Budget vs. investment piece breakdown
10. Rotation and curation strategy for future changes
11. Common gallery wall mistakes to avoid

Format with clear markdown sections and layout guidance.`,
        }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      setOutput(data.result || 'No output generated.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <div className={`min-h-screen ${BG} text-gray-100`}>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className={`inline-block p-3 rounded-2xl ${ACCENT_BG} border ${ACCENT_BORDER} mb-4`}>
            <svg className={`w-10 h-10 ${ACCENT_TEXT}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Art Curation &amp; Wall Display</h1>
          <p className="text-gray-400 text-sm">Gallery walls, art placement, and collection curation</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className={`rounded-xl p-6 ${ACCENT_BG} border ${ACCENT_BORDER} space-y-4`}>
            <h2 className={`font-semibold ${ACCENT_TEXT} text-sm uppercase tracking-wider`}>Space &amp; Collection Details</h2>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Space Type</label>
              <select value={form.spaceType} onChange={update('spaceType')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-lime-500/60">
                <option value="">Select space...</option>
                {['Living Room', 'Bedroom', 'Hallway', 'Staircase', 'Home Office', 'Dining Room', 'Bathroom', 'Large Open Wall', 'Multiple Walls'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Wall Dimensions (for main display wall)</label>
              <input value={form.wallDimensions} onChange={update('wallDimensions')} placeholder="e.g., 12 ft wide x 8 ft tall, or 10x10 ft accent wall" className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-lime-500/60 placeholder-gray-600" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Existing Art Collection</label>
              <textarea value={form.existingArt} onChange={update('existingArt')} rows={3} placeholder="e.g., 3 large abstract prints, 2 black and white photos, 1 vintage map, some small ceramics... or 'Starting from scratch'" className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-lime-500/60 placeholder-gray-600 resize-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Preferred Art Style</label>
              <select value={form.style} onChange={update('style')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-lime-500/60">
                <option value="">Select style...</option>
                {['Abstract/Contemporary', 'Photography (Black & White)', 'Photography (Color)', 'Illustrations/Line Art', 'Vintage/Antique Prints', 'Oil Paintings', 'Botanical/Natural', 'Maps/Atlases', 'Minimalist', 'Eclectic/Mixed'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Budget for New Art</label>
              <select value={form.budget} onChange={update('budget')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-lime-500/60">
                <option value="">Select budget...</option>
                {['Under $200', '$200-500', '$500-1,500', '$1,500-5,000', '$5,000+ (Investment Pieces)'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <button type="submit" disabled={loading} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${loading ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : `bg-gradient-to-r ${ACCENT} text-gray-900 hover:opacity-90 shadow-lg`}`}>
            {loading ? 'Curating Collection...' : 'Generate Art Curation Plan'}
          </button>

          {error && <div className="rounded-lg p-4 bg-red-900/20 border border-red-500/30 text-red-400 text-sm">{error}</div>}

          {output && (
            <div className="rounded-xl border border-gray-700 bg-gray-900/80 p-6">
              <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
