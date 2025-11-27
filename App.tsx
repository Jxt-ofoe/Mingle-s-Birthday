import React, { useState, useRef, useEffect, useCallback } from 'react';
import { AppView } from './types';
import { BACKGROUND_MUSIC_URL } from './constants';
import Background from './components/Background';
import { Decorations } from './components/Decorations';
import LoginView from './views/LoginView';
import WelcomeView from './views/WelcomeView';
import MainView from './views/MainView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LOGIN);
  const [isBgMusicPlaying, setIsBgMusicPlaying] = useState(false);
  
  // Audio Refs
  const bgAudioRef = useRef<HTMLAudioElement | null>(null);
  const activeSongRef = useRef<HTMLAudioElement | null>(null);

  // Initialize background audio
  useEffect(() => {
    const audio = new Audio(BACKGROUND_MUSIC_URL);
    audio.loop = true;
    audio.volume = 0.3; // Lower volume for background
    bgAudioRef.current = audio;

    return () => {
      audio.pause();
      bgAudioRef.current = null;
    };
  }, []);

  const startBgMusic = useCallback(() => {
    if (bgAudioRef.current) {
      bgAudioRef.current.play().catch(e => console.log("Audio play failed (interaction needed):", e));
      setIsBgMusicPlaying(true);
    }
  }, []);

  const pauseBgMusic = useCallback(() => {
    if (bgAudioRef.current) {
      bgAudioRef.current.pause();
      setIsBgMusicPlaying(false);
    }
  }, []);

  // Handle Login Success
  const handleLoginSuccess = () => {
    setCurrentView(AppView.WELCOME);
    // Note: We don't auto-start music here immediately to respect browser policies if the user
    // hasn't interacted enough, but usually the button click in LoginView is sufficient.
    startBgMusic(); 
  };

  // Handle Welcome Completion
  const handleWelcomeComplete = () => {
    setCurrentView(AppView.MAIN);
  };

  // Music Toggle for Welcome Screen
  const toggleBgMusic = () => {
    if (isBgMusicPlaying) {
      pauseBgMusic();
    } else {
      startBgMusic();
    }
  };

  // Playlist Management
  const handlePlaySpecificSong = (url: string) => {
    // 1. Pause background music
    if (bgAudioRef.current) {
        bgAudioRef.current.pause();
    }

    // 2. Stop currently playing specific song if any
    if (activeSongRef.current) {
        activeSongRef.current.pause();
        activeSongRef.current = null;
    }

    // 3. Play new song
    const song = new Audio(url);
    song.volume = 0.8;
    song.onended = () => {
        // Resume background music when song ends
        if (isBgMusicPlaying && bgAudioRef.current) {
            bgAudioRef.current.play().catch(() => {});
        }
    };
    song.play().catch(console.error);
    activeSongRef.current = song;
  };

  const handleStopSpecificSong = () => {
    if (activeSongRef.current) {
        activeSongRef.current.pause();
        activeSongRef.current = null;
    }
    // Resume background music if it was toggled on
    if (isBgMusicPlaying && bgAudioRef.current) {
        bgAudioRef.current.play().catch(() => {});
    }
  };

  return (
    <div className="relative min-h-screen text-white font-sans selection:bg-red-500 selection:text-white">
      {/* Shared Background and Decorations */}
      <Background />
      <Decorations />

      {/* View Routing */}
      {currentView === AppView.LOGIN && (
        <LoginView onSuccess={handleLoginSuccess} />
      )}

      {currentView === AppView.WELCOME && (
        <WelcomeView 
          onComplete={handleWelcomeComplete} 
          toggleMusic={toggleBgMusic}
          isMusicPlaying={isBgMusicPlaying}
        />
      )}

      {currentView === AppView.MAIN && (
        <MainView 
          onPlaySong={handlePlaySpecificSong}
          onStopSong={handleStopSpecificSong}
        />
      )}
    </div>
  );
};

export default App;