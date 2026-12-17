import { useState } from 'react';
import { CheckCircle2, Star } from 'lucide-react';
import useTitle from '../hooks/useTitle.js';
import usePersisted from '../hooks/usePersisted.js';

const LABELS = ['', 'Poor', 'Average', 'Good', 'Very good', 'Excellent'];

export default function Feedback() {
  useTitle('Feedback');
  const [list, setList] = usePersisted('nextag.feedback', []);
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setList((l) => [
      { name: f.get('name'), rating, message: f.get('message'), date: new Date().toISOString() },
      ...l,
    ]);
    setDone(true);
    e.currentTarget.reset();
  };
  const shown = hover || rating;

  return (
    <>
      <header className="page-head">
        <span className="eyebrow">Tell us what you think</span>
        <h1>Give your feedback</h1>
      </header>
      <div className="container narrow">
        {done ? (
          <div className="card-box notice" role="status">
            <CheckCircle2 size={36} strokeWidth={1.4} />
            <h2>Thank you!</h2>
            <p>Your feedback has been saved. Reviews rated 4★ and above appear on the home page.</p>
            <button className="btn btn-ghost" onClick={() => setDone(false)}>Write another</button>
          </div>
        ) : (
          <form onSubmit={submit} className="card-box">
            <div className="form-grid">
              <label>Your name<input name="name" required autoComplete="name" /></label>
              <label>Email address <span className="muted">(optional)</span><input name="email" type="email" autoComplete="email" /></label>
            </div>

            <fieldset className="rating">
              <legend>Rate our website</legend>
              <div onMouseLeave={() => setHover(0)}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <button
                    type="button" key={i}
                    className={'star' + (i <= shown ? ' on' : '')}
                    onMouseEnter={() => setHover(i)}
                    onClick={() => setRating(i)}
                    aria-label={`${i} star${i > 1 ? 's' : ''}`}
                    aria-pressed={rating === i}
                  >
                    <Star size={28} fill={i <= shown ? 'currentColor' : 'none'} />
                  </button>
                ))}
                <span className="muted">{LABELS[shown]}</span>
              </div>
            </fieldset>

            <label>Your feedback<textarea name="message" rows="5" required /></label>
            <button className="btn btn-primary" type="submit">Submit feedback</button>
          </form>
        )}
      </div>
    </>
  );
}
