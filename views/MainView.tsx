import React, { useState, useEffect } from 'react';
import Modal from '../components/Modal';
import { PLAYLIST, PHOTOS, SPECIAL_MESSAGE, EASTER_EGG_MESSAGE } from '../constants';
import { Photo, Song } from '../types';

interface MainViewProps {
  onPlaySong: (url: string) => void;
  onStopSong: () => void;
}

// Component to handle typing animation
const TypewriterMessage: React.FC<{ text: string }> = ({ text }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let index = 0;
    setDisplayedText('');
    setIsTyping(true);
    
    // Typing speed: 25ms per character
    const intervalId = setInterval(() => {
      if (index < text.length) {
        setDisplayedText((prev) => prev + text.charAt(index));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(intervalId);
      }
    }, 25);

    return () => clearInterval(intervalId);
  }, [text]);

  return (
    <span>
      {displayedText}
      <span className={`inline-block w-0.5 h-5 ml-1 bg-red-500 align-middle ${isTyping ? 'animate-pulse' : 'opacity-0'}`}></span>
    </span>
  );
};

const MainView: React.FC<MainViewProps> = ({ onPlaySong, onStopSong }) => {
  const [activeModal, setActiveModal] = useState<'message' | 'playlist' | 'gallery' | 'easteregg' | null>(null);
  const [playingSongId, setPlayingSongId] = useState<string | null>(null);

  // Stop custom song if playlist modal closes
  useEffect(() => {
    if (activeModal !== 'playlist') {
        setPlayingSongId(null);
        onStopSong();
    }
  }, [activeModal, onStopSong]);

  const handleSongPlay = (song: Song) => {
    if (playingSongId === song.id) {
        // Stop if clicking the same song
        setPlayingSongId(null);
        onStopSong();
    } else {
        // Play new song
        setPlayingSongId(song.id);
        onPlaySong(song.url);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4 relative z-20 overflow-y-auto">
      {/* Header */}
      <header className="text-center mb-12 animate-fade-in mt-10">
        <h1 className="text-6xl md:text-7xl font-script font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-white to-green-500 drop-shadow-lg p-2">
          Merry Birthday!
        </h1>
        <p className="text-white/80 font-serif text-xl mt-4 italic">Double the celebration, double the fun.</p>
      </header>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">
        
        {/* Message Card */}
        <button 
          onClick={() => setActiveModal('message')}
          className="group bg-white/90 backdrop-blur hover:bg-white p-8 rounded-2xl shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl text-center flex flex-col items-center gap-4"
        >
          <div className="text-6xl group-hover:scale-110 transition-transform duration-300">💌</div>
          <h2 className="text-2xl font-serif font-bold text-gray-800">A Letter for You</h2>
          <p className="text-gray-600 font-sans">Read a special heartfelt message.</p>
        </button>

        {/* Playlist Card */}
        <button 
          onClick={() => setActiveModal('playlist')}
          className="group bg-white/90 backdrop-blur hover:bg-white p-8 rounded-2xl shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl text-center flex flex-col items-center gap-4"
        >
          <div className="text-6xl group-hover:scale-110 transition-transform duration-300">🎵</div>
          <h2 className="text-2xl font-serif font-bold text-gray-800">Festive Tunes</h2>
          <p className="text-gray-600 font-sans">Songs for the season and your day.</p>
        </button>

        {/* Gallery Card */}
        <button 
          onClick={() => setActiveModal('gallery')}
          className="group bg-white/90 backdrop-blur hover:bg-white p-8 rounded-2xl shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl text-center flex flex-col items-center gap-4"
        >
          <div className="text-6xl group-hover:scale-110 transition-transform duration-300">📸</div>
          <h2 className="text-2xl font-serif font-bold text-gray-800">Memory Lane</h2>
          <p className="text-gray-600 font-sans">A glimpse into our best moments.</p>
        </button>
      </div>

      {/* Modals */}

      {/* Message Modal */}
      <Modal 
        isOpen={activeModal === 'message'} 
        onClose={() => setActiveModal(null)} 
        title="From Me to You"
        icon="💌"
      >
        <div className="whitespace-pre-line text-lg font-script leading-loose text-gray-800 bg-orange-50 p-6 rounded-lg border border-orange-100 shadow-inner min-h-[200px]">
          {activeModal === 'message' && <TypewriterMessage text={SPECIAL_MESSAGE} />}
        </div>
      </Modal>

      {/* Playlist Modal */}
      <Modal 
        isOpen={activeModal === 'playlist'} 
        onClose={() => setActiveModal(null)} 
        title="DJ Santa's Mix"
        icon="🎵"
      >
        <div className="space-y-4">
          {PLAYLIST.map((song) => (
            <div key={song.id} className={`flex items-center justify-between p-4 rounded-xl transition-colors ${playingSongId === song.id ? 'bg-green-100 border border-green-200' : 'bg-gray-50 hover:bg-gray-100'}`}>
              <div>
                <h4 className="font-bold font-serif text-gray-900">{song.title}</h4>
                <p className="text-sm text-gray-500 italic">{song.note}</p>
              </div>
              <button 
                onClick={() => handleSongPlay(song)}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md transition-transform active:scale-95 ${playingSongId === song.id ? 'bg-red-500' : 'bg-christmas-green'}`}
              >
                {playingSongId === song.id ? '⏸' : '▶'}
              </button>
            </div>
          ))}
        </div>
      </Modal>

      {/* Gallery Modal */}
      <Modal 
        isOpen={activeModal === 'gallery'} 
        onClose={() => setActiveModal(null)} 
        title="Snapshots of Joy"
        icon="📸"
      >
        <div className="grid grid-cols-2 gap-4">
          {PHOTOS.map((photo: Photo) => (
            <div key={photo.id} className="group relative aspect-square overflow-hidden rounded-lg shadow-md cursor-pointer">
              <img 
                src={photo.url} 
                alt={photo.caption} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2">
                <span className="text-white text-sm font-medium">{photo.caption}</span>
              </div>
            </div>
          ))}
        </div>
      </Modal>

      {/* Easter Egg Modal */}
      <Modal
        isOpen={activeModal === 'easteregg'}
        onClose={() => setActiveModal(null)}
        title="Secret Found!"
        icon="🌟"
      >
        <div className="text-center p-8">
            <p className="text-xl font-serif text-gray-800 animate-pulse">{EASTER_EGG_MESSAGE}</p>
            <div className="mt-4 text-4xl">🎄🎁🎂</div>
        </div>
      </Modal>

      {/* Easter Egg Trigger */}
      <button 
        onClick={() => setActiveModal('easteregg')}
        className="fixed bottom-4 right-4 text-2xl opacity-50 hover:opacity-100 transition-opacity hover:scale-125 duration-300 z-50 cursor-default"
        title="?"
      >
        🌟
      </button>

    </div>
  );
};

export default MainView;