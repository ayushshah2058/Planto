import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container-x py-28 text-center">
      <p className="text-6xl font-semibold text-leaf-400">404</p>
      <p className="mt-3 text-white/70">This page has wilted away.</p>
      <Link to="/" className="btn-outline mt-6">Back home</Link>
    </div>
  );
}
