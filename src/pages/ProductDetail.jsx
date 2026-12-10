import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PlantArt from '../components/PlantArt.jsx';
import PlantCard from '../components/PlantCard.jsx';
import { StarIcon, TruckIcon } from '../components/Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { getPlant, plants } from '../data/plants.js';
import { formatNRs, FREE_DELIVERY_ABOVE } from '../utils/billing.js';

export default function ProductDetail() {
  const { id } = useParams();
  const plant = getPlant(id);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  if (!plant) {
    return (
      <div className="container-x py-24 text-center">
        <p className="text-white/70">Plant not found.</p>
        <Link to="/shop" className="btn-outline mt-6">Back to shop</Link>
      </div>
    );
  }

  const related = plants.filter((p) => p.category === plant.category && p.id !== plant.id).slice(0, 3);

  return (
    <div className="container-x py-12">
      <nav className="mb-6 text-xs text-white/60" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-leaf-300">Home</Link> / <Link to="/shop" className="hover:text-leaf-300">Shop</Link> / {plant.name}
      </nav>

      <div className="glass grid gap-8 rounded-[2rem] p-6 sm:p-10 md:grid-cols-2">
        <div className="flex items-center justify-center rounded-3xl bg-white/5 p-6">
          <PlantArt type={plant.art} potColor={plant.potColor} className="animate-floaty w-64 drop-shadow-2xl md:w-80" />
        </div>

        <div>
          <span className="rounded-full bg-leaf-500/20 px-3 py-1 text-xs text-leaf-300">{plant.category}</span>
          <h1 className="mt-3 text-3xl font-semibold">{plant.name}</h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-white/70">
            <div className="flex">{[1, 2, 3, 4, 5].map((i) => <StarIcon key={i} filled={i <= Math.round(plant.rating)} />)}</div>
            {plant.rating}
          </div>
          <p className="mt-4 text-2xl font-semibold">{formatNRs(plant.price)}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/70">{plant.description}</p>

          <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <div className="glass rounded-xl p-3"><dt className="text-xs text-white/50">Light</dt><dd>{plant.light}</dd></div>
            <div className="glass rounded-xl p-3"><dt className="text-xs text-white/50">Water</dt><dd>{plant.water}</dd></div>
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="glass flex items-center rounded-lg">
              <button className="px-4 py-2 hover:text-leaf-300" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
              <span className="w-8 text-center text-sm" aria-live="polite">{qty}</span>
              <button className="px-4 py-2 hover:text-leaf-300" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity">+</button>
            </div>
            <button className="btn-solid" onClick={() => addToCart(plant, qty)}>Add to Cart</button>
            <button
              className="btn-outline"
              onClick={() => {
                addToCart(plant, qty);
                navigate('/cart');
              }}
            >
              Buy Now
            </button>
          </div>

          <p className="mt-5 flex items-center gap-2 text-xs text-white/60">
            <TruckIcon /> Free delivery on orders above {formatNRs(FREE_DELIVERY_ABOVE)}
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-2 text-xl font-semibold">You may also like</h2>
          <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <PlantCard key={p.id} plant={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
