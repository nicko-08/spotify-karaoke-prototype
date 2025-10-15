import { useState } from 'react';
import { Home, Search, Library, Plus, Heart, Download, X } from 'lucide-react';
interface SidebarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

interface Playlist {
  id: string;
  name: string;
  image: string;
}

export function Sidebar({
  currentPage,
  setCurrentPage
}: SidebarProps) {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  // Handle create playlist click
  const handleCreatePlaylist = () => {
    const newPlaylist = {
      id: `playlist-${Date.now()}`,
      name: `My Playlist #${playlists.length + 1}`,
      image: 'https://misc.scdn.co/liked-songs/liked-songs-300.png'
    };
    setPlaylists([...playlists, newPlaylist]);
  };
  
  const handleDeletePlaylist = (playlistId: string) => {
    setPlaylists(playlists.filter(p => p.id !== playlistId));
  };
  return <div className="w-60 bg-black p-6 border-r border-gray-800 flex flex-col h-full">
      <div className="mb-8">
        <div className="flex items-center gap-1 mb-8">
          <img src="https://storage.googleapis.com/pr-newsroom-wp/1/2018/11/Spotify_Logo_RGB_White.png" alt="Spotify" className="h-8" style={{filter: 'brightness(0) saturate(100%) invert(64%) sepia(98%) saturate(2270%) hue-rotate(87deg) brightness(118%) contrast(119%)'}} />
        </div>
        <nav className="space-y-4">
          <button className={`flex items-center gap-4 ${currentPage === 'home' ? 'text-white' : 'text-gray-300 hover:text-white'} w-full`} onClick={() => setCurrentPage('home')}>
            <Home size={24} />
            <span className="font-semibold">Home</span>
          </button>
          <button className={`flex items-center gap-4 ${currentPage === 'search' ? 'text-white' : 'text-gray-300 hover:text-white'} w-full`} onClick={() => setCurrentPage('search')}>
            <Search size={24} />
            <span className="font-semibold">Search</span>
          </button>
          <button className={`flex items-center gap-4 ${currentPage === 'library' ? 'text-white' : 'text-gray-300 hover:text-white'} w-full`} onClick={() => setCurrentPage('library')}>
            <Library size={24} />
            <span className="font-semibold">Your Library</span>
          </button>
        </nav>
      </div>
      <div className="mt-6 space-y-4">
        <button className="flex items-center gap-4 text-gray-300 hover:text-white w-full" onClick={handleCreatePlaylist}>
          <div className="w-6 h-6 bg-gray-300 rounded-sm flex items-center justify-center">
            <Plus size={16} className="text-black" />
          </div>
          <span className="font-semibold">Create Playlist</span>
        </button>
        <button className={`flex items-center gap-4 text-gray-300 hover:text-white w-full`} onClick={() => setCurrentPage('liked')}>
          <div className="w-6 h-6 bg-gradient-to-br from-purple-700 to-gray-300 rounded-sm flex items-center justify-center">
            <Heart size={14} className="text-white" />
          </div>
          <span className="font-semibold">Liked Songs</span>
        </button>
      </div>
      {/* Display user created playlists */}
      {playlists.length > 0 && <div className="mt-6 space-y-2">
          <div className="h-px bg-gray-800 my-2"></div>
          {playlists.map(playlist => <div key={playlist.id} className="flex items-center gap-2 group">
              <img src={playlist.image} alt={playlist.name} className="w-6 h-6 rounded" />
              <button className="text-gray-400 hover:text-white flex-1 text-left truncate text-sm py-1">
                {playlist.name}
              </button>
              <button 
                onClick={() => handleDeletePlaylist(playlist.id)}
                className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-400 p-1 transition-all"
              >
                <X size={12} />
              </button>
            </div>)}
        </div>}
      <div className="mt-auto">
        <div className="text-xs text-gray-400 mb-4">
          <div className="mb-4">Cookies • Privacy Policy</div>
        </div>
        <button className="flex items-center gap-2 border border-gray-400 rounded-full px-3 py-1 text-sm text-white">
          <Download size={14} />
          <span>Install App</span>
        </button>
      </div>
    </div>;
}