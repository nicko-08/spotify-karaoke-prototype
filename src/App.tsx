import { useState, Dispatch, SetStateAction } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Player } from './components/layout/Player';
import { MainContent } from './components/layout/MainContent';
export function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentSong, setCurrentSong] = useState({
    id: 1,
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    album: '÷ (Divide)',
    duration: 227,
    imageClass: 'bg-gradient-to-br from-blue-600 to-blue-400',
    isLiked: false
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(81); // in seconds 
  const [volume, setVolume] = useState(75); // 0-100
  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleLike = () => setCurrentSong({
    ...currentSong,
    isLiked: !currentSong.isLiked
  });
  const handleVolumeChange = (newVolume: number) => setVolume(newVolume);
  const handleTimeChange: Dispatch<SetStateAction<number>> = (newTime) => setCurrentTime(newTime);
  return <div className="flex flex-col h-screen bg-black text-white">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <MainContent currentPage={currentPage} setCurrentSong={setCurrentSong} isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
      </div>
      <Player currentSong={currentSong} isPlaying={isPlaying} togglePlay={togglePlay} toggleLike={toggleLike} currentTime={currentTime} setCurrentTime={handleTimeChange} volume={volume} setVolume={handleVolumeChange} />
    </div>;
}