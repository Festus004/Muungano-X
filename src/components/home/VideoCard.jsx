import { Play, Heart, Bookmark } from 'lucide-react';

function VideoCard({ video }) {
  return (
    <div className="glass-card p-3">
      <div className="video-thumb">
        <img src={`https://picsum.photos/seed/${video.id}/400/230`} alt={video.title} className="w-full h-36 object-cover" />
        <div className="play-overlay">
          <div className="rounded-full bg-white/80 p-3 shadow-lg">
            <Play className="h-5 w-5 text-primary" />
          </div>
        </div>
        <div className="video-duration">{video.duration}</div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <p className="text-sm font-semibold">{video.title}</p>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center p-2 rounded-full bg-white/90 shadow-sm"><Heart className="h-4 w-4 text-red-400" /></button>
          <button className="inline-flex items-center p-2 rounded-full bg-white/90 shadow-sm"><Bookmark className="h-4 w-4 text-slate-700" /></button>
        </div>
      </div>
    </div>
  );
}

export default VideoCard;
