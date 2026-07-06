function SectionTitle({ title, description }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold tracking-tight text-dark-text sm:text-3xl">{title}</h1>
      {description ? <p className="mt-2 text-sm text-slate-600 sm:text-base">{description}</p> : null}
    </div>
  );
}

export default SectionTitle;
