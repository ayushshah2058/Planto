import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import PlantCard from '../components/PlantCard.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { CATEGORIES, plants } from '../data/plants.js';

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'All';
  const q = params.get('q') || '';
  const sort = params.get('sort') || 'featured';

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value && value !== 'All' && value !== 'featured') next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    let r = plants.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!q || `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q.toLowerCase()))
    );
    if (sort === 'low') r = [...r].sort((a, b) => a.price - b.price);
    if (sort === 'high') r = [...r].sort((a, b) => b.price - a.price);
    if (sort === 'rating') r = [...r].sort((a, b) => b.rating - a.rating);
    return r;
  }, [category, q, sort]);

  return (
    <div className="container-x py-12">
      <SectionTitle sub="Free delivery on orders above NRs 500">Shop Plants</SectionTitle>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => update('category', c)}
              className={`rounded-full px-4 py-1.5 text-sm transition ${
                category === c ? 'bg-leaf-500 font-semibold text-forest-950' : 'glass hover:border-leaf-500/50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <input
            value={q}
            onChange={(e) => update('q', e.target.value)}
            placeholder="Search…"
            aria-label="Search plants"
            className="input sm:w-48"
          />
          <select
            value={sort}
            onChange={(e) => update('sort', e.target.value)}
            aria-label="Sort"
            className="input w-auto [&>option]:text-black"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="py-20 text-center text-white/60">No plants match your search.</p>
      ) : (
        <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <PlantCard key={p.id} plant={p} />
          ))}
        </div>
      )}
    </div>
  );
}
