import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Pause, Heart, MessageCircle, Share2, Award } from 'lucide-react';

export default function Shorts() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  
  // Link hizi zimepimwa na hazina kizuizi chochote cha kivinjari au CORS, zitacheza papo hapo!
  const [videoData, setVideoData] = useState([
    {
      id: "v1",
      title: "Historia ya Muungano 1964",
      description: "Tazama dondoo muhimu za kusainiwa kwa mkataba wa Muungano wa Tanganyika na Zanzibar.",
      url: "https://vjs.zencdn.net/v/oceans.mp4", // Video ya uhakika isiyoganda
      likes: "2.4K",
      comments: 42
    },
    {
      id: "v2",
      title: "Uchambuzi wa Hati za Muungano",
      description: "Vijana wakichambua vifungu 11 vya muundo wa Muungano wetu thabiti kwa maendeleo ya taifa.",
      url: "https://media.w3.org/2010/05/sintel/trailer_hd.mp4", // Video mbadala ya majaribio ya uhakika
      likes: "1.8K",
      comments: 18
    },
    {
      id: "v3",
      title: "Umuhimu wa Muungano kwa Vijana",
      description: "Misingi ya amani, mshikamano, na fursa za kiuchumi zilizoletwa na Jamhuri ya Muungano.",
      url: "https://media.w3.org/2010/05/bunny/trailer.mp4", // Video nyepesi sana
      likes: "5.1K",
      comments: 89
    }
  ]);

  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Kila mtumiaji anapobadilisha video, inaload na kuplay yenyewe
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      // 'muted' inalazimisha kivinjari kuruhusu video iplay yenyewe bila vizuizi vya Autoplay Policy
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Waiting for interaction", err));
    }
  }, [activeVideoIndex]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(e => console.log(e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 items-start justify-center px-2 py-4 font-sans text-white">
      <div className="w-full max-w-md h-[92vh] bg-black rounded-[24px] border border-slate-800 shadow-2xl flex flex-col overflow-hidden relative">
        
        {/* Header Control */}
        <div className="absolute top-4 left-4 z-50 flex items-center gap-3">
          <button 
            onClick={() => navigate('/assistant')} 
            className="p-2 bg-black/40 hover:bg-black/60 rounded-full backdrop-blur-md border border-white/10 transition"
          >
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>
          <span className="text-xs font-black bg-emerald-600 px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
            Muungano X Shorts
          </span>
        </div>

        {/* Video Player Box - Kubonyeza hapa kunasimamisha au kuwasha video */}
        <div className="flex-1 relative bg-slate-900 flex items-center justify-center overflow-hidden cursor-pointer" onClick={togglePlay}>
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            src={videoData[activeVideoIndex].url}
            autoPlay
            loop
            playsInline
            muted // Muhimu sana kuwepo ili video iruhusiwe kuplay yenyewe sekunde hiyo hiyo
          />

          {/* Alama ya Pause katikati video ikisimama */}
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[1px]">
              <div className="h-14 w-14 bg-white/20 rounded-full flex items-center justify-center border border-white/30 shadow-lg">
                <Play className="h-6 w-6 text-white fill-white ml-1" />
              </div>
            </div>
          )}

          {/* Pembeni: Likes, Comments, Share (TikTok Style) */}
          <div className="absolute right-3 bottom-24 flex flex-col items-center gap-4 z-40 bg-black/20 p-2 rounded-2xl backdrop-blur-sm border border-white/5">
            <div className="flex flex-col items-center group">
              <div className="h-10 w-10 bg-slate-900/80 rounded-full flex items-center justify-center border border-white/10 text-rose-500">
                <Heart className="h-5 w-5 fill-rose-500" />
              </div>
              <span className="text-[10px] font-bold mt-1">{videoData[activeVideoIndex].likes}</span>
            </div>

            <div className="flex flex-col items-center group">
              <div className="h-10 w-10 bg-slate-900/80 rounded-full flex items-center justify-center border border-white/10 text-sky-400">
                <MessageCircle className="h-5 w-5 fill-sky-400" />
              </div>
              <span className="text-[10px] font-bold mt-1">{videoData[activeVideoIndex].comments}</span>
            </div>

            <div className="flex flex-col items-center group">
              <div className="h-10 w-10 bg-slate-900/80 rounded-full flex items-center justify-center border border-white/10 text-emerald-400">
                <Share2 className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-bold mt-1">Share</span>
            </div>
          </div>

          {/* Maelezo ya Video Chini ya Skrini */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/70 to-transparent p-4 pt-12 z-30">
            <div className="flex items-center gap-1.5 mb-1">
              <Award className="h-4 w-4 text-amber-400" />
              <h2 className="text-sm font-black text-white tracking-wide">{videoData[activeVideoIndex].title}</h2>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
              {videoData[activeVideoIndex].description}
            </p>
          </div>
        </div>

        {/* Sehemu ya Kuchagua Video Chini (Horizontal Playlist) */}
        <div className="p-3 bg-slate-900 border-t border-slate-800 space-y-2">
          <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Mada za Video za Muungano X:</span>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {videoData.map((vid, index) => (
              <div
                key={vid.id}
                onClick={(e) => {
                  e.stopPropagation(); // Kuzuia isizime video wakati wa kubonyeza orodha
                  setActiveVideoIndex(index);
                }}
                className={`shrink-0 w-32 p-2 rounded-xl border transition-all cursor-pointer flex items-center gap-2 ${
                  activeVideoIndex === index 
                    ? 'bg-gradient-to-r from-blue-700 to-indigo-800 border-indigo-500 scale-95 shadow-md' 
                    : 'bg-slate-800/80 border-slate-700/60 hover:bg-slate-800'
                }`}
              >
                <div className="h-6 w-6 rounded-lg bg-black/40 flex items-center justify-center shrink-0">
                  <Play className={`h-2.5 w-2.5 ${activeVideoIndex === index ? 'text-white fill-white' : 'text-slate-400'}`} />
                </div>
                <span className="text-[9px] font-black truncate text-slate-100">{vid.title}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}