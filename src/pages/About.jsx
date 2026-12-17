import { Mail } from 'lucide-react';
import useTitle from '../hooks/useTitle.js';

const TEAM = [
  { name: 'Fiza', email: 'fiza2506b@aptechorangi.com' },
  { name: 'Ayesha', email: 'Ayesha2506b@aptechorangi.com' },
  { name: 'Saira', email: 'Saira2506b@aptechorangi.com' },
];

export default function About() {
  useTitle('About us');
  return (
    <>
      <header className="page-head">
        <span className="eyebrow">About us</span>
        <h1>Nextag</h1>
        <p>
          This website has been created for showcasing different brands of women’s and men’s bags and wallets.
          Our goal is to provide a clean, modern, and user-friendly interface so customers can easily browse and explore various collections.
        </p>
      </header>

      <section className="container section">
        <header className="section-head"><span className="eyebrow">The team</span><h2>Say hello</h2></header>
        <div className="team">
          {TEAM.map((m) => (
            <a key={m.email} className="team-card" href={`mailto:${m.email}`}>
              <span className="avatar">{m.name[0]}</span>
              <strong>{m.name}</strong>
              <span className="muted small"><Mail size={14} /> {m.email}</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
