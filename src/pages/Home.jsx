import { useState } from 'react';
import { Link } from 'react-router-dom';
import PlantArt from '../components/PlantArt.jsx';
import PlantCard from '../components/PlantCard.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { BagIcon, ChevronLeft, ChevronRight, PlayIcon, StarIcon } from '../components/Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { getPlant, plants } from '../data/plants.js';
import { formatNRs } from '../utils/billing.js';

const reviews = [
  { name: 'Maxn Raval', text: 'The Snake Plant arrived healthy and perfectly packed. It has made my study room feel so much fresher.', rating: 5 },
  { name: 'Venely K', text: 'Great quality plants and quick delivery in Kathmandu. The care tips on each page are really helpful.', rating: 5 },
  { name: 'Lii Thakur', text: 'Ordered above NRs 500 and delivery was free. Loved the Monstera, it is already growing new leaves.', rating: 4 },
];

const o2Picks = ['snake-plant', 'peace-lily', 'rubber-plant', 'money-plant'].map(getPlant);

function Stars({ n }) {
  return (
    <div className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <StarIcon key={i} filled={i <= n} />
      ))}
    </div>
  );
}

export default function Home() {
  const { addToCart } = useCart();
  const [slide, setSlide] = useState(0);
  const featured = getPlant('calathea-orbifolia');
  const small = getPlant('aloe-vera');
  const fresh = getPlant('cactus-trio');
  const o2 = o2Picks[slide];

  const prev = () => setSlide((s) => (s - 1 + o2Picks.length) % o2Picks.length);
  const next = () => setSlide((s) => (s + 1) % o2Picks.length);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest-950/40 via-transparent to-forest-900" />
        <div className="container-x relative grid items-center gap-10 py-12 lg:grid-cols-[1.3fr_1fr] lg:py-20">
          <div>
            <h1 className="text-5xl font-semibold leading-tight text-white/80 sm:text-6xl lg:text-7xl">
              Breath Natureal
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80">
              Bring calm, clean air and fresh green into your home. Hand-picked indoor plants delivered across Nepal, with free delivery above NRs 500.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link to="/shop" className="btn-outline">Explore</Link>
              <Link to="/shop" className="flex items-center gap-3 text-xs text-white/80 hover:text-leaf-300">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50">
                  <PlayIcon width={14} height={14} />
                </span>
                Live Demo...
              </Link>
            </div>

            <div className="glass mt-10 max-w-xs rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf-500/30 text-sm font-semibold text-leaf-300">A</span>
                <div>
                  <p className="text-sm font-medium">Alena Patel</p>
                  <Stars n={5} />
                </div>
              </div>
              <p className="mt-3 text-xs text-white/70">Beautiful plants and lovely service. My balcony has never looked better!</p>
            </div>
          </div>

          <div className="glass-strong relative mx-auto w-full max-w-sm rounded-3xl p-6 pt-10">
            <PlantArt
              type={featured.art}
              potColor={featured.potColor}
              className="animate-floaty mx-auto -mt-24 w-48 drop-shadow-2xl"
            />
            <p className="mt-4 text-xs text-white/60">Trendy House Plant</p>
            <h2 className="text-xl font-medium">{featured.name}</h2>
            <div className="mt-3 flex items-center justify-between">
              <button onClick={() => addToCart(featured)} className="btn-outline">Buy Now</button>
              <span className="font-semibold">{formatNRs(featured.price)}</span>
            </div>
          </div>
        </div>
      </section>

      {/* TRENDY */}
      <section className="container-x py-12">
        <SectionTitle>Our Trendy plants</SectionTitle>
        <div className="space-y-16">
          {[
            { p: small, title: 'For Small Decs Ai Plat', left: true },
            { p: fresh, title: 'For Fresh Decs Ai Plat', left: false },
          ].map(({ p, title, left }) => (
            <div
              key={p.id}
              className={`glass relative flex flex-col items-center gap-4 rounded-[2.5rem] p-6 sm:p-8 md:min-h-[14rem] md:items-center ${
                left ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              <div className="-mt-20 w-40 shrink-0 md:-mt-12 md:w-56">
                <PlantArt type={p.art} potColor={p.potColor} className="animate-floaty drop-shadow-2xl" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-xs text-white/70">{p.description}</p>
                <p className="mt-3 text-lg font-semibold">{formatNRs(p.price)}</p>
                <div className="mt-3 flex justify-center gap-3 md:justify-start">
                  <Link to={`/plants/${p.id}`} className="btn-outline">Explore</Link>
                  <button onClick={() => addToCart(p)} className="icon-btn h-10 w-10" aria-label={`Add ${p.name} to cart`}>
                    <BagIcon />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TOP SELLING */}
      <section className="container-x py-12">
        <SectionTitle>Our Top Selling</SectionTitle>
        <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {plants.slice(0, 6).map((p) => (
            <PlantCard key={p.id} plant={p} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/shop" className="btn-outline">View all plants</Link>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="container-x py-12">
        <SectionTitle>Customer Review</SectionTitle>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="glass rounded-3xl p-6">
              <figcaption className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-leaf-500/25 font-semibold text-leaf-300">
                  {r.name[0]}
                </span>
                <div>
                  <p className="font-medium">{r.name}</p>
                  <Stars n={r.rating} />
                </div>
              </figcaption>
              <blockquote className="mt-4 text-sm leading-relaxed text-white/70">{r.text}</blockquote>
            </figure>
          ))}
        </div>
      </section>

      {/* BEST O2 */}
      <section className="container-x py-12">
        <SectionTitle>Our Best o2</SectionTitle>
        <div className="glass relative grid items-center gap-6 rounded-[2rem] p-6 sm:p-10 md:grid-cols-2">
          <PlantArt
            type={o2.art}
            potColor={o2.potColor}
            className="animate-floaty mx-auto w-56 drop-shadow-2xl md:w-72"
          />
          <div>
            <h3 className="text-xl font-semibold sm:text-2xl">We Have Small And Best O2 Plants Collection's</h3>
            <p className="mt-4 text-sm font-medium">{o2.name} · {formatNRs(o2.price)}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{o2.description}</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <Link to={`/plants/${o2.id}`} className="btn-outline">Explore</Link>
              <div className="flex items-center gap-3 text-xs text-white/70">
                <button onClick={prev} className="hover:text-leaf-300" aria-label="Previous"><ChevronLeft /></button>
                <span>{String(slide + 1).padStart(2, '0')}/{String(o2Picks.length).padStart(2, '0')}</span>
                <button onClick={next} className="hover:text-leaf-300" aria-label="Next"><ChevronRight /></button>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {o2Picks.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === slide ? 'w-6 bg-white' : 'w-1.5 bg-white/40'}`}
            />
          ))}
        </div>
      </section>
    </>
  );
}
