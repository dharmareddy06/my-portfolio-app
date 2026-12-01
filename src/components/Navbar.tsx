'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '@/data/content';

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('home');

    useEffect(() => {
        const onScroll = () => {
            let current = 'home';
            for (const [, id] of navItems) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= 200) current = id;
            }
            const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
            setActive(atEnd ? 'contact' : current);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header className="navbar">
            <nav className="container navbar-inner" aria-label="Main">
                <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
                    {open ? <X /> : <Menu />}
                </button>
                <a href="#home" className="logo">DHARMA</a>
                <ul className={open ? 'nav-links open' : 'nav-links'}>
                    {navItems.map(([label, id]) => (
                        <li key={id}>
                            <a href={`#${id}`} className={active === id ? 'active' : undefined} onClick={() => setOpen(false)}>{label}</a>
                        </li>
                    ))}
                </ul>
                <a href="#contact" className="btn btn-primary btn-small">Hire Me</a>
            </nav>
        </header>
    );
}
