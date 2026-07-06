function BadgePill({ label }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold shadow-sm">
      <span className="h-2 w-2 rounded-full bg-yellow-400 inline-block" />
      {label}
    </div>
  );
}

export default BadgePill;
