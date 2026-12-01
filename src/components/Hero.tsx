import Image from 'next/image';
import Link from 'next/link';
import portrait from '@/assets/portrait.webp';
import { certifications, experiences, projects } from '@/data/content';
import Socials from './Socials';

const stats = [
    [experiences.length, 'Experiences'],
    [projects.length, 'Projects done'],
    [certifications.length, 'Certifications'],
] as const;

export default function Hero() {
    return (
        <section id="home" className="hero container">
            <div className="hero-text">
                <h1>
                    <span className="hero-hi">Hi I am</span>{' '}
                    <span className="hero-name">Dharma Reddy Ponguru</span>{' '}
                    <span className="hero-role">AI Developer</span>
                </h1>
                <Socials />
                <div className="hero-actions">
                    <a href="#contact" className="btn btn-primary">Hire Me</a>
                    <Link href="/resume" target="_blank" className="btn btn-outline">View Resume</Link>
                </div>
                <dl className="stats">
                    {stats.map(([n, label]) => (
                        <div key={label}><dt>{label}</dt><dd>{n}</dd></div>
                    ))}
                </dl>
            </div>
            <div className="hero-photo">
                <Image src={portrait} alt="Dharma Reddy Ponguru" priority />
            </div>
        </section>
    );
}
