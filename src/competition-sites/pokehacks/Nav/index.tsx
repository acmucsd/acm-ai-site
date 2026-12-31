import { MouseEvent, useContext, useEffect, useState } from 'react';
import { logoutUser } from '../../../actions/auth';
import { defaultUser } from '../../../configs';
import UserContext from '../../../UserContext';
import LoginModal from '../LoginModal';
import './index.less';

// each link scrolls to the section with this id, so a new section needs an id that matches its link
const LINKS = [
  ['home', 'Home'],
  ['about', 'About'],
  ['prizes', 'Prizes'],
  ['team', 'Team'],
  ['sponsors', 'Sponsors'],
];

export default function Nav({ mainSite }: { mainSite: string }) {
  const { user, setUser } = useContext(UserContext);
  const [open, setOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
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

  const logOut = () => {
    logoutUser();
    setUser(defaultUser);
  };

  const navClass = ['Nav', open && 'open', wide && 'wide']
    .filter(Boolean)
    .join(' ');

  return (
    <>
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
          {/* the log out button is a stand-in until we build the logged-in nav from the mockup */}
          {user.loggedIn ? (
            <button className="pxBtn paper" onClick={logOut}>
              Log out
            </button>
          ) : (
            <button className="pxBtn" onClick={() => setLoginOpen(true)}>
              Log in
            </button>
          )}
          <button
            className="pxBtn paper small menuBtn"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            Menu
          </button>
        </div>
      </nav>
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        mainSite={mainSite}
      />
    </>
  );
}
