import { useState, useEffect } from 'react';
import { Save, Heart, Users, Lightbulb } from 'lucide-react';

interface ReflectionsData {
  personalDrama: string;
  relatedCharacters: string;
  lessonsLearned: string;
  realizations: string;
}

export function ReflectionsSection() {
  const [data, setData] = useState<ReflectionsData>({
    personalDrama: '',
    relatedCharacters: '',
    lessonsLearned: '',
    realizations: '',
  });

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      const saved = localStorage.getItem(`${currentUser}_reflections`);
      if (saved) {
        setData(JSON.parse(saved));
      }
    }
  }, []);

  const handleSave = () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      localStorage.setItem(`${currentUser}_reflections`, JSON.stringify(data));
      localStorage.setItem(`${currentUser}_lastSaved`, new Date().toISOString());
      alert('💫 Your reflections are saved.');
    }
  };

  const handleChange = (field: keyof ReflectionsData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl text-pink-900 dark:text-pink-200 mb-2">🧠 Drama & Life Reflections</h2>
        <p className="text-pink-700 dark:text-pink-400 italic">Be emotional and honest...</p>
      </div>

      <div className="space-y-6">
        <div className="bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20 rounded-lg p-5 border border-pink-200 dark:border-pink-700">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5 text-pink-500 dark:text-pink-400" />
            <label className="text-pink-900 dark:text-pink-200">Drama I've watched that felt personal</label>
          </div>
          <textarea
            value={data.personalDrama}
            onChange={(e) => handleChange('personalDrama', e.target.value)}
            placeholder="Which shows or movies touched something deep inside you? Why did they feel so personal?"
            rows={5}
            className="w-full px-4 py-3 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none"
          />
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-5 border border-purple-200 dark:border-purple-700">
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-5 h-5 text-purple-500 dark:text-purple-400" />
            <label className="text-purple-900 dark:text-purple-200">Characters I relate to and why</label>
          </div>
          <textarea
            value={data.relatedCharacters}
            onChange={(e) => handleChange('relatedCharacters', e.target.value)}
            placeholder="Which characters feel like mirrors? What parts of yourself do you see in them?"
            rows={5}
            className="w-full px-4 py-3 rounded-lg border border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-purple-900 dark:text-purple-100 placeholder:text-purple-400 dark:placeholder:text-gray-500 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200 dark:focus:ring-pink-900 resize-none"
          />
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-pink-50 dark:from-blue-900/20 dark:to-pink-900/20 rounded-lg p-5 border border-blue-200 dark:border-blue-700">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-5 h-5 text-blue-500 dark:text-blue-400" />
            <label className="text-blue-900 dark:text-blue-200">Lessons I learned from stories</label>
          </div>
          <textarea
            value={data.lessonsLearned}
            onChange={(e) => handleChange('lessonsLearned', e.target.value)}
            placeholder="What have stories taught you about life, people, or yourself?"
            rows={5}
            className="w-full px-4 py-3 rounded-lg border border-blue-200 dark:border-blue-700 bg-white dark:bg-gray-800 text-blue-900 dark:text-blue-100 placeholder:text-blue-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none"
          />
        </div>

        <div className="bg-gradient-to-br from-pink-50 to-yellow-50 dark:from-pink-900/20 dark:to-yellow-900/20 rounded-lg p-5 border border-pink-200 dark:border-pink-700">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">✨</span>
            <label className="text-pink-900 dark:text-pink-200">Things I realized about love, friendship, or myself</label>
          </div>
          <textarea
            value={data.realizations}
            onChange={(e) => handleChange('realizations', e.target.value)}
            placeholder="Your deepest realizations... the moments when everything clicked..."
            rows={6}
            className="w-full px-4 py-3 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none"
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-pink-400 to-purple-500 text-white py-3 rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <Save className="w-5 h-5" />
          Save My Reflections
        </button>
      </div>

      <div className="text-center p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg border border-pink-200 dark:border-pink-700">
        <p className="text-pink-800 dark:text-pink-300 italic text-sm">
          💗 This space is yours. No judgment, no perfection—just truth.
        </p>
      </div>
    </div>
  );
}