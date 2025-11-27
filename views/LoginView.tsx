import React, { useState } from 'react';

interface LoginViewProps {
  onSuccess: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onSuccess }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === '1225' || code === '2512') {
      onSuccess();
    } else {
      setError(true);
      setCode('');
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-20">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-2xl max-w-md w-full text-center relative animate-fade-in">
        
        {/* Santa Hat Decoration on Container */}
        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 text-6xl drop-shadow-lg">
          🎅
        </div>

        <h1 className="mt-6 text-3xl md:text-4xl font-script font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-green-400 mb-6 drop-shadow-sm">
          Enter the Special Code
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Hint: Christmas Day"
              className="w-full px-6 py-3 rounded-full bg-white/20 border border-white/30 text-white placeholder-white/60 text-center text-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all shadow-inner"
              autoFocus
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-6 rounded-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-serif font-bold text-lg shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Unlock Surprise 🎁
          </button>
        </form>

        {error && (
          <div className="mt-4 text-red-300 font-bold animate-bounce bg-red-900/50 py-2 rounded-lg">
            Try again! 🎄🎂
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginView;