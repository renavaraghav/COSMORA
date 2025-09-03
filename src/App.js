import React, { useState, useEffect } from 'react';
import { Moon, Sun, Leaf, Calendar, Star, Sparkles, ExternalLink, AlertCircle, ArrowRight } from 'lucide-react';
import './index.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [birthdate, setBirthdate] = useState('');
  const [zodiac, setZodiac] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [inputMode, setInputMode] = useState('date'); // 'date' or 'zodiac'

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setDarkMode(savedTheme === 'dark');
    } else {
      setDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const handleSubmit = async () => {
    setError('');
    setResult(null);
    setLoading(true);

    let payload = {};
    if (inputMode === 'date' && birthdate) {
      payload.birthdate = birthdate;
    } else if (inputMode === 'zodiac' && zodiac) {
      payload.zodiac = zodiac;
    } else {
      setError('Please provide either a birthdate or zodiac sign');
      setLoading(false);
      return;
    }

    try {
      // Simulating API call since we can't use axios in this environment
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock response for demonstration
      const mockResult = {
        zodiac: inputMode === 'zodiac' ? zodiac : 'Leo',
        date_range: 'July 23 - August 22',
        element: 'Fire',
        recommended_plants: [
          'Sunflower (Helianthus)',
          'Marigold (Tagetes)',
          'Orange Cosmos',
          'Fire Lily (Lilium bulbiferum)'
        ],
        why_suitable: 'Fire signs like Leo are drawn to bright, bold plants that mirror their vibrant energy. These sun-loving plants match your natural leadership qualities and love for attention.',
        source_urls: [
          'https://example.com/astrology-plants',
          'https://example.com/zodiac-gardening'
        ]
      };
      
      setResult(mockResult);
    } catch (err) {
      setError('Unable to get recommendation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const zodiacSigns = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];

  const theme = {
    light: {
      bg: 'bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50',
      cardBg: 'bg-white/80 backdrop-blur-sm',
      text: 'text-gray-800',
      textSecondary: 'text-gray-600',
      border: 'border-green-200',
      input: 'bg-white border-green-300 focus:border-green-500',
      button: 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700',
      resultBg: 'bg-gradient-to-r from-green-100 to-emerald-100',
      shadow: 'shadow-green-200/50'
    },
    dark: {
      bg: 'bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900',
      cardBg: 'bg-gray-800/80 backdrop-blur-sm',
      text: 'text-gray-100',
      textSecondary: 'text-gray-300',
      border: 'border-green-700',
      input: 'bg-gray-700 border-green-600 focus:border-green-400 text-white',
      button: 'bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800',
      resultBg: 'bg-gradient-to-r from-green-800/50 to-emerald-800/50',
      shadow: 'shadow-green-900/50'
    }
  };

  const currentTheme = darkMode ? theme.dark : theme.light;

  return (
    <div className={`min-h-screen transition-all duration-500 ${currentTheme.bg}`}>
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-green-300/20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-emerald-300/20 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-teal-300/10 animate-pulse" style={{animationDelay: '0.5s'}}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="relative">
              <Leaf className={`w-12 h-12 ${currentTheme.text} animate-bounce`} />
              <Sparkles className="w-6 h-6 text-yellow-400 absolute -top-2 -right-2 animate-pulse" />
            </div>
            <h1 className={`text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent`}>
              COSMORA
            </h1>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-3 rounded-full ${currentTheme.cardBg} ${currentTheme.border} border transition-all hover:scale-110`}
            >
              {darkMode ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6 text-gray-600" />}
            </button>
          </div>
          <p className={`text-lg ${currentTheme.textSecondary} max-w-2xl mx-auto`}>
            Discover the perfect plants that align with your zodiac energy and bring harmony to your space
          </p>
        </header>

        {/* Main Form */}
        <div className={`max-w-md mx-auto ${currentTheme.cardBg} ${currentTheme.shadow} shadow-2xl rounded-3xl p-8 border ${currentTheme.border}`}>
          <div className="space-y-6">
            {/* Input Mode Toggle */}
            <div className="flex rounded-2xl p-1 bg-gray-100 dark:bg-gray-700">
              <button
                type="button"
                onClick={() => setInputMode('date')}
                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                  inputMode === 'date'
                    ? 'bg-white dark:bg-gray-600 shadow-md text-green-600 dark:text-green-400'
                    : 'text-gray-600 dark:text-gray-300 hover:text-green-600'
                }`}
              >
                <Calendar className="w-4 h-4" />
                Birthdate
              </button>
              <button
                type="button"
                onClick={() => setInputMode('zodiac')}
                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                  inputMode === 'zodiac'
                    ? 'bg-white dark:bg-gray-600 shadow-md text-green-600 dark:text-green-400'
                    : 'text-gray-600 dark:text-gray-300 hover:text-green-600'
                }`}
              >
                <Star className="w-4 h-4" />
                Zodiac
              </button>
            </div>

            {/* Input Fields */}
            {inputMode === 'date' ? (
              <div className="space-y-2">
                <label className={`block text-sm font-medium ${currentTheme.text}`}>
                  Your Birthdate
                </label>
                <input
                  type="date"
                  value={birthdate}
                  onChange={(e) => setBirthdate(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-4 focus:ring-green-500/20 ${currentTheme.input}`}
                />
              </div>
            ) : (
              <div className="space-y-2">
                <label className={`block text-sm font-medium ${currentTheme.text}`}>
                  Your Zodiac Sign
                </label>
                <select
                  value={zodiac}
                  onChange={(e) => setZodiac(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-4 focus:ring-green-500/20 ${currentTheme.input}`}
                >
                  <option value="">Select your sign</option>
                  {zodiacSigns.map(sign => (
                    <option key={sign} value={sign}>{sign}</option>
                  ))}
                </select>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${currentTheme.button} shadow-lg`}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Finding Your Plants...
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Get Plant Recommendations
                </div>
              )}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-xl flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <p className="text-red-700 dark:text-red-300">{error}</p>
            </div>
          )}
        </div>

        {/* Results */}
        {result && (
          <div 
            className={`max-w-2xl mx-auto mt-8 ${currentTheme.cardBg} ${currentTheme.shadow} shadow-2xl rounded-3xl p-8 border ${currentTheme.border}`}
            style={{
              animation: 'fadeInUp 0.6s ease-out'
            }}
          >
            <div className="text-center mb-6">
              <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-full ${currentTheme.resultBg} mb-4`}>
                <Star className="w-6 h-6 text-yellow-500" />
                <h3 className={`text-2xl font-bold ${currentTheme.text}`}>{result.zodiac}</h3>
                <Star className="w-6 h-6 text-yellow-500" />
              </div>
              <div className="space-y-2">
                <p className={`${currentTheme.textSecondary} font-medium`}>
                  <span className="font-semibold">Date Range:</span> {result.date_range}
                </p>
                <p className={`${currentTheme.textSecondary} font-medium`}>
                  <span className="font-semibold">Element:</span> {result.element}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className={`text-xl font-semibold ${currentTheme.text} mb-4 flex items-center gap-2`}>
                  <Leaf className="w-5 h-5 text-green-500" />
                  Your Perfect Plants
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {result.recommended_plants.map((plant, idx) => (
                    <div key={idx} className={`p-4 ${currentTheme.resultBg} rounded-xl border ${currentTheme.border} transition-all hover:scale-105 hover:shadow-md`}>
                      <p className={`font-medium ${currentTheme.text}`}>{plant}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`p-6 ${currentTheme.resultBg} rounded-xl border ${currentTheme.border}`}>
                <h4 className={`text-lg font-semibold ${currentTheme.text} mb-3`}>Why These Plants?</h4>
                <p className={`${currentTheme.textSecondary} leading-relaxed`}>{result.why_suitable}</p>
              </div>

              {result.source_urls && result.source_urls.length > 0 && (
                <div>
                  <h4 className={`text-lg font-semibold ${currentTheme.text} mb-3`}>Learn More</h4>
                  <div className="space-y-2">
                    {result.source_urls.map((url, idx) => (
                      <a
                        key={idx}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 p-3 ${currentTheme.resultBg} rounded-lg border ${currentTheme.border} hover:border-green-400 transition-colors group`}
                      >
                        <ExternalLink className="w-4 h-4 text-green-500 group-hover:text-green-600" />
                        <span className={`${currentTheme.textSecondary} group-hover:text-green-600 text-sm truncate`}>
                          {url}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
                
              )}
             <div className='visit'>
  <a href="https://greensort.in/" className="text-green-600 flex items-center gap-2" target="_blank" rel="noopener noreferrer">
    Greensort:Smart Plant Selection <ArrowRight className="w-4 h-4" />
  </a>
     Get your plants from Greensort, India's first AI-powered plant selection and care platform.
</div> 
            </div>
          </div>
        )}
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.1);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: rgba(34, 197, 94, 0.5);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(34, 197, 94, 0.7);
        }
        
        /* Smooth transitions */
        * {
          transition: color 0.3s ease, background-color 0.3s ease, border-color 0.3s ease;
        }
        
        /* Glass morphism effect */
        .backdrop-blur-sm {
          backdrop-filter: blur(4px);
        }
        
        /* Enhanced focus states */
        input:focus, select:focus, button:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
        }
        
        /* Loading animation */
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        
        /* Pulse animation */
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        /* Bounce animation */
        @keyframes bounce {
          0%, 100% {
            transform: translateY(-25%);
            animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
          }
          50% {
            transform: none;
            animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
          }
        }
        
        .animate-bounce {
          animation: bounce 1s infinite;
        }
        
        /* Gradient text animation */
        @keyframes gradientShift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        
        .bg-gradient-to-r {
          background-size: 200% 200%;
          animation: gradientShift 3s ease infinite;
        }
        
        /* Card hover effects */
        .hover\\:scale-105:hover {
          transform: scale(1.05);
        }
        
        .hover\\:scale-110:hover {
          transform: scale(1.1);
        }
        
        /* Mobile responsive adjustments */
        @media (max-width: 768px) {
          .container {
            padding-left: 1rem;
            padding-right: 1rem;
          }
          
          .text-4xl {
            font-size: 2.5rem;
          }
          
          .md\\:text-5xl {
            font-size: 2.5rem;
          }
          
          .grid-cols-1 {
            grid-template-columns: repeat(1, minmax(0, 1fr));
          }
          
          .md\\:grid-cols-2 {
            grid-template-columns: repeat(1, minmax(0, 1fr));
          }
        }
      `}</style>
    </div>
  );
}

export default App;