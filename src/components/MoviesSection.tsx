import { useState, useEffect } from 'react';
import { Plus, Trash2, Heart, Sparkles, Shield } from 'lucide-react';

interface Movie {
  id: string;
  title: string;
  yearWatched: string;
  favoriteQuote: string;
  memorableScene: string;
  whyFavorite: string;
  whatItTaught: string;
  category: string;
}

export function MoviesSection() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [newMovie, setNewMovie] = useState<Partial<Movie>>({
    category: 'favorite',
  });

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      const saved = localStorage.getItem(`${currentUser}_movies`);
      if (saved) {
        setMovies(JSON.parse(saved));
      }
    }
  }, []);

  const saveMovies = (updatedMovies: Movie[]) => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      setMovies(updatedMovies);
      localStorage.setItem(`${currentUser}_movies`, JSON.stringify(updatedMovies));
      localStorage.setItem(`${currentUser}_lastSaved`, new Date().toISOString());
    }
  };

  const handleAdd = () => {
    if (!newMovie.title) {
      alert('Please enter a movie title!');
      return;
    }

    const movie: Movie = {
      id: Date.now().toString(),
      title: newMovie.title || '',
      yearWatched: newMovie.yearWatched || '',
      favoriteQuote: newMovie.favoriteQuote || '',
      memorableScene: newMovie.memorableScene || '',
      whyFavorite: newMovie.whyFavorite || '',
      whatItTaught: newMovie.whatItTaught || '',
      category: newMovie.category || 'favorite',
    };

    saveMovies([...movies, movie]);
    setNewMovie({ category: 'favorite' });
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this movie entry?')) {
      saveMovies(movies.filter(m => m.id !== id));
    }
  };

  const categories = [
    { id: 'all', label: 'All Movies', icon: null },
    { id: 'favorite', label: 'Favorites', icon: Heart },
    { id: 'perspective', label: 'Changed Perspective', icon: Sparkles },
    { id: 'cried', label: 'Made Me Cry', icon: '💧' },
    { id: 'strong', label: 'Made Me Feel Strong', icon: Shield },
  ];

  const filteredMovies = filterCategory === 'all'
    ? movies
    : movies.filter(m => m.category === filterCategory);

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl text-pink-900 dark:text-pink-200 mb-2">🎬 Favorite Movies</h2>
        <p className="text-pink-700 dark:text-pink-400 italic">Films that moved your heart...</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map(cat => {
          const Icon = typeof cat.icon === 'string' ? null : cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                filterCategory === cat.id
                  ? 'bg-purple-500 text-white shadow-md'
                  : 'bg-purple-100 dark:bg-gray-800 text-purple-900 dark:text-purple-200 hover:bg-purple-200 dark:hover:bg-gray-700'
              }`}
            >
              {Icon ? <Icon className="w-4 h-4" /> : <span>{cat.icon}</span>}
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Add Button */}
      <button
        onClick={() => setIsAdding(!isAdding)}
        className="w-full bg-gradient-to-r from-purple-400 to-pink-500 text-white py-3 rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Add New Movie
      </button>

      {/* Add Form */}
      {isAdding && (
        <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-700 rounded-lg p-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Movie title"
              value={newMovie.title || ''}
              onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-purple-900 dark:text-purple-100 placeholder:text-purple-400 dark:placeholder:text-gray-500 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200 dark:focus:ring-pink-900"
            />
            <input
              type="text"
              placeholder="Year I watched it"
              value={newMovie.yearWatched || ''}
              onChange={(e) => setNewMovie({ ...newMovie, yearWatched: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-purple-900 dark:text-purple-100 placeholder:text-purple-400 dark:placeholder:text-gray-500 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200 dark:focus:ring-pink-900"
            />
          </div>

          <textarea
            placeholder="Favorite quote"
            value={newMovie.favoriteQuote || ''}
            onChange={(e) => setNewMovie({ ...newMovie, favoriteQuote: e.target.value })}
            rows={2}
            className="w-full px-4 py-2 rounded-lg border border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-purple-900 dark:text-purple-100 placeholder:text-purple-400 dark:placeholder:text-gray-500 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200 dark:focus:ring-pink-900 resize-none"
          />

          <textarea
            placeholder="Scene that stayed with me"
            value={newMovie.memorableScene || ''}
            onChange={(e) => setNewMovie({ ...newMovie, memorableScene: e.target.value })}
            rows={3}
            className="w-full px-4 py-2 rounded-lg border border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-purple-900 dark:text-purple-100 placeholder:text-purple-400 dark:placeholder:text-gray-500 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200 dark:focus:ring-pink-900 resize-none"
          />

          <textarea
            placeholder="Why it's my favorite"
            value={newMovie.whyFavorite || ''}
            onChange={(e) => setNewMovie({ ...newMovie, whyFavorite: e.target.value })}
            rows={3}
            className="w-full px-4 py-2 rounded-lg border border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-purple-900 dark:text-purple-100 placeholder:text-purple-400 dark:placeholder:text-gray-500 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200 dark:focus:ring-pink-900 resize-none"
          />

          <textarea
            placeholder="What it taught me or made me feel"
            value={newMovie.whatItTaught || ''}
            onChange={(e) => setNewMovie({ ...newMovie, whatItTaught: e.target.value })}
            rows={3}
            className="w-full px-4 py-2 rounded-lg border border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-purple-900 dark:text-purple-100 placeholder:text-purple-400 dark:placeholder:text-gray-500 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200 dark:focus:ring-pink-900 resize-none"
          />

          <div>
            <label className="block text-purple-900 dark:text-purple-200 mb-2">Category</label>
            <select
              value={newMovie.category}
              onChange={(e) => setNewMovie({ ...newMovie, category: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-purple-900 dark:text-purple-100 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200 dark:focus:ring-pink-900"
            >
              <option value="favorite">Favorite</option>
              <option value="perspective">Changed My Perspective</option>
              <option value="cried">Made Me Cry</option>
              <option value="strong">Made Me Feel Strong</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleAdd}
              className="flex-1 bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition-all"
            >
              Save Movie
            </button>
            <button
              onClick={() => setIsAdding(false)}
              className="flex-1 bg-purple-200 dark:bg-gray-700 text-purple-900 dark:text-purple-200 py-2 rounded-lg hover:bg-purple-300 dark:hover:bg-gray-600 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Movies List */}
      <div className="space-y-4">
        {filteredMovies.length === 0 ? (
          <div className="text-center py-12 text-purple-600 dark:text-purple-400">
            <p>No movies yet. Add your first one! 🎬</p>
          </div>
        ) : (
          filteredMovies.map(movie => (
            <div
              key={movie.id}
              className="bg-white dark:bg-gray-800/50 border border-purple-200 dark:border-purple-700 rounded-lg p-5 hover:shadow-md transition-all"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="text-xl text-purple-900 dark:text-purple-200">{movie.title}</h3>
                  {movie.yearWatched && (
                    <span className="text-sm text-purple-600 dark:text-purple-400">📅 {movie.yearWatched}</span>
                  )}
                </div>
                <button
                  onClick={() => handleDelete(movie.id)}
                  className="text-purple-500 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {movie.favoriteQuote && (
                <div className="mb-3 p-3 bg-purple-50 dark:bg-purple-900/30 border-l-4 border-purple-400 dark:border-purple-600 rounded">
                  <p className="text-purple-900 dark:text-purple-100 italic">"{movie.favoriteQuote}"</p>
                </div>
              )}

              {movie.memorableScene && (
                <p className="text-purple-800 dark:text-purple-300 mb-2">
                  <span className="opacity-60">Scene that stayed with me:</span><br />
                  {movie.memorableScene}
                </p>
              )}

              {movie.whyFavorite && (
                <p className="text-purple-900 dark:text-purple-200 mb-2">
                  <span className="opacity-60">Why it's my favorite:</span><br />
                  {movie.whyFavorite}
                </p>
              )}

              {movie.whatItTaught && (
                <div className="mt-3 p-3 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
                  <p className="text-pink-900 dark:text-pink-200">
                    <span className="opacity-60">What it taught me:</span><br />
                    {movie.whatItTaught}
                  </p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}