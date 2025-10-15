import { useState, useEffect } from 'react';
import { Mic, Settings, Volume1, Award, Zap, Star, TrendingUp } from 'lucide-react';
export function KaraokeMode() {
  const [currentLine] = useState(3);
  const [pitchAccuracy, setPitchAccuracy] = useState(85);
  const [streak, setStreak] = useState(12);
  const [liveScore, setLiveScore] = useState(87);
  const [isRecording, setIsRecording] = useState(true);
  const [pitchData, setPitchData] = useState(Array(20).fill(0).map(() => Math.random() * 100));
  
  useEffect(() => {
    const interval = setInterval(() => {
      setPitchData(prev => [...prev.slice(1), Math.random() * 100]);
      setPitchAccuracy(prev => Math.max(70, Math.min(100, prev + (Math.random() - 0.5) * 4)));
      setLiveScore(prev => Math.max(60, Math.min(100, prev + (Math.random() - 0.5) * 2)));
    }, 200);
    return () => clearInterval(interval);
  }, []);
  const lyrics = [
    { text: "Im inlove with the shape of you", confidence: 92 },
    { text: 'We push and pull like a magnet do', confidence: 88 },
    { text: 'Although my heart is falling too', confidence: 95 },
    { text: 'Im in love with your body', confidence: 91 },
    { text: 'And last night you were in my room', confidence: 87 },
    { text: "And now my bedsheets smell like you", confidence: 89 },
    { text: 'Every day discovering something brand new', confidence: 93 },
    { text: "I'm in love with your body", confidence: 90 }
  ];
  return <div className="flex flex-col h-full">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-1">Shape of You</h1>
        <p className="text-gray-400">Ed Sheeran • ÷ (Divide)</p>
      </div>
      <div className="flex gap-8">
        <div className="w-1/3">
          <div className="bg-gray-900 p-4 rounded-lg border border-gray-800 mb-4">
            <div className="aspect-square bg-gray-800 mb-4 flex items-center justify-center relative overflow-hidden rounded">
              <img src="https://upload.wikimedia.org/wikipedia/en/4/45/Shape_Of_You_%28Official_Single_Cover%29_by_Ed_Sheeran.png" alt="Shape of You - Ed Sheeran" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black bg-opacity-30"></div>
              <img src="https://i.scdn.co/image/ab6761610000e5eb8ae7f2aaa9817a704a87ea36" alt="Ed Sheeran" className="w-16 h-16 rounded-full object-cover z-10 border-2 border-white" />
            </div>
            <div className="flex justify-between items-center mb-4">
              <div className="text-xl font-bold">Your Score</div>
              <div className="text-2xl font-bold text-green-500">87</div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="text-yellow-400" size={16} />
                  <span className="text-sm font-medium">Live Score</span>
                </div>
                <div className="text-2xl font-bold text-green-400">{Math.round(liveScore)}</div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Star className="text-blue-400" size={16} />
                  <span className="text-sm font-medium">Streak</span>
                </div>
                <div className="text-lg font-bold text-blue-400">{streak}</div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="text-sm">Pitch</div>
                  <div className="text-sm font-bold text-green-400">{Math.round(pitchAccuracy)}%</div>
                </div>
                <div className="bg-gray-800 h-3 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-green-400 h-3 rounded-full transition-all duration-300" 
                    style={{ width: `${pitchAccuracy}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="text-sm font-medium">Real-time Pitch</div>
                <div className="h-16 bg-gray-800 rounded flex items-end gap-1 p-2">
                  {pitchData.map((value, i) => (
                    <div 
                      key={i} 
                      className={`flex-1 rounded-t transition-all duration-200 ${
                        i === pitchData.length - 1 ? 'bg-green-400' : 'bg-gray-600'
                      }`}
                      style={{ height: `${value}%` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg border border-gray-800">
            <h3 className="font-bold mb-4">Karaoke Settings</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Volume1 size={18} />
                  <span>Vocal Reduction</span>
                </div>
                <div className="w-20 h-1 bg-gray-700 rounded-full">
                  <div className="bg-white h-1 w-4/5 rounded-full"></div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Mic size={18} />
                  <span>Microphone Volume</span>
                </div>
                <div className="w-20 h-1 bg-gray-700 rounded-full">
                  <div className="bg-white h-1 w-3/4 rounded-full"></div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Settings size={18} />
                  <span>Difficulty</span>
                </div>
                <select className="bg-gray-800 border border-gray-700 rounded text-sm px-2 py-1">
                  <option>Medium</option>
                </select>
              </div>
              <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-full font-medium flex items-center justify-center gap-2">
                <Award size={18} />
                <span>Share Score</span>
              </button>
            </div>
          </div>
        </div>
        <div className="flex-1 flex flex-col">
          <div className="flex-1 bg-gray-900 p-8 rounded-lg border border-gray-800 flex flex-col items-center justify-center mb-4 relative overflow-hidden">
            {isRecording && (
              <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-500 px-3 py-1 rounded-full">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">LIVE</span>
              </div>
            )}
            
            <div className="w-full max-w-3xl space-y-6">
              {lyrics.map((line, index) => {
                const isCurrent = index === currentLine;
                const confidence = line.confidence;
                return (
                  <div key={index} className={`text-center transition-all duration-500 relative ${
                    isCurrent 
                      ? 'text-green-400 scale-110 text-3xl font-bold' 
                      : index === currentLine - 1 || index === currentLine + 1 
                        ? 'text-gray-300 text-xl' 
                        : 'text-gray-600 text-lg'
                  }`}>
                    {isCurrent && (
                      <div className="absolute -inset-4 bg-green-500/10 rounded-lg animate-pulse"></div>
                    )}
                    <div className="relative">
                      {line.text}
                      {isCurrent && (
                        <div className="flex items-center justify-center gap-2 mt-2">
                          <TrendingUp size={16} className="text-green-400" />
                          <span className="text-sm text-green-400 font-medium">{confidence}% match</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-black/50 backdrop-blur-sm rounded-lg p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-300">Next: "Every beat and every sound"</span>
                  <div className="flex items-center gap-2">
                    <Mic size={14} className={isRecording ? 'text-green-400' : 'text-gray-400'} />
                    <span className={isRecording ? 'text-green-400' : 'text-gray-400'}>Listening...</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="h-32 bg-gray-900 rounded-lg border border-gray-800 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsRecording(!isRecording)}
                  className={`p-2 rounded-full transition-colors ${
                    isRecording ? 'bg-red-500 hover:bg-red-600' : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                >
                  <Mic size={16} className="text-white" />
                </button>
                <div className="text-sm">
                  <div className="font-medium">Karaoke Mode Active</div>
                  <div className="text-gray-400">Pitch detection: {isRecording ? 'ON' : 'OFF'}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <div className="text-lg font-bold text-green-400">Perfect!</div>
                  <div className="text-xs text-gray-400">+50 points</div>
                </div>
              </div>
            </div>
            
            <div className="w-full">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-gray-400">1:21</span>
                <span className="text-xs text-green-400 font-medium">Karaoke Progress</span>
                <span className="text-xs text-gray-400">3:47</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-green-500 via-green-400 to-blue-500 rounded-full"></div>
                <div className="absolute top-0 left-1/3 transform -translate-x-1/2 w-4 h-4 bg-white rounded-full border-2 border-green-400 shadow-lg"></div>
                {Array(8).fill(0).map((_, i) => (
                  <div 
                    key={i} 
                    className={`absolute top-0 h-full w-0.5 rounded-full ${
                      i < 3 ? 'bg-green-400' : 'bg-gray-600'
                    }`} 
                    style={{ left: `${(i + 1) * 10}%` }}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}