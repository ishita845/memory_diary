import { useState, useEffect } from 'react';
import { Plus, Trash2, Heart, Clock, Eye } from 'lucide-react';

interface Show {
  id: string;
  name: string;
  genre: string;
  whenWatched: string;
  favoriteCharacter: string;
  favoriteScene: string;
  whyItMatters: string;
  mood: string;
  type: 'watched' | 'comfort' | 'towatch';
}

export function ShowsSection() {
  const [shows, setShows] = useState<Show[]>([]);
  const [activeType, setActiveType] = useState<'watched' | 'comfort' | 'towatch'>('watched');
  const [isAdding, setIsAdding] = useState(false);
  const [newShow, setNewShow] = useState<Partial<Show>>({
    type: 'watched',
    mood: 'comfort',
  });

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      const saved = localStorage.getItem(`${currentUser}_shows`);
      if (saved) {
        setShows(JSON.parse(saved));
      }
    }
  }, []);

  const saveShows = (updatedShows: Show[]) => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      setShows(updatedShows);
      localStorage.setItem(`${currentUser}_shows`, JSON.stringify(updatedShows));
      localStorage.setItem(`${currentUser}_lastSaved`, new Date().toISOString());
    }
  };

  const handleAdd = () => {
    if (!newShow.name) {
      alert('Please enter a show name!');
      return;
    }

    const show: Show = {
      id: Date.now().toString(),
      name: newShow.name || '',
      genre: newShow.genre || '',
      whenWatched: newShow.whenWatched || '',
      favoriteCharacter: newShow.favoriteCharacter || '',
      favoriteScene: newShow.favoriteScene || '',
      whyItMatters: newShow.whyItMatters || '',
      mood: newShow.mood || 'comfort',
      type: activeType,
    };

    saveShows([...shows, show]);
    setNewShow({ type: activeType, mood: 'comfort' });
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this show entry?')) {
      saveShows(shows.filter(s => s.id !== id));
    }
  };

  const moodColors = {
    comfort: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700',
    excitement: 'bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300 border-orange-300 dark:border-orange-700',
    sadness: 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-700',
    inspiration: 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 border-green-300 dark:border-green-700',
  };

  const filteredShows = shows.filter(s => s.type === activeType);

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl text-pink-900 dark:text-pink-200 mb-2">🎭 Shows & Dramas</h2>
        <p className="text-pink-700 dark:text-pink-400 italic">Stories that shaped your world...</p>
      </div>

      {/* Type Selector */}
      <div className="flex flex-wrap gap-2 justify-center">
        <button
          onClick={() => setActiveType('watched')}
          className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
            activeType === 'watched'
              ? 'bg-pink-500 text-white shadow-md'
              : 'bg-pink-100 dark:bg-gray-800 text-pink-900 dark:text-pink-200 hover:bg-pink-200 dark:hover:bg-gray-700'
          }`}
        >
          <Eye className="w-4 h-4" />
          Watched Shows
        </button>
        <button
          onClick={() => setActiveType('comfort')}
          className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
            activeType === 'comfort'
              ? 'bg-pink-500 text-white shadow-md'
              : 'bg-pink-100 dark:bg-gray-800 text-pink-900 dark:text-pink-200 hover:bg-pink-200 dark:hover:bg-gray-700'
          }`}
        >
          <Heart className="w-4 h-4" />
          Comfort Shows
        </button>
        <button
          onClick={() => setActiveType('towatch')}
          className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
            activeType === 'towatch'
              ? 'bg-pink-500 text-white shadow-md'
              : 'bg-pink-100 dark:bg-gray-800 text-pink-900 dark:text-pink-200 hover:bg-pink-200 dark:hover:bg-gray-700'
          }`}
        >
          <Clock className="w-4 h-4" />
          Want to Watch
        </button>
      </div>

      {/* Add Button */}
      <button
        onClick={() => setIsAdding(!isAdding)}
        className="w-full bg-gradient-to-r from-pink-400 to-purple-500 text-white py-3 rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Add New Show
      </button>

      {/* Add Form */}
      {isAdding && (
        <div className="bg-pink-50 dark:bg-pink-900/20 border border-pink-200 dark:border-pink-700 rounded-lg p-6 space-y-4">
          <input
            type="text"
            placeholder="Show name"
            value={newShow.name || ''}
            onChange={(e) => setNewShow({ ...newShow, name: e.target.value })}
            className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900"
          />

          {activeType === 'watched' && (
            <>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Genre"
                  value={newShow.genre || ''}
                  onChange={(e) => setNewShow({ ...newShow, genre: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900"
                />
                <input
                  type="text"
                  placeholder="When I watched it"
                  value={newShow.whenWatched || ''}
                  onChange={(e) => setNewShow({ ...newShow, whenWatched: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900"
                />
              </div>

              <input
                type="text"
                placeholder="Favorite character"
                value={newShow.favoriteCharacter || ''}
                onChange={(e) => setNewShow({ ...newShow, favoriteCharacter: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900"
              />

              <textarea
                placeholder="Favorite scene"
                value={newShow.favoriteScene || ''}
                onChange={(e) => setNewShow({ ...newShow, favoriteScene: e.target.value })}
                rows={2}
                className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none"
              />

              <textarea
                placeholder="Why it mattered to me"
                value={newShow.whyItMatters || ''}
                onChange={(e) => setNewShow({ ...newShow, whyItMatters: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none"
              />

              <div>
                <label className="block text-pink-900 dark:text-pink-200 mb-2">Mood it gave me</label>
                <select
                  value={newShow.mood}
                  onChange={(e) => setNewShow({ ...newShow, mood: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900"
                >
                  <option value="comfort">Comfort</option>
                  <option value="excitement">Excitement</option>
                  <option value="sadness">Sadness</option>
                  <option value="inspiration">Inspiration</option>
                </select>
              </div>
            </>
          )}

          {activeType === 'comfort' && (
            <textarea
              placeholder="Why it feels safe or special..."
              value={newShow.whyItMatters || ''}
              onChange={(e) => setNewShow({ ...newShow, whyItMatters: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none"
            />
          )}

          {activeType === 'towatch' && (
            <textarea
              placeholder="Why it's on my list..."
              value={newShow.whyItMatters || ''}
              onChange={(e) => setNewShow({ ...newShow, whyItMatters: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none"
            />
          )}

          <div className="flex gap-2">
            <button
              onClick={handleAdd}
              className="flex-1 bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition-all"
            >
              Save Show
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

      {/* Shows List */}
      <div className="space-y-4">
        {filteredShows.length === 0 ? (
          <div className="text-center py-12 text-pink-600 dark:text-pink-400">
            <p>No shows yet. Add your first one! ✨</p>
          </div>
        ) : (
          filteredShows.map(show => (
            <div
              key={show.id}
              className="bg-white dark:bg-gray-800/50 border border-pink-200 dark:border-pink-700 rounded-lg p-5 hover:shadow-md transition-all"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="text-xl text-pink-900 dark:text-pink-200">{show.name}</h3>
                  {show.genre && (
                    <span className="text-sm text-pink-600 dark:text-pink-400">{show.genre}</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {show.mood && activeType === 'watched' && (
                    <span className={`px-3 py-1 rounded-full text-xs border ${moodColors[show.mood as keyof typeof moodColors]}`}>
                      {show.mood}
                    </span>
                  )}
                  <button
                    onClick={() => handleDelete(show.id)}
                    className="text-pink-500 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {show.whenWatched && (
                <p className="text-sm text-pink-600 dark:text-pink-400 mb-2">📅 {show.whenWatched}</p>
              )}

              {show.favoriteCharacter && (
                <p className="text-pink-800 dark:text-pink-300 mb-2">
                  <span className="opacity-60">Favorite character:</span> {show.favoriteCharacter}
                </p>
              )}

              {show.favoriteScene && (
                <p className="text-pink-800 dark:text-pink-300 mb-2">
                  <span className="opacity-60">Favorite scene:</span> {show.favoriteScene}
                </p>
              )}

              {show.whyItMatters && (
                <p className="text-pink-900 dark:text-pink-100 mt-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg italic">
                  {show.whyItMatters}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}