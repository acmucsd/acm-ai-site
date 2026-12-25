import { MouseEvent, useEffect, useState } from 'react';
import './Nav.less';

const LINKS = [
  ['home', 'Home'],
  ['about', 'About'],
  ['prizes', 'Prizes'],
  ['team', 'Team'],
  ['sponsors', 'Sponsors'],
];

export default function Nav({ mainSite }: { mainSite: string }) {
  const [open, setOpen] = useState(false);
  const [wide, setWide] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setWide(window.scrollY > 0);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      // a section becomes active when it crosses the band 45% to 50% down the screen
      { rootMargin: '-45% 0px -50% 0px' }
    );
    LINKS.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) spy.observe(section);
    });
    return () => spy.disconnect();
  }, []);

  // a plain hash link changes the url, and App's ScrollToTop scrolls to the top
  // on every url change, so we scroll to the section ourselves instead
  const scrollToSection = (e: MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navClass = ['nav', open && 'open', wide && 'wide']
    .filter(Boolean)
    .join(' ');

  return (
    <nav className={navClass}>
      <a
        className="logo"
        href={`${mainSite}/`}
        title="Back to ACM AI"
        aria-label="ACM AI home"
      />
      <ul className="navLinks">
        {LINKS.map(([id, label]) => (
          <li key={id}>
            <a
              className={id === active ? 'cursorLink active' : 'cursorLink'}
              href={`#${id}`}
              onClick={(e) => scrollToSection(e, id)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <div className="navRight">
        {/* does nothing for now, we might make a custom login page for this competition */}
        <button className="pxBtn">Log in</button>
        <button
          className="pxBtn paper small menuBtn"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
      </div>
    </nav>
  );
}
