import { Mail, Phone } from 'lucide-react';
import { email, navItems } from '@/data/content';
import Socials from './Socials';

export default function Footer() {
    return (
        <footer className="footer">
            <a href="#home" className="logo">DHARMA</a>
            <ul className="footer-nav">
                {navItems.map(([label, id]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
            </ul>
            <Socials />
            <div className="footer-contact">
                <a href={`mailto:${email}`}><Mail size={18} aria-hidden="true" /> {email}</a>
                <a href="tel:+916303672197"><Phone size={18} aria-hidden="true" /> +91 6303672197</a>
            </div>
            <p className="footer-credit">
                © 2026 Dharma Reddy Ponguru. Design adapted from{' '}
                <a href="https://www.figma.com/community/file/1351551318943737601" target="_blank" rel="noopener noreferrer">Mahmood Fazile</a>{' '}
                (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>).
            </p>
        </footer>
    );
}
