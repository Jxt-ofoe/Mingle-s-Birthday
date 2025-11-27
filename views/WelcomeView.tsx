import React, { useEffect, useState } from 'react';

interface WelcomeViewProps {
  onComplete: () => void;
  toggleMusic: () => void;
  isMusicPlaying: boolean;
}

const WelcomeView: React.FC<WelcomeViewProps> = ({ onComplete, toggleMusic, isMusicPlaying }) => {
  const message = "Merry Christmas & Happy Birthday! 🎄🎂";
  const [displayedText, setDisplayedText] = useState("");
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    let index = 0;
    const typeInterval = setInterval(() => {
      if (index <= message.length) {
        setDisplayedText(message.slice(0, index));
        index++;
      } else {
        clearInterval(typeInterval);
        setShowButton(true);
        // Auto redirect after message is fully typed + delay
        setTimeout(() => {
           onComplete();
        }, 5000);
      }
    }, 100); // Typing speed

    return () => clearInterval(typeInterval);
  }, [onComplete]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative z-20 text-center">
      <div className="bg-black/30 backdrop-blur-sm p-8 rounded-3xl border border-white/10 shadow-2xl max-w-2xl w-full">
        <h1 className="text-4xl md:text-6xl font-script text-white leading-relaxed tracking-wide min-h-[120px]">
          {displayedText}
          <span className="animate-pulse">|</span>
        </h1>
        
        {showButton && (
            <div className="mt-8 animate-fade-in flex flex-col items-center gap-4">
                <button 
                    onClick={toggleMusic}
                    className="w-16 h-16 rounded-full bg-white/20 hover:bg-white/30 border border-white/40 flex items-center justify-center text-3xl transition-all hover:scale-110"
                    title="Toggle Music"
                >
                    {isMusicPlaying ? '🔊' : '🎵'}
                </button>
                <p className="text-white/60 text-sm font-sans">Redirecting to the party...</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default WelcomeView;