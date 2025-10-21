import React, { useState, useRef, useEffect } from 'react';
import { Notify } from 'notiflix';
import Header from './components/Header';
import StatsCard from './components/StatsCard';
import Footer from './components/Footer';
Notify.init({
  width: '320px',
  position: 'right-top',
  distance: '20px',
  borderRadius: '12px',
  timeout: 3000,
  clickToClose: true,
});

export default function App() {
  const [name, setName] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [predictionStatus, setPredictionStatus] = useState('idle');
  const inputRef = useRef(null);
  
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const fetchAge = async (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) {
      setPredictionStatus('entername');
      if (inputRef.current) {
        inputRef.current.focus();
      }
      return;
    }

    setLoading(true);
    setResult(null);
    setPredictionStatus('idle');
    try {
      const res = await fetch(`https://api.agify.io?name=${cleanName}`);
      const data = await res.json();
      if (data.age !== null) {
        setResult(data);
        setPredictionStatus('success');
      } else {
        setPredictionStatus('notfound');
      }
    } catch (error) {
      console.error(error);
      setPredictionStatus('notfound');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setName('');
    setResult(null);
    setPredictionStatus('idle');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const getStatusEmoji = () => {
    if (loading) return '⏳';
    if (predictionStatus === 'success') return '😊';
    if (predictionStatus === 'notfound') return '😔';
    if (predictionStatus === 'entername') return '🧐';
    return '😄';
  };

  const getStatusText = () => {
    if (loading) return 'Predicting age...';
    if (predictionStatus === 'success') return 'Prediction successful!';
    if (predictionStatus === 'notfound') return 'No prediction found for that name';
    return 'Enter a name to predict age..';
  };

  const showClearButton = result || predictionStatus === 'notfound';
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-orange-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-sm rounded-2xl shadow-md border border-white/50 p-4 sm:p-6 flex flex-col">
        <Header />
        <form onSubmit={fetchAge} className="mb-6">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-2">
            <input
              ref={inputRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-200 bg-white/80 text-gray-700 placeholder-gray-400 transition-all duration-200 text-base"
              placeholder="Enter a name..."
              disabled={loading}
              autoFocus
            />
            <div className="flex gap-2 w-full sm:w-auto">
              <button
                type="submit"
                className="flex-1 bg-rose-100 text-rose-700 rounded-xl px-4 py-3 hover:bg-rose-200 transition-all duration-200 font-medium whitespace-nowrap disabled:opacity-50 text-base"
                disabled={loading}
              >
                {loading ? 'Loading...' : 'Predict'}
              </button>

              {showClearButton && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="flex-1 bg-gray-100 text-gray-700 rounded-xl px-4 py-3 hover:bg-gray-200 transition-all duration-200 font-medium whitespace-nowrap text-base"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </form>

        {result && (
          <div className="space-y-3">
            <StatsCard
              title="Name"
              value={result.name}
              color="purple"
              icon="🧑"
            />
            <StatsCard
              title="Predicted Age"
              value={result.age}
              color="green"
              icon="🎂"
            />
          </div>
        )}

        {!loading && (
          <div className="text-center text-gray-400 mt-8 sm:mt-10">
            <div className="text-4xl sm:text-5xl mb-3">{getStatusEmoji()}</div>
            <div className="text-sm sm:text-base">{getStatusText()}</div>
          </div>
        )}

        <Footer />
      </div>
    </div>
  );
}