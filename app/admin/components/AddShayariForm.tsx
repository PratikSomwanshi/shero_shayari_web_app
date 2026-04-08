'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddShayariForm() {
  const [content, setContent] = useState('');
  const [translation, setTranslation] = useState('');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/shayari', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, translation, author }),
      });
      
      if (res.ok) {
        setContent('');
        setTranslation('');
        setAuthor('');
        router.refresh();
      } else {
        alert('Failed to add shayari');
      }
    } catch (error) {
      alert('Error adding shayari');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4 mb-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Add New Shayari</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Hindi Content (Use \n for new lines)</label>
        <textarea 
          required 
          value={content} 
          onChange={(e) => setContent(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 text-gray-900 focus:ring-2 focus:ring-black focus:border-black"
          rows={4}
          dir="auto"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Translation (Optional)</label>
        <textarea 
          value={translation} 
          onChange={(e) => setTranslation(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 text-gray-900 focus:ring-2 focus:ring-black focus:border-black"
          rows={2}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Author / Shayar Name</label>
        <input 
          type="text" 
          required 
          value={author} 
          onChange={(e) => setAuthor(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 text-gray-900 focus:ring-2 focus:ring-black focus:border-black"
        />
      </div>

      <button 
        type="submit" 
        disabled={loading}
        className="w-full bg-black text-white rounded-lg px-4 py-3 font-medium hover:bg-gray-800 disabled:opacity-50 transition-colors"
      >
        {loading ? 'Adding...' : 'Add Shayari'}
      </button>
    </form>
  );
}