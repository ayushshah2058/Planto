export default function SectionTitle({ children, sub }) {
  return (
    <div className="mb-10 text-center">
      <h2 className="relative inline-block px-5 py-1 text-2xl font-semibold sm:text-3xl">
        <span className="absolute left-0 top-0 h-full w-3 rounded-bl-lg border-b-2 border-l-2 border-leaf-500" />
        <span className="absolute right-0 top-0 h-full w-3 rounded-tr-lg border-r-2 border-t-2 border-leaf-500" />
        {children}
      </h2>
      {sub && <p className="mx-auto mt-3 max-w-xl text-sm text-white/60">{sub}</p>}
    </div>
  );
}
