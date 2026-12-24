import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, XIcon } from './Icons';
import { trackClick } from '../lib/analytics';

export const APP_LOGIN_URL = 'https://cloud.xionerp.com/login';
export const APP_SIGNUP_URL = 'https://cloud.xionerp.com/signup';

const LINKS = [
  { to: '/#features', label: 'Features', match: '/' },
  { to: '/manufacturing/', label: 'Manufacturing', match: '/manufacturing' },
  { to: '/pricing', label: 'Pricing', match: '/pricing' },
  { to: '/partners', label: 'Partners', match: '/partners' },
  { to: '/#products', label: 'Products', match: '/' },
  { to: '/about', label: 'About', match: '/about' },
  { to: '/careers', label: 'Careers', match: '/careers' },
  { to: '/contact', label: 'Contact', match: '/contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <nav>
      <div className="wrap nav-in">
        <Link to="/" className="brand"><img src="/logo-horizontal.png" alt="XionERP" className="brand-logo" /></Link>
        <div className="nav-links">
          {LINKS.map(l => (
            <Link key={l.label} to={l.to} className={pathname.replace(/\/$/, '') === l.match ? 'active' : ''}>{l.label}</Link>
          ))}
          <a href={APP_LOGIN_URL} style={{ color: 'var(--navy)', fontWeight: 600 }} onClick={() => trackClick('nav_sign_in', 'Sign in')}>Sign in</a>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <a className="btn btn-primary" href={APP_SIGNUP_URL} onClick={() => trackClick('nav_start_trial', 'Start free trial')}>Start free trial</a>
          <button className="nav-toggle" aria-label="Toggle menu" onClick={() => setOpen(o => !o)}>
            {open ? <XIcon /> : <Menu />}
          </button>
        </div>
      </div>
      <div className={'mobile-panel' + (open ? ' open' : '')}>
        {LINKS.map(l => (
          <Link key={l.label} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
        <a href={APP_LOGIN_URL} onClick={() => trackClick('mobile_nav_sign_in', 'Sign in')}>Sign in</a>
      </div>
    </nav>
  );
}
