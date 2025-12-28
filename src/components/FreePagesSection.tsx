import { useState, useEffect } from 'react';
import { Plus, Trash2, Calendar, Palette } from 'lucide-react';

interface FreePage {
  id: string;
  date: string;
  mood?: string;
  content: string;
}

export function FreePagesSection() {
  const [pages, setPages] = useState<FreePage[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newPage, setNewPage] = useState<Partial<FreePage>>({
    date: new Date().toISOString().split('T')[0],
    mood: 'neutral',
    content: '',
  });

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      const saved = localStorage.getItem(`${currentUser}_freePages`);
      if (saved) {
        setPages(JSON.parse(saved));
      }
    }
  }, []);

  const savePages = (updatedPages: FreePage[]) => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      setPages(updatedPages);
      localStorage.setItem(`${currentUser}_freePages`, JSON.stringify(updatedPages));
      localStorage.setItem(`${currentUser}_lastSaved`, new Date().toISOString());
    }
  };

  const handleAdd = () => {
    if (!newPage.content || !newPage.content.trim()) {
      alert('Write something first!');
      return;
    }

    const page: FreePage = {
      id: Date.now().toString(),
      date: newPage.date || new Date().toISOString().split('T')[0],
      mood: newPage.mood,
      content: newPage.content,
    };

    savePages([page, ...pages]); // Add new entries at the top
    setNewPage({
      date: new Date().toISOString().split('T')[0],
      mood: 'neutral',
      content: '',
    });
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this page?')) {
      savePages(pages.filter(p => p.id !== id));
    }
  };

  const moodEmojis = {
    happy: '😊',
    sad: '😢',
    excited: '🎉',
    calm: '😌',
    anxious: '😰',
    grateful: '🙏',
    confused: '😕',
    neutral: '📝',
  };

  const moodColors = {
    happy: 'border-yellow-300 bg-yellow-50',
    sad: 'border-blue-300 bg-blue-50',
    excited: 'border-orange-300 bg-orange-50',
    calm: 'border-green-300 bg-green-50',
    anxious: 'border-red-300 bg-red-50',
    grateful: 'border-purple-300 bg-purple-50',
    confused: 'border-gray-300 bg-gray-50',
    neutral: 'border-pink-200 bg-pink-50',
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl text-pink-900 dark:text-pink-200 mb-2">✍️ Free Pages</h2>
        <p className="text-pink-700 dark:text-pink-400 italic">No structure—just your soul speaking...</p>
      </div>

      <div className="bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30 rounded-lg p-5 border border-pink-300 dark:border-pink-700">
        <p className="text-pink-900 dark:text-pink-200 text-center">
          💭 Random thoughts • Screenshots of moments • Doodle descriptions<br />
          Letters you'll never send • Days you want to remember forever
        </p>
      </div>

      {/* Add Button */}
      <button
        onClick={() => setIsAdding(!isAdding)}
        className="w-full bg-gradient-to-r from-pink-400 to-purple-500 text-white py-3 rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Create New Page
      </button>

      {/* Add Form */}
      {isAdding && (
        <div className="bg-white dark:bg-gray-800 border-2 border-pink-300 dark:border-pink-700 rounded-lg p-6 space-y-4 shadow-lg">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-pink-900 dark:text-pink-200 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Date
              </label>
              <input
                type="date"
                value={newPage.date}
                onChange={(e) => setNewPage({ ...newPage, date: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900"
              />
            </div>

            <div>
              <label className="block text-pink-900 dark:text-pink-200 mb-2 flex items-center gap-2">
                <Palette className="w-4 h-4" />
                Mood / Vibe
              </label>
              <select
                value={newPage.mood}
                onChange={(e) => setNewPage({ ...newPage, mood: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900"
              >
                {Object.entries(moodEmojis).map(([mood, emoji]) => (
                  <option key={mood} value={mood}>
                    {emoji} {mood.charAt(0).toUpperCase() + mood.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-pink-900 dark:text-pink-200 mb-2">What's on your mind?</label>
            <textarea
              value={newPage.content}
              onChange={(e) => setNewPage({ ...newPage, content: e.target.value })}
              placeholder="Write freely... no judgment, no rules. This is your space."
              rows={10}
              className="w-full px-4 py-3 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none font-mono"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleAdd}
              className="flex-1 bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition-all"
            >
              Save Page
            </button>
            <button
              onClick={() => setIsAdding(false)}
              className="flex-1 bg-pink-200 dark:bg-gray-700 text-pink-900 dark:text-pink-200 py-2 rounded-lg hover:bg-pink-300 dark:hover:bg-gray-600 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Pages List */}
      <div className="space-y-4">
        {pages.length === 0 ? (
          <div className="text-center py-12 text-pink-600 dark:text-pink-400">
            <p>Your free pages are waiting for you. Start writing... ✨</p>
          </div>
        ) : (
          pages.map(page => (
            <div
              key={page.id}
              className={`border-2 rounded-lg p-5 hover:shadow-lg transition-all ${
                page.mood ? moodColors[page.mood as keyof typeof moodColors] : moodColors.neutral
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                  {page.mood && (
                    <span className="text-2xl">{moodEmojis[page.mood as keyof typeof moodEmojis]}</span>
                  )}
                  <span className="text-sm text-pink-700 dark:text-pink-300">
                    {new Date(page.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <button
                  onClick={() => handleDelete(page.id)}
                  className="text-pink-500 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="whitespace-pre-wrap text-pink-900 dark:text-pink-100 leading-relaxed">
                {page.content}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="text-center p-4 bg-gradient-to-r from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20 rounded-lg border border-pink-200 dark:border-pink-700">
        <p className="text-pink-800 dark:text-pink-300 italic text-sm">
          ✨ Don't worry about grammar—this diary is for your soul, not perfection
        </p>
      </div>
    </div>
  );
}