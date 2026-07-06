function Card({ children, className = '' }) {
  return (
    <div className={`rounded-[20px] border border-slate-200 bg-white/80 p-6 shadow-soft backdrop-blur-lg ${className}`}>
      {children}
    </div>
  );
}

export default Card;
