import { useState } from 'react';
import { Play, Pause, Clock, Heart } from 'lucide-react';
export function LikedSongs() {
  const [isPlaying, setIsPlaying] = useState(false);
  // Mock liked songs data with updated images
  const likedSongs = [{
    id: 1,
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    album: 'A Night at the Opera',
    duration: '5:55',
    dateAdded: '2023-12-10',
    image: 'https://upload.wikimedia.org/wikipedia/en/4/4d/Queen_A_Night_At_The_Opera.png'
  }, {
    id: 2,
    title: "Don't Stop Believin'",
    artist: 'Journey',
    album: 'Escape',
    duration: '4:11',
    dateAdded: '2023-12-15',
    image: 'https://i.scdn.co/image/ab67616d0000b2739e2f95ae77cf436017ada9cb'
  }, {
    id: 3,
    title: 'Hotel California',
    artist: 'Eagles',
    album: 'Hotel California',
    duration: '6:30',
    dateAdded: '2024-01-05',
    image: 'https://upload.wikimedia.org/wikipedia/en/4/49/Hotelcalifornia.jpg'
  }, {
    id: 4,
    title: "Sweet Child O' Mine",
    artist: "Guns N' Roses",
    album: 'Appetite for Destruction',
    duration: '5:56',
    dateAdded: '2024-01-20',
    image: 'https://upload.wikimedia.org/wikipedia/en/6/60/GunsnRosesAppetiteforDestructionalbumcover.jpg'
  }, {
    id: 5,
    title: 'Stairway to Heaven',
    artist: 'Led Zeppelin',
    album: 'Led Zeppelin IV',
    duration: '8:02',
    dateAdded: '2024-02-03',
    image: 'https://upload.wikimedia.org/wikipedia/en/2/26/Led_Zeppelin_-_Led_Zeppelin_IV.jpg'
  }];
  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };
  return <div>
      <div className="flex items-center gap-6 mb-8">
        <div className="w-52 h-52 relative shadow-lg overflow-hidden rounded">
          <img src="https://misc.scdn.co/liked-songs/liked-songs-640.png" alt="Liked Songs" className="w-full h-full object-cover" onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.onerror = null;
          target.src = 'https://misc.scdn.co/liked-songs/liked-songs-300.png';
        }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <Heart size={64} fill="white" className="drop-shadow-lg" />
          </div>
        </div>
        <div>
          <div className="text-sm uppercase mb-2">Playlist</div>
          <h1 className="text-7xl font-bold mb-6">Liked Songs</h1>
          <div className="flex items-center gap-1 text-sm">
            <span className="font-bold">You</span>
            <span className="mx-1">•</span>
            <span>{likedSongs.length} songs</span>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-b from-gray-900 to-transparent p-4 rounded-lg mb-6">
        <button className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg mr-4" onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? <Pause size={28} fill="white" /> : <Play size={28} fill="white" />}
        </button>
      </div>
      <div className="mb-2 px-4 grid grid-cols-12 text-gray-400 text-sm">
        <div className="col-span-1 flex justify-center">#</div>
        <div className="col-span-5">Title</div>
        <div className="col-span-3">Album</div>
        <div className="col-span-2">Date added</div>
        <div className="col-span-1 flex justify-center">
          <Clock size={16} />
        </div>
      </div>
      <div className="space-y-2">
        {likedSongs.map((song, index) => <div key={song.id} className="px-4 py-2 grid grid-cols-12 items-center hover:bg-gray-800 rounded-md group">
            <div className="col-span-1 flex justify-center">
              <span className="group-hover:hidden">{index + 1}</span>
              <button className="hidden group-hover:block text-white">
                <Play size={16} />
              </button>
            </div>
            <div className="col-span-5 flex items-center gap-3">
              <img src={song.image} alt={song.title} className="w-10 h-10 object-cover rounded flex-shrink-0" onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.onerror = null;
            target.src = 'https://misc.scdn.co/liked-songs/liked-songs-300.png';
          }} />
              <div>
                <div className="font-medium">{song.title}</div>
                <div className="text-sm text-gray-400">{song.artist}</div>
              </div>
            </div>
            <div className="col-span-3 text-gray-400">{song.album}</div>
            <div className="col-span-2 text-gray-400 text-sm">
              {formatDate(song.dateAdded)}
            </div>
            <div className="col-span-1 flex justify-center text-gray-400">
              {song.duration}
            </div>
          </div>)}
      </div>
    </div>;
}