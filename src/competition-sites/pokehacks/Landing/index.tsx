import { useEffect, useState } from 'react';
import { getCompetitionDetails } from '../../../actions/competition';
import './index.less';

const DIALOG =
  'Trainers wanted! Build a bot that drafts a team and battles. Compete with other trainers to see if your bot is the best!';
// placeholder until we have the interest form link
const INTEREST_FORM = '#';
const FIRST_LETTER_DELAY = 500;
const LETTER_DELAY = 28;
const reducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

export default function Landing({
  competitionName,
}: {
  competitionName: string;
}) {
  return (
    <main id="home" className="Landing">
      <div className="cloud cloud1" />
      <div className="cloud cloud2" />
      <div className="cloud cloud3" />
      <div className="forest" />
      <div className="grass" />
      <div className="fieldContent">
        <p className="kicker">ACM AI presents:</p>
        <h1 className="title">
          <span className="poke">PokeHacks</span>
          <span className="ai">.AI</span>
        </h1>
        <Countdown competitionName={competitionName} />
        <div className="pxPanel interest">
          <a className="cursorLink active" href={INTEREST_FORM}>
            Interest form
          </a>
        </div>
      </div>
      <div className="pxPanel dialog fieldDialog">
        <div className="dialogMessage">
          <p className="dialogText">
            <TypedText text={DIALOG} />
          </p>
          <span className="dialogArrow" />
        </div>
      </div>
    </main>
  );
}

function Countdown({ competitionName }: { competitionName: string }) {
  const [start, setStart] = useState<number>();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    getCompetitionDetails(competitionName)
      .then((competition) => setStart(Date.parse(competition.startDate)))
      // getCompetitionDetails already logs the error, and the countdown stays at
      // zero when the request fails
      .catch(() => {});
  }, [competitionName]);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const secondsLeft = start ? Math.max(0, Math.floor((start - now) / 1000)) : 0;
  const units: [number, string][] = [
    [Math.floor(secondsLeft / 86400), 'days'],
    [Math.floor(secondsLeft / 3600) % 24, 'hrs'],
    [Math.floor(secondsLeft / 60) % 60, 'min'],
    [secondsLeft % 60, 'sec'],
  ];

  return (
    <div className="pxPanel countdown">
      <p className="countdownLabel">Starts in</p>
      {units.map(([value, label]) => (
        <div className="countdownUnit" key={label}>
          <b>{String(value).padStart(2, '0')}</b>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}

function TypedText({ text }: { text: string }) {
  const [shown, setShown] = useState(reducedMotion ? text.length : 0);

  useEffect(() => {
    if (shown === text.length) return;
    const delay = shown ? LETTER_DELAY : FIRST_LETTER_DELAY;
    const id = setTimeout(() => setShown(shown + 1), delay);
    return () => clearTimeout(id);
  }, [shown, text]);

  // the full text sits invisible under the typed text, so the box is already its
  // final size at the first letter and the layout doesn't shift as the text types out
  return (
    <span className="typeBox">
      <span className="typeFull" aria-hidden="true">
        {text}
      </span>
      <span>{text.slice(0, shown)}</span>
    </span>
  );
}
