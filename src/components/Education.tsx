import { education } from '@/data/content';
import Section from './Section';

export default function Education() {
    return (
        <Section id="education" title="Education" sub="Academic foundation">
            <div className="grid-2">
                {education.map((e) => (
                    <article key={e.id} className="card entry">
                        <p className="entry-meta">{e.date} | {e.score}</p>
                        <h3>{e.degree}</h3>
                        <p className="entry-org">{e.school}</p>
                        <p className="entry-org">{e.institution}</p>
                        <p>{e.shortDesc}</p>
                        <p>{e.longDesc}</p>
                    </article>
                ))}
            </div>
        </Section>
    );
}
