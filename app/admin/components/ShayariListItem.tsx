'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Edit2, X, Check } from 'lucide-react';
import DeleteButton from './DeleteButton';

type Shayari = {
  id: string;
  content: string;
  translation: string | null;
  author: string;
};

export default function ShayariListItem({ shayari }: { shayari: Shayari }) {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(shayari.content);
  const [translation, setTranslation] = useState(shayari.translation || '');
  const [author, setAuthor] = useState(shayari.author);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleUpdate = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/shayari/${shayari.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, translation, author }),
      });
      if (res.ok) {
        setIsEditing(false);
        router.refresh();
      } else {
        alert('Failed to update shayari');
      }
    } catch (error) {
      alert('Error updating shayari');
    } finally {
      setLoading(false);
    }
  };

  if (isEditing) {
    return (
      <div className="p-6 bg-blue-50/50 flex flex-col gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Hindi Content</label>
          <textarea 
            required 
            value={content} 
            onChange={(e) => setContent(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            rows={3}
            dir="auto"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Translation (Optional)</label>
          <textarea 
            value={translation} 
            onChange={(e) => setTranslation(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            rows={2}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Author</label>
          <input 
            type="text" 
            required 
            value={author} 
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>
        <div className="flex gap-2 justify-end mt-2">
          <button 
            onClick={() => {
              setIsEditing(false);
              setContent(shayari.content);
              setTranslation(shayari.translation || '');
              setAuthor(shayari.author);
            }} 
            className="flex items-center gap-1 px-3 py-2 text-sm text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <X size={16} /> Cancel
          </button>
          <button 
            onClick={handleUpdate} 
            disabled={loading}
            className="flex items-center gap-1 px-3 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50"
          >
            <Check size={16} /> {loading ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 hover:bg-gray-50 transition-colors flex gap-4 items-start justify-between group">
      <div className="flex-1 space-y-2">
        <p className="text-gray-900 font-medium whitespace-pre-wrap leading-relaxed">
          {shayari.content}
        </p>
        {shayari.translation && (
          <p className="text-gray-600 text-sm italic">"{shayari.translation}"</p>
        )}
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
          — {shayari.author}
        </p>
      </div>
      <div className="flex gap-2 items-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
        <button 
          onClick={() => setIsEditing(true)}
          className="text-blue-500 hover:text-blue-700 p-2 rounded-full hover:bg-blue-50 transition-colors"
          title="Edit Shayari"
        >
          <Edit2 size={20} />
        </button>
        <DeleteButton id={shayari.id} />
      </div>
    </div>
  );
}