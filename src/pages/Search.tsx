import { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';
export function Search() {
  const [searchTerm, setSearchTerm] = useState('');
  // Mock categories with updated images
  const categories = [{
    name: 'Podcasts',
    color: 'from-purple-600 to-purple-400',
    image: 'https://i.scdn.co/image/ab6765630000ba8a9417936d038e7a2f8dee2554'
  }, {
    name: 'Live Events',
    color: 'from-orange-600 to-orange-400',
    image: 'https://concerts.spotifycdn.com/images/live-events_category-image.jpg'
  }, {
    name: 'Made for You',
    color: 'from-blue-600 to-blue-400',
    image: 'https://t.scdn.co/images/ea364e99656e46a096ea1df50f581efe'
  }, {
    name: 'New Releases',
    color: 'from-green-600 to-green-400',
    image: 'https://i.scdn.co/image/ab67706f000000027ea4d505212b9de1f72c5112'
  }, {
    name: 'Pop',
    color: 'from-pink-600 to-pink-400',
    image: 'https://i.scdn.co/image/ab67fb8200005cafa862ab80dd85682b37c4e768'
  }, {
    name: 'Hip-Hop',
    color: 'from-yellow-600 to-yellow-400',
    image: 'https://i.scdn.co/image/ab67fb8200005caf7e11c8413dc33c00740579c1'
  }, {
    name: 'Rock',
    color: 'from-red-600 to-red-400',
    image: 'https://i.scdn.co/image/ab67fb8200005cafae7e69beb88f16969641b53e'
  }, {
    name: 'Latin',
    color: 'from-teal-600 to-teal-400',
    image: 'https://i.scdn.co/image/ab67fb8200005cafa1a252e3a815b65778d8c2aa'
  }, {
    name: 'Dance/Electronic',
    color: 'from-indigo-600 to-indigo-400',
    image: 'https://i.scdn.co/image/ab67fb8200005cafb73c8e24aa0fce0b222a07af'
  }, {
    name: 'Indie',
    color: 'from-gray-600 to-gray-400',
    image: 'https://i.scdn.co/image/ab67fb8200005cafa1a252e3a815b65778d8c2aa'
  }, {
    name: 'Karaoke',
    color: 'from-green-600 to-blue-400',
    image: 'https://i.scdn.co/image/ab67706f00000002ccd0d6177bfd596a28c01f1c'
  }, {
    name: 'Workout',
    color: 'from-red-600 to-pink-400',
    image: 'https://i.scdn.co/image/ab67706f000000029249b35f23fb596b6f006a15'
  }];
  return <div>
      <div className="mb-8">
        <div className="relative">
          <input type="text" placeholder="What do you want to listen to?" className="bg-gray-800 text-white w-full py-3 pl-12 pr-4 rounded-full focus:outline-none focus:ring-2 focus:ring-white" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
            <SearchIcon size={20} className="text-gray-400" />
          </div>
        </div>
      </div>
      <h2 className="text-2xl font-bold mb-6">Browse all</h2>
      <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-6">
        {categories.map((category, index) => <div key={index} className="aspect-square rounded-lg overflow-hidden relative cursor-pointer">
            <img src={category.image} alt={category.name} className="absolute inset-0 w-full h-full object-cover" onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.onerror = null;
          target.src = 'https://misc.scdn.co/liked-songs/liked-songs-300.png';
        }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70"></div>
            <h3 className="absolute left-4 bottom-4 text-xl font-bold">
              {category.name}
            </h3>
          </div>)}
      </div>
    </div>;
}