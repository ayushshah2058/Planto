// Self-contained SVG plant illustrations so the site works without external image files.
// To use real photos later, add `image` to a plant in data/plants.js and render <img> instead.
const Leaf = ({ d, fill, opacity = 1 }) => <path d={d} fill={fill} opacity={opacity} />;

function Pot({ color }) {
  return (
    <g>
      <path d="M62 142h76l-8 48a8 8 0 0 1-8 6H78a8 8 0 0 1-8-6l-8-48Z" fill={color} />
      <rect x="58" y="136" width="84" height="12" rx="6" fill={color} />
      <rect x="58" y="136" width="84" height="12" rx="6" fill="rgba(255,255,255,0.25)" />
      <ellipse cx="100" cy="196" rx="34" ry="4" fill="rgba(0,0,0,0.25)" />
    </g>
  );
}

const art = {
  leafy: () => (
    <g>
      <Leaf d="M100 140C60 128 40 90 56 52c36 8 56 44 44 88Z" fill="#3f8f35" />
      <Leaf d="M100 140c40-12 62-50 46-88-36 8-56 44-46 88Z" fill="#58b043" />
      <Leaf d="M100 142C82 110 84 70 100 28c18 40 18 80 0 114Z" fill="#7ccd5f" />
      <Leaf d="M100 142C70 132 36 118 24 88c34-6 66 12 76 54Z" fill="#2f7a2b" opacity="0.9" />
      <Leaf d="M100 142c30-10 64-24 76-54-34-6-66 12-76 54Z" fill="#4aa23b" opacity="0.9" />
      <path d="M100 142V32" stroke="#c8f0a8" strokeWidth="1.5" opacity="0.6" />
    </g>
  ),
  snake: () => (
    <g>
      <Leaf d="M84 142c-10-40-8-80 4-112 12 34 12 76 4 112Z" fill="#2f7a2b" />
      <Leaf d="M100 142c-6-50-2-96 14-124 10 40 8 90-2 124Z" fill="#58b043" />
      <Leaf d="M118 142c2-34 12-62 28-82 2 34-6 62-20 82Z" fill="#3f8f35" />
      <Leaf d="M70 142c-14-24-18-48-14-70 14 20 20 44 18 70Z" fill="#4aa23b" />
    </g>
  ),
  aloe: () => (
    <g>
      <Leaf d="M100 140C80 110 74 76 84 40c14 28 22 62 16 100Z" fill="#3f8f35" />
      <Leaf d="M100 140c20-30 26-64 16-100-14 28-22 62-16 100Z" fill="#58b043" />
      <Leaf d="M100 140C66 124 44 98 40 66c30 10 54 36 60 74Z" fill="#4aa23b" />
      <Leaf d="M100 140c34-16 56-42 60-74-30 10-54 36-60 74Z" fill="#2f7a2b" />
      <Leaf d="M100 140c-6-34-4-70 0-100 6 30 6 66 0 100Z" fill="#8fdc6e" />
    </g>
  ),
  monstera: () => (
    <g>
      <path d="M100 142c-34-2-62-24-66-58 34-8 66 14 66 58Z" fill="#1f5f2a" />
      <path d="M100 142c34-2 62-24 66-58-34-8-66 14-66 58Z" fill="#2c7a35" />
      <path d="M100 138C74 114 70 70 100 34c30 36 26 80 0 104Z" fill="#3f9a42" />
      <path d="M86 70l10 6M84 94l12 4M114 70l-10 6M116 94l-12 4" stroke="#101a14" strokeWidth="5" strokeLinecap="round" />
      <path d="M100 138V40" stroke="#bfe9a8" strokeWidth="1.5" opacity="0.5" />
    </g>
  ),
  cactus: () => (
    <g>
      <rect x="84" y="40" width="32" height="104" rx="16" fill="#2f8a52" />
      <path d="M84 100H70a10 10 0 0 1-10-10V76a8 8 0 0 1 16 0v10h8Z" fill="#3aa163" />
      <path d="M116 88h14a10 10 0 0 0 10-10V64a8 8 0 0 0-16 0v10h-8Z" fill="#3aa163" />
      <path d="M100 44v98M92 50v90M108 50v90" stroke="#1d6b3c" strokeWidth="1.5" opacity="0.6" />
      <circle cx="100" cy="34" r="6" fill="#f472b6" />
    </g>
  ),
  lily: () => (
    <g>
      <Leaf d="M100 142C66 132 44 104 44 72c34 6 54 36 56 70Z" fill="#245f2e" />
      <Leaf d="M100 142c34-10 56-38 56-70-34 6-54 36-56 70Z" fill="#2f7a2b" />
      <Leaf d="M100 142C84 112 84 80 100 52c16 28 16 60 0 90Z" fill="#3f8f35" />
      <path d="M100 142V62" stroke="#e8f5df" strokeWidth="2" />
      <path d="M100 62c-14-4-20-20-14-36 16 6 22 20 14 36Z" fill="#fdfdf8" />
      <path d="M100 30v30" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
};

export default function PlantArt({ type = 'leafy', potColor = '#e9e4df', className = '' }) {
  const Art = art[type] || art.leafy;
  return (
    <svg
      viewBox="0 0 200 210"
      className={className}
      role="img"
      aria-label={`${type} plant illustration`}
    >
      <Art />
      <Pot color={potColor} />
    </svg>
  );
}
