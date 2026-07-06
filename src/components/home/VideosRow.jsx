import Card from '../../components/ui/Card.jsx';

function VideosRow({ videos }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 -mx-1">
      {videos.map((v) => (
        <Card key={v.id} className="min-w-[220px] flex-shrink-0">
          <div className="h-28 w-full rounded-md bg-slate-100" />
          <div className="mt-3">
            <p className="text-sm font-semibold">{v.title}</p>
            <p className="text-xs text-slate-500 mt-1">{v.duration}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}

export default VideosRow;
