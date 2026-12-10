import SectionTitle from '../components/SectionTitle.jsx';

const points = [
  ['Healthy, hand-picked', 'Every plant is checked before it leaves our nursery.'],
  ['Careful delivery', 'Packed to survive Nepal’s roads. Free delivery above NRs 500.'],
  ['Care guidance', 'Light and water tips on every plant, so beginners succeed.'],
];

export default function About() {
  return (
    <div className="container-x py-12">
      <SectionTitle>About Planto</SectionTitle>
      <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-white/70">
        Planto helps people bring nature indoors. We grow and source easy-care houseplants and deliver them across Nepal, so every home and office can breathe a little fresher.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {points.map(([t, d]) => (
          <div key={t} className="glass rounded-3xl p-6">
            <h3 className="font-semibold text-leaf-300">{t}</h3>
            <p className="mt-2 text-sm text-white/70">{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
