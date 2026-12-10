import { Link } from 'react-router-dom';
import PlantArt from './PlantArt.jsx';
import { BagIcon } from './Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatNRs } from '../utils/billing.js';

export default function PlantCard({ plant }) {
  const { addToCart } = useCart();
  return (
    <article className="group relative mt-16 rounded-3xl glass p-5 pt-24 transition hover:-translate-y-1 hover:border-leaf-500/40">
      <Link
        to={`/plants/${plant.id}`}
        className="absolute -top-16 left-1/2 w-36 -translate-x-1/2 transition group-hover:scale-105 sm:w-40"
        aria-label={`View ${plant.name}`}
      >
        <PlantArt type={plant.art} potColor={plant.potColor} className="drop-shadow-xl" />
      </Link>

      {plant.tag && (
        <span className="absolute right-4 top-4 rounded-full bg-leaf-500/20 px-3 py-1 text-[11px] font-medium text-leaf-300">
          {plant.tag}
        </span>
      )}

      <Link to={`/plants/${plant.id}`}>
        <h3 className="text-lg font-medium hover:text-leaf-300">{plant.name}</h3>
      </Link>
      <p className="mt-1 line-clamp-2 text-xs text-white/60">{plant.description}</p>

      <div className="mt-4 flex items-center justify-between">
        <p className="font-semibold">{formatNRs(plant.price)}</p>
        <button
          onClick={() => addToCart(plant)}
          className="icon-btn"
          aria-label={`Add ${plant.name} to cart`}
          title="Add to cart"
        >
          <BagIcon />
        </button>
      </div>
    </article>
  );
}
