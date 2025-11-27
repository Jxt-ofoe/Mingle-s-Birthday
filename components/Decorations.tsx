import React from 'react';

export const Decorations: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Christmas Tree - Bottom Left */}
      <div className="absolute bottom-4 left-4 md:left-10 text-6xl md:text-8xl animate-wiggle origin-bottom">
        🎄
      </div>

      {/* Snowman - Bottom Right */}
      <div className="absolute bottom-4 right-20 md:right-32 text-5xl md:text-7xl animate-bounce-slow">
        ⛄
      </div>

      {/* Gift - Bottom Right Corner */}
      <div className="absolute bottom-4 right-4 md:right-10 text-5xl md:text-7xl animate-bounce origin-bottom">
        🎁
      </div>
    </div>
  );
};