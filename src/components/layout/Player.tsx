import { useEffect, useState, Dispatch, SetStateAction } from 'react';
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Volume2, Volume1, VolumeX, Mic, Maximize2, Heart } from 'lucide-react';
interface PlayerProps {
  currentSong: any;
  isPlaying: boolean;
  togglePlay: () => void;
  toggleLike: () => void;
  currentTime: number;
  setCurrentTime: Dispatch<SetStateAction<number>>;
  volume: number;
  setVolume: (volume: number) => void;
}

export function Player({
  currentSong,
  isPlaying,
  togglePlay,
  toggleLike,
  currentTime,
  setCurrentTime,
  volume,
  setVolume
}: PlayerProps) {
  const [karaokeMode, setKaraokeMode] = useState(false);
  // Format time from seconds to MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  // Auto-increment current time when playing
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentTime < currentSong.duration) {
      interval = setInterval(() => {
        setCurrentTime((prevTime: number) => {
          if (prevTime >= currentSong.duration) {
            clearInterval(interval);
            return currentSong.duration;
          }
          return prevTime + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTime, currentSong.duration, setCurrentTime]);
  // Handle progress bar click
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const progressBar = e.currentTarget;
    const clickPosition = e.clientX - progressBar.getBoundingClientRect().left;
    const progressBarWidth = progressBar.clientWidth;
    const percentageClicked = clickPosition / progressBarWidth;
    const newTime = Math.floor(currentSong.duration * percentageClicked);
    setCurrentTime(newTime);
  };
  // Handle volume bar click
  const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const volumeBar = e.currentTarget;
    const clickPosition = e.clientX - volumeBar.getBoundingClientRect().left;
    const volumeBarWidth = volumeBar.clientWidth;
    const newVolume = Math.floor(clickPosition / volumeBarWidth * 100);
    setVolume(Math.max(0, Math.min(100, newVolume)));
  };
  // Get volume icon based on level
  const getVolumeIcon = () => {
    if (volume === 0) return <VolumeX size={18} />;
    if (volume < 50) return <Volume1 size={18} />;
    return <Volume2 size={18} />;
  };
  // Get album art based on song
  const getAlbumArt = () => {
    if (currentSong.id === 1) {
      return 'https://upload.wikimedia.org/wikipedia/en/4/45/Shape_Of_You_%28Official_Single_Cover%29_by_Ed_Sheeran.png';
    } else if (currentSong.id === 2) {
      return 'https://upload.wikimedia.org/wikipedia/en/c/c8/Luis_Fonsi_Feat._Daddy_Yankee_-_Despacito_%28Official_Single_Cover%29.png';
    } else if (currentSong.id === 3) {
      return 'https://upload.wikimedia.org/wikipedia/en/4/4d/Queen_A_Night_At_The_Opera.png';
    } else if (currentSong.id === 4) {
      return 'https://upload.wikimedia.org/wikipedia/en/b/bd/Lady_Gaga_and_Bradley_Cooper_-_Shallow.png';
    } else if (currentSong.id === 5) {
      return 'https://upload.wikimedia.org/wikipedia/en/e/e5/Escape_%28Journey_album%29_-_cover_art.jpg';
    } else {
      return 'https://i.scdn.co/image/ab67616d0000b2732ae6aded391a7f0106fd7c3a';
    }
  };
  return <div className="h-20 bg-gray-900 border-t border-gray-800 px-4 flex items-center">
      {/* Current track info */}
      <div className="w-1/4 flex items-center gap-4">
        <img src={getAlbumArt()} alt={currentSong.title} className="w-14 h-14 object-cover flex-shrink-0" />
        <div>
          <div className="font-medium">{currentSong.title}</div>
          <div className="text-xs text-gray-400">{currentSong.artist}</div>
        </div>
        <button className={`ml-4 ${currentSong.isLiked ? 'text-green-500' : 'text-gray-400 hover:text-white'}`} onClick={toggleLike}>
          <Heart size={16} fill={currentSong.isLiked ? 'currentColor' : 'none'} />
        </button>
      </div>
      {/* Player controls */}
      <div className="flex-1 flex flex-col items-center">
        <div className="flex items-center gap-6 mb-2">
          <button className="text-gray-400 hover:text-white">
            <Shuffle size={16} />
          </button>
          <button className="text-gray-400 hover:text-white">
            <SkipBack size={20} />
          </button>
          <button className="bg-white text-black rounded-full w-8 h-8 flex items-center justify-center" onClick={togglePlay}>
            {isPlaying ? <Pause size={16} fill="black" /> : <Play size={16} fill="black" />}
          </button>
          <button className="text-gray-400 hover:text-white">
            <SkipForward size={20} />
          </button>
          <button className="text-gray-400 hover:text-white">
            <Repeat size={16} />
          </button>
        </div>
        <div className="flex items-center gap-2 w-full max-w-md">
          <span className="text-xs text-gray-400">
            {formatTime(currentTime)}
          </span>
          <div className="flex-1 h-1 bg-gray-600 rounded-full cursor-pointer" onClick={handleProgressClick}>
            <div className="bg-white h-1 rounded-full relative" style={{
            width: `${currentTime / currentSong.duration * 100}%`
          }}>
              <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 hover:opacity-100"></div>
            </div>
          </div>
          <span className="text-xs text-gray-400">
            {formatTime(currentSong.duration)}
          </span>
        </div>
      </div>
      {/* Volume and karaoke controls */}
      <div className="w-1/4 flex items-center justify-end gap-3">
        <button 
          className={`transition-all duration-300 ${karaokeMode ? 'text-green-400 bg-green-500/20 p-2 rounded-full' : 'text-gray-400 hover:text-white p-2'}`} 
          onClick={() => setKaraokeMode(!karaokeMode)}
          title={karaokeMode ? 'Karaoke Active' : 'Enable Karaoke Mode'}
        >
          <Mic size={18} className={karaokeMode ? 'animate-pulse' : ''} />
        </button>
        <button className="text-gray-400 hover:text-white">
          {getVolumeIcon()}
        </button>
        <div className="w-20 h-1 bg-gray-600 rounded-full cursor-pointer" onClick={handleVolumeClick}>
          <div className="bg-white h-1 rounded-full" style={{
          width: `${volume}%`
        }}></div>
        </div>
        <button className="text-gray-400 hover:text-white">
          <Maximize2 size={16} />
        </button>
      </div>
    </div>;
}