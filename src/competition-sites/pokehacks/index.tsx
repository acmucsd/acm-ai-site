import { SiteProps } from '..';
import { SITE_DOMAIN } from '../../configs';
import './index.less';
import Nav from './Nav';
import Landing from './Landing';

// set to true once pokehacks.ai.acmucsd.com has its CNAME and Netlify alias,
// see "Giving a site its own subdomain" in competition-sites/README.md
export const subdomain = false;

export default function PokeHacksSite({
  competitionName,
  basePath,
}: SiteProps) {
  // on the subdomain basePath is empty, and the home page is on the main site's
  // domain, so the logo link needs the full url
  const mainSite = basePath ? '' : `https://${SITE_DOMAIN}`;

  return (
    <div className="PokeHacks">
      <Nav mainSite={mainSite} />
      <Landing competitionName={competitionName} />
      {/* empty placeholders for testing scrolling, until the about, prizes,
          team and sponsors sections are built */}
      {['about', 'prizes', 'team', 'sponsors'].map((id) => (
        <section key={id} id={id} className="placeholder" />
      ))}
    </div>
  );
}
