import { useState, useEffect } from 'react';
import { Save } from 'lucide-react';

interface AboutMeData {
  name: string;
  age: string;
  dateStarted: string;
  lifePhase: string;
  loveAboutSelf: string;
  learningUnlearning: string;
}

export function AboutMe() {
  const [data, setData] = useState<AboutMeData>({
    name: '',
    age: '',
    dateStarted: new Date().toISOString().split('T')[0],
    lifePhase: '',
    loveAboutSelf: '',
    learningUnlearning: '',
  });

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      const saved = localStorage.getItem(`${currentUser}_aboutMe`);
      if (saved) {
        setData(JSON.parse(saved));
      }
    }
  }, []);

  const handleSave = () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      localStorage.setItem(`${currentUser}_aboutMe`, JSON.stringify(data));
      localStorage.setItem(`${currentUser}_lastSaved`, new Date().toISOString());
      alert('💫 Saved! Your time capsule is preserved.');
    }
  };

  const handleChange = (field: keyof AboutMeData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl text-pink-900 dark:text-pink-200 mb-2">🌸 About Me</h2>
        <p className="text-pink-700 dark:text-pink-400 italic">Your time capsule starts here...</p>
      </div>

      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-pink-900 dark:text-pink-200 mb-2">My name / nickname</label>
            <input
              type="text"
              value={data.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="What should I call you?"
              className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900"
            />
          </div>

          <div>
            <label className="block text-pink-900 dark:text-pink-200 mb-2">Age / Date Started</label>
            <input
              type="date"
              value={data.dateStarted}
              onChange={(e) => handleChange('dateStarted', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900"
            />
          </div>
        </div>

        <div>
          <label className="block text-pink-900 dark:text-pink-200 mb-2">What this phase of my life feels like</label>
          <textarea
            value={data.lifePhase}
            onChange={(e) => handleChange('lifePhase', e.target.value)}
            placeholder="Describe this moment in your life... Is it hopeful? Confusing? Exciting?"
            rows={3}
            className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none"
          />
        </div>

        <div>
          <label className="block text-pink-900 dark:text-pink-200 mb-2">Things I love about myself right now</label>
          <textarea
            value={data.loveAboutSelf}
            onChange={(e) => handleChange('loveAboutSelf', e.target.value)}
            placeholder="Your strengths, your quirks, what makes you YOU..."
            rows={4}
            className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none"
          />
        </div>

        <div>
          <label className="block text-pink-900 dark:text-pink-200 mb-2">Things I'm learning or unlearning</label>
          <textarea
            value={data.learningUnlearning}
            onChange={(e) => handleChange('learningUnlearning', e.target.value)}
            placeholder="What patterns are you breaking? What truths are you discovering?"
            rows={4}
            className="w-full px-4 py-2 rounded-lg border border-pink-200 dark:border-purple-700 bg-white dark:bg-gray-800 text-pink-900 dark:text-pink-100 placeholder:text-pink-400 dark:placeholder:text-gray-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 resize-none"
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-pink-400 to-purple-500 text-white py-3 rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <Save className="w-5 h-5" />
          Save My Time Capsule
        </button>
      </div>
    </div>
  );
}