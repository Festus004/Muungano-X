function Button({ children, variant = 'primary', className = '', ...props }) {
  const baseStyles = 'inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold transition duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-primary/50';

  const variants = {
    primary: 'bg-primary text-white shadow-soft hover:bg-sky-600',
    secondary: 'bg-secondary text-white shadow-soft hover:bg-cyan-600',
    ghost: 'bg-white/80 text-dark-text ring-1 ring-slate-200 hover:bg-white',
  };

  return (
    <button className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </button>
  );
}

export default Button;
