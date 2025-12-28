import { useState, useEffect } from 'react';
import { Save, MapPin, Users, BookOpen, Heart, Sparkles } from 'lucide-react';

interface FutureMeData {
  peopleToMeet: string;
  placesToGo: string;
  storiesToExperience: string;
  hopeToLove: string;
  hopeToHeal: string;
  additionalThoughts: string;
}

export function FutureMeSection() {
  const [data, setData] = useState<FutureMeData>({
    peopleToMeet: '',
    placesToGo: '',
    storiesToExperience: '',
    hopeToLove: '',
    hopeToHeal: '',
    additionalThoughts: '',
  });

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      const saved = localStorage.getItem(`${currentUser}_futureMe`);
      if (saved) {
        setData(JSON.parse(saved));
      }
    }
  }, []);

  const handleSave = () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      localStorage.setItem(`${currentUser}_futureMe`, JSON.stringify(data));
      localStorage.setItem(`${currentUser}_lastSaved`, new Date().toISOString());
      alert('🌱 Your letter to future you is saved.');
    }
  };

  const handleChange = (field: keyof FutureMeData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl text-pink-900 dark:text-pink-200 mb-2">🌱 Future Me</h2>
        <p className="text-pink-700 dark:text-pink-400 italic">A letter to who you'll become...</p>
      </div>

      <div className="bg-gradient-to-br from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30 rounded-xl p-6 border-2 border-pink-300 dark:border-pink-700">
        <p className="text-pink-900 dark:text-pink-200 text-center italic">
          Dear Future Me,<br />
          I hope when you read this, you smile at how far you've come...
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-5 border border-pink-200 dark:border-pink-700 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-5 h-5 text-pink-500 dark:text-pink-400" />
            <label className="text-pink-900 dark:text-pink-200">People I hope to meet</label>
          </div>
          <textarea
            value={data.peopleToMeet}
            onChange={(e) => handleChange('peopleToMeet', e.target.value)}
            placeholder="Who do you hope to cross paths with? Friends, mentors, soulmates..."
            rows={4}
            className="w-full px-4 py-3 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none"
          />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-5 border border-purple-200 dark:border-purple-700 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-5 h-5 text-purple-500 dark:text-purple-400" />
            <label className="text-purple-900 dark:text-purple-200">Places I want to go</label>
          </div>
          <textarea
            value={data.placesToGo}
            onChange={(e) => handleChange('placesToGo', e.target.value)}
            placeholder="Countries, cities, cafes, concerts... where does your heart want to wander?"
            rows={4}
            className="w-full px-4 py-3 rounded-lg border border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-purple-900 dark:text-purple-100 placeholder:text-purple-400 dark:placeholder:text-gray-500 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200 dark:focus:ring-pink-900 resize-none"
          />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-5 border border-blue-200 dark:border-blue-700 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-blue-500 dark:text-blue-400" />
            <label className="text-blue-900 dark:text-blue-200">Stories I want to experience</label>
          </div>
          <textarea
            value={data.storiesToExperience}
            onChange={(e) => handleChange('storiesToExperience', e.target.value)}
            placeholder="Shows, books, movies, real-life adventures you want to live through..."
            rows={4}
            className="w-full px-4 py-3 rounded-lg border border-blue-200 dark:border-blue-700 bg-white dark:bg-gray-800 text-blue-900 dark:text-blue-100 placeholder:text-blue-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none"
          />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-5 border border-pink-200 dark:border-pink-700 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5 text-pink-500 dark:text-pink-400" />
            <label className="text-pink-900 dark:text-pink-200">Things I hope I still love</label>
          </div>
          <textarea
            value={data.hopeToLove}
            onChange={(e) => handleChange('hopeToLove', e.target.value)}
            placeholder="The parts of you that you hope never change..."
            rows={4}
            className="w-full px-4 py-3 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none"
          />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-5 border border-green-200 dark:border-green-700 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-green-500 dark:text-green-400" />
            <label className="text-green-900 dark:text-green-200">Things I hope I've healed from</label>
          </div>
          <textarea
            value={data.hopeToHeal}
            onChange={(e) => handleChange('hopeToHeal', e.target.value)}
            placeholder="The wounds you hope have turned into wisdom..."
            rows={4}
            className="w-full px-4 py-3 rounded-lg border border-green-200 dark:border-green-700 bg-white dark:bg-gray-800 text-green-900 dark:text-green-100 placeholder:text-green-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none"
          />
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-5 border border-purple-200 dark:border-purple-700">
          <label className="block text-purple-900 dark:text-purple-200 mb-3">Any other thoughts for future you...</label>
          <textarea
            value={data.additionalThoughts}
            onChange={(e) => handleChange('additionalThoughts', e.target.value)}
            placeholder="Hopes, dreams, wishes, advice... anything you want your future self to remember..."
            rows={5}
            className="w-full px-4 py-3 rounded-lg border border-purple-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-purple-900 dark:text-purple-100 placeholder:text-purple-400 dark:placeholder:text-gray-500 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200 dark:focus:ring-pink-900 resize-none"
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-pink-400 to-purple-500 text-white py-3 rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <Save className="w-5 h-5" />
          Seal This Letter
        </button>
      </div>

      <div className="bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30 rounded-xl p-6 border-2 border-purple-300 dark:border-purple-700">
        <p className="text-purple-900 dark:text-purple-200 text-center italic">
          With love,<br />
          Present Me 💌
        </p>
      </div>
    </div>
  );
}