import { experiences } from '@/data/content';
import Section from './Section';

export default function Experience() {
    return (
        <Section id="experience" title="Experience" sub="Internships and programs in AI and data science">
            <div className="grid-2">
                {experiences.map((e) => (
                    <article key={e.id} className="card entry">
                        <p className="entry-meta">{e.date}</p>
                        <h3>{e.role}</h3>
                        <p className="entry-org">{e.company}</p>
                        <p>{e.description}</p>
                        <ul className="tags">{e.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                    </article>
                ))}
            </div>
        </Section>
    );
}
