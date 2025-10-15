import { useState } from 'react';
import { Mic } from 'lucide-react';
import { Home } from '../../pages/Home';
import { Search } from '../../pages/Search';
import { Library } from '../../pages/Library';
import { KaraokeMode } from '../karaoke/KaraokeMode';
import { LikedSongs } from '../../pages/LikedSongs';
interface MainContentProps {
  currentPage: string;
  setCurrentSong: (song: any) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export function MainContent({
  currentPage,
  setCurrentSong,
  isPlaying,
  setIsPlaying
}: MainContentProps) {
  const [karaokeActive, setKaraokeActive] = useState(false);
  // Toggle karaoke mode
  const toggleKaraoke = () => {
    setKaraokeActive(!karaokeActive);
  };
  // Render the appropriate page based on current selection
  const renderPage = () => {
    if (karaokeActive) return <KaraokeMode />;
    switch (currentPage) {
      case 'search':
        return <Search />;
      case 'library':
        return <Library />;
      case 'liked':
        return <LikedSongs />;
      case 'home':
      default:
        return <Home setCurrentSong={setCurrentSong} isPlaying={isPlaying} setIsPlaying={setIsPlaying} />;
    }
  };
  return <div className="flex-1 overflow-auto bg-gradient-to-b from-gray-800 to-black p-6">
      <header className="flex justify-between items-center mb-8">
        <div className="flex gap-2">
          <button className="w-8 h-8 bg-black bg-opacity-40 rounded-full flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 12L6 8L10 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="w-8 h-8 bg-black bg-opacity-40 rounded-full flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 12L10 8L6 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleKaraoke} 
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
              karaokeActive 
                ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/25' 
                : 'bg-black bg-opacity-70 text-white border border-gray-700 hover:border-green-500'
            }`}
          >
            <Mic size={16} className={karaokeActive ? 'animate-pulse' : ''} />
            {karaokeActive ? 'Exit Karaoke' : 'Start Karaoke'}
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
            U
          </div>
        </div>
      </header>
      {renderPage()}
    </div>;
}