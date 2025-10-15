import { useState } from 'react';
import { Grid, List, Search, Plus, Clock } from 'lucide-react';
export function Library() {
  const [viewMode, setViewMode] = useState('grid');
  const [filterActive, setFilterActive] = useState('playlists');
  // Mock library data with updated images
  const libraryItems = [{
    type: 'playlist',
    name: 'Liked Songs',
    owner: 'You',
    lastPlayed: '2 hours ago',
    image: 'https://misc.scdn.co/liked-songs/liked-songs-640.png'
  }, {
    type: 'playlist',
    name: 'Your Top Songs 2023',
    owner: 'Spotify',
    lastPlayed: '3 days ago',
    image: 'https://wrapped-images.spotifycdn.com/image/yts-2023/default/your-top-songs-2023.jpg'
  }, {
    type: 'playlist',
    name: 'Discover Weekly',
    owner: 'Spotify',
    lastPlayed: '1 week ago',
    image: 'https://newjams-images.scdn.co/image/ab676477000033ad/dt/v3/discover-weekly/aAbca4VNfzWuUCQ_FGiEFA==/bmVuZW5lbmVuZW5lbmVuZQ=='
  }, {
    type: 'album',
    name: '÷ (Divide)',
    owner: 'Ed Sheeran',
    lastPlayed: '2 days ago',
    image: 'https://upload.wikimedia.org/wikipedia/en/4/45/Divide_cover.png'
  }, {
    type: 'artist',
    name: 'Queen',
    owner: '',
    lastPlayed: '4 days ago',
    image: 'https://i.scdn.co/image/af2b8e57f6d7b5d43a616bd1e27ba552cd8bfd42'
  }, {
    type: 'podcast',
    name: 'Music Stories',
    owner: 'Spotify Studios',
    lastPlayed: '1 month ago',
    image: 'https://i.scdn.co/image/ab6765630000ba8a9417936d038e7a2f8dee2554'
  }];
  // Filter items based on active filter
  const filteredItems = filterActive === 'all' ? libraryItems : libraryItems.filter(item => item.type === filterActive.slice(0, -1));
  return <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <button className="text-gray-400 hover:text-white">
            <Search size={20} />
          </button>
          <h2 className="text-xl font-bold">Your Library</h2>
        </div>
        <button className="text-gray-400 hover:text-white">
          <Plus size={20} />
        </button>
      </div>
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${filterActive === 'all' ? 'bg-white text-black' : 'bg-gray-800 text-white'}`} onClick={() => setFilterActive('all')}>
          All
        </button>
        <button className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${filterActive === 'playlists' ? 'bg-white text-black' : 'bg-gray-800 text-white'}`} onClick={() => setFilterActive('playlists')}>
          Playlists
        </button>
        <button className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${filterActive === 'artists' ? 'bg-white text-black' : 'bg-gray-800 text-white'}`} onClick={() => setFilterActive('artists')}>
          Artists
        </button>
        <button className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${filterActive === 'albums' ? 'bg-white text-black' : 'bg-gray-800 text-white'}`} onClick={() => setFilterActive('albums')}>
          Albums
        </button>
        <button className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${filterActive === 'podcasts' ? 'bg-white text-black' : 'bg-gray-800 text-white'}`} onClick={() => setFilterActive('podcasts')}>
          Podcasts
        </button>
      </div>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <button className={`text-gray-400 hover:text-white ${viewMode === 'list' ? 'text-white' : ''}`} onClick={() => setViewMode('list')}>
            <List size={20} />
          </button>
          <button className={`text-gray-400 hover:text-white ${viewMode === 'grid' ? 'text-white' : ''}`} onClick={() => setViewMode('grid')}>
            <Grid size={20} />
          </button>
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-400">
          <Clock size={16} />
          <span>Recently played</span>
        </div>
      </div>
      {viewMode === 'grid' ? <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredItems.map((item, index) => <div key={index} className="bg-gray-900 bg-opacity-60 p-4 rounded-md hover:bg-gray-800 transition-colors cursor-pointer">
              <img src={item.image} alt={item.name} className={`aspect-square mb-4 object-cover ${item.type === 'artist' ? 'rounded-full' : 'rounded'}`} onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.onerror = null;
          target.src = 'https://misc.scdn.co/liked-songs/liked-songs-300.png';
        }} />
              <h3 className="font-bold mb-1 truncate">{item.name}</h3>
              <p className="text-gray-400 text-sm truncate">
                {item.type.charAt(0).toUpperCase() + item.type.slice(1)} •{' '}
                {item.owner}
              </p>
            </div>)}
        </div> : <div className="space-y-2">
          {filteredItems.map((item, index) => <div key={index} className="flex items-center gap-3 p-2 hover:bg-gray-800 rounded-md transition-colors cursor-pointer">
              <img src={item.image} alt={item.name} className={`w-12 h-12 object-cover flex-shrink-0 ${item.type === 'artist' ? 'rounded-full' : 'rounded'}`} onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.onerror = null;
          target.src = 'https://misc.scdn.co/liked-songs/liked-songs-300.png';
        }} />
              <div className="min-w-0 flex-1">
                <h3 className="font-medium truncate">{item.name}</h3>
                <p className="text-gray-400 text-sm truncate">
                  {item.type.charAt(0).toUpperCase() + item.type.slice(1)} •{' '}
                  {item.owner}
                </p>
              </div>
              <div className="text-sm text-gray-400">{item.lastPlayed}</div>
            </div>)}
        </div>}
    </div>;
}