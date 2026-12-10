import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LeafLogo } from './Icons.jsx';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const subscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setEmail('');
  };

  return (
    <footer className="mt-24 border-t border-white/10 bg-forest-950/60 no-print">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1.4fr]">
        <div>
          <div className="flex items-center gap-2">
            <LeafLogo size={40} />
            <span className="text-3xl font-semibold text-white/90">Planto.</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Fresh, healthy indoor plants delivered to your door across Nepal. Free delivery on orders above NRs 500.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link className="hover:text-leaf-300" to="/">Home</Link></li>
            <li><Link className="hover:text-leaf-300" to="/shop">Type's of plants</Link></li>
            <li><Link className="hover:text-leaf-300" to="/contact">Contact</Link></li>
            <li><Link className="hover:text-leaf-300" to="/about">Privacy</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">For Every Update.</h3>
          <form onSubmit={subscribe} className="mt-4 flex overflow-hidden rounded-lg border border-white/20 bg-white/5">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              aria-label="Email address"
              className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm outline-none placeholder:text-white/40"
            />
            <button className="bg-white px-4 text-xs font-bold uppercase text-forest-950 hover:bg-leaf-300">
              Subscribe
            </button>
          </form>
          {done && <p className="mt-2 text-xs text-leaf-300">Thanks for subscribing!</p>}
        </div>
      </div>

      <div className="container-x flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/60 sm:flex-row">
        <div className="flex gap-6 font-semibold text-white/80">
          <a href="#" aria-label="Facebook">FB</a>
          <a href="#" aria-label="Twitter">TW</a>
          <a href="#" aria-label="LinkedIn">LI</a>
        </div>
        <p>planto © all right reserve</p>
      </div>
    </footer>
  );
}
