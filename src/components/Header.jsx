import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { BagIcon, CloseIcon, LeafLogo, MenuIcon, SearchIcon } from './Icons.jsx';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState('');
  const { count } = useCart();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`);
    setSearching(false);
    setOpen(false);
  };

  const linkClass = ({ isActive }) =>
    `text-sm transition hover:text-leaf-300 ${isActive ? 'text-leaf-300' : 'text-white/90'}`;

  return (
    <header className="sticky top-0 z-40 no-print">
      <div className="glass border-x-0 border-t-0 rounded-none">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2" aria-label="Planto home">
            <LeafLogo />
            <span className="text-lg font-semibold">Planto.</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              className="icon-btn border-transparent"
              onClick={() => setSearching((s) => !s)}
              aria-label="Search plants"
            >
              <SearchIcon />
            </button>
            <Link to="/cart" className="icon-btn relative border-transparent" aria-label={`Cart, ${count} items`}>
              <BagIcon />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-leaf-500 px-1 text-[11px] font-semibold text-forest-950">
                  {count}
                </span>
              )}
            </Link>
            <button
              className="icon-btn border-transparent md:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {searching && (
          <form onSubmit={submit} className="container-x pb-3">
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search plants, e.g. cactus, snake…"
              className="input"
              aria-label="Search"
            />
          </form>
        )}

        {open && (
          <nav className="container-x flex flex-col gap-1 pb-4 md:hidden" aria-label="Mobile">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-white/10 text-leaf-300' : 'text-white/90'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
