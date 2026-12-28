import { SITE_DOMAIN } from '../configs';

// returns the ?redirect= target if it's this site or a comp site on a subdomain of SITE_DOMAIN,
// otherwise null, so nobody can make a link that uses our pages to send people to another site
export function safeRedirect(target: string | null) {
  if (!target) return null;
  try {
    // resolving against this origin turns tricks like //evil.com or /\evil.com
    // into the host the browser would really go to
    const url = new URL(target, window.location.origin);
    const sameSite = url.origin === window.location.origin;
    const compSite =
      url.protocol === 'https:' && url.hostname.endsWith('.' + SITE_DOMAIN);
    return sameSite || compSite ? url.href : null;
  } catch {
    return null;
  }
}
