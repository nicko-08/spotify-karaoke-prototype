
import { Play, Pause } from 'lucide-react';
interface HomeProps {
  setCurrentSong: (song: any) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export function Home({
  setCurrentSong,
  isPlaying,
  setIsPlaying
}: HomeProps) {
  // Mock data for playlists
  const playlists = [{
    id: 1,
    name: "Today's Top Hits",
    description: 'Ed Sheeran is on top of the Hottest 50!',
    image: 'https://i.scdn.co/image/ab67706f00000002b0fe40a6e1692822f5a9d8f1'
  }, {
    id: 2,
    name: 'Discover Weekly',
    description: 'Your weekly mixtape of fresh music',
    image: 'https://newjams-images.scdn.co/image/ab676477000033ad/dt/v3/discover-weekly/aAbca4VNfzWuUCQ_FGiEFA==/bmVuZW5lbmVuZW5lbmVuZQ=='
  }, {
    id: 3,
    name: 'Release Radar',
    description: 'Catch all the latest music from artists you follow',
    image: 'https://i.scdn.co/image/ab67706f0000000254473de875fae686dd03c2a8'
  }, {
    id: 4,
    name: 'Rock Classics',
    description: 'Rock legends & epic songs',
    image: 'https://i.scdn.co/image/ab67706f00000002fe6d8d1019d5b302213e3730'
  }, {
    id: 5,
    name: 'Chill Hits',
    description: 'Kick back to the best new and recent chill hits',
    image: 'https://i.scdn.co/image/ab67706f000000025f0ff9251e3cfe641160dc31'
  }, {
    id: 6,
    name: 'Karaoke Favorites',
    description: 'Sing along to these popular hits',
    image: 'https://i.scdn.co/image/ab67706f000000025551996f500ba876bda73fa5'
  }];
  // Mock data for karaoke-ready songs
  const songs = [{
    id: 1,
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    album: '÷ (Divide)',
    duration: 227,
    image: 'https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96',
    isLiked: false
  }, {
    id: 2,
    title: 'Despacito',
    artist: 'Luis Fonsi, Daddy Yankee',
    album: 'Vida',
    duration: 231,
    image: 'https://upload.wikimedia.org/wikipedia/en/c/c8/Luis_Fonsi_Feat._Daddy_Yankee_-_Despacito_%28Official_Single_Cover%29.png',
    isLiked: false
  }, {
    id: 3,
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    album: 'A Night at the Opera',
    duration: 355,
    image: 'https://upload.wikimedia.org/wikipedia/en/4/4d/Queen_A_Night_At_The_Opera.png',
    isLiked: true
  }, {
    id: 4,
    title: 'Shallow',
    artist: 'Lady Gaga, Bradley Cooper',
    album: 'A Star Is Born',
    duration: 216,
    image: 'https://i.scdn.co/image/ab67616d0000b273e2d156fdc691f57900134342',
    isLiked: false
  }, {
    id: 5,
    title: "Don't Stop Believin'",
    artist: 'Journey',
    album: 'Escape',
    duration: 251,
    image: 'https://i.scdn.co/image/ab67616d0000b2739e2f95ae77cf436017ada9cb',
    isLiked: true
  }];
  // Handle song selection
  const handleSongSelect = (song: any) => {
    setCurrentSong({
      ...song,
      imageClass: '' // Remove imageClass as we're using real images now
    });
    setIsPlaying(true);
  };
  // Handle play/pause toggle for a specific song
  const handlePlayToggle = (e: React.MouseEvent, song: any) => {
    e.stopPropagation();
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      setCurrentSong({
        ...song,
        imageClass: '' // Remove imageClass as we're using real images now
      });
      setIsPlaying(true);
    }
  };
  return <div>
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Good evening</h2>
        <div className="grid grid-cols-3 gap-4">
          {playlists.slice(0, 6).map(playlist => <button key={playlist.id} className="flex items-center bg-gray-900 bg-opacity-60 hover:bg-gray-800 rounded-md overflow-hidden h-14 transition-colors">
              <img src={playlist.image} alt={playlist.name} className="w-14 h-14 object-cover" onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.onerror = null;
            target.src = 'https://misc.scdn.co/liked-songs/liked-songs-300.png';
          }} />
              <span className="px-4 font-medium truncate">{playlist.name}</span>
            </button>)}
        </div>
      </section>
      <section className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Made For You</h2>
          <button className="text-sm text-gray-400 font-medium hover:underline">
            See all
          </button>
        </div>
        <div className="grid grid-cols-5 gap-6">
          {playlists.slice(0, 5).map(playlist => <div key={playlist.id} className="bg-gray-900 bg-opacity-60 p-4 rounded-md hover:bg-gray-800 transition-colors cursor-pointer">
              <img src={playlist.image} alt={playlist.name} className="aspect-square mb-4 object-cover shadow-lg rounded" onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.onerror = null;
            target.src = 'https://misc.scdn.co/liked-songs/liked-songs-300.png';
          }} />
              <h3 className="font-bold mb-1 truncate">{playlist.name}</h3>
              <p className="text-gray-400 text-sm line-clamp-2">
                {playlist.description}
              </p>
            </div>)}
        </div>
      </section>
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Karaoke-Ready Songs</h2>
          <button className="text-sm text-gray-400 font-medium hover:underline">
            See all
          </button>
        </div>
        <div className="grid grid-cols-5 gap-6">
          {songs.map(song => <div key={song.id} className="bg-gray-900 bg-opacity-60 p-4 rounded-md hover:bg-gray-800 transition-colors cursor-pointer" onClick={() => handleSongSelect(song)}>
              <div className="aspect-square mb-4 shadow-lg relative group">
                <img src={song.image} alt={song.title} className="w-full h-full object-cover rounded" onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.onerror = null;
              target.src = 'https://misc.scdn.co/liked-songs/liked-songs-300.png';
            }} />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black bg-opacity-40 rounded">
                  <button className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center" onClick={e => handlePlayToggle(e, song)}>
                    {isPlaying ? <Pause size={24} fill="white" /> : <Play size={24} fill="white" />}
                  </button>
                </div>
                <div className="absolute top-2 right-2 bg-black bg-opacity-70 rounded-full p-1">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 14C13.1046 14 14 13.1046 14 12C14 10.8954 13.1046 10 12 10C10.8954 10 10 10.8954 10 12C10 13.1046 10.8954 14 12 14Z" fill="white" />
                    <path d="M19 14C20.1046 14 21 13.1046 21 12C21 10.8954 20.1046 10 19 10C17.8954 10 17 10.8954 17 12C17 13.1046 17.8954 14 19 14Z" fill="white" />
                    <path d="M5 14C6.10457 14 7 13.1046 7 12C7 10.8954 6.10457 10 5 10C3.89543 10 3 10.8954 3 12C3 13.1046 3.89543 14 5 14Z" fill="white" />
                  </svg>
                </div>
              </div>
              <h3 className="font-bold mb-1 truncate">{song.title}</h3>
              <p className="text-gray-400 text-sm truncate">{song.artist}</p>
            </div>)}
        </div>
      </section>
    </div>;
}