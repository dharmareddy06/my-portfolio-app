import { ArrowUpRight } from 'lucide-react';
import { certifications } from '@/data/content';
import Section from './Section';

export default function Certifications() {
    return (
        <Section id="certifications" title="Certifications" sub="Industry-recognized certifications and continuous learning">
            <ul className="certs">
                {certifications.map((c) => (
                    <li key={c.id}>
                        <a href={c.url} target="_blank" rel="noopener noreferrer" className="card cert">
                            <span><strong>{c.title}</strong><small>{c.issuer}, {c.date}</small></span>
                            <ArrowUpRight aria-hidden="true" />
                        </a>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
