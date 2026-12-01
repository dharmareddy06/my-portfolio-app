import { BrainCircuit, ChartPie, CodeXml, Wrench } from 'lucide-react';
import { skills } from '@/data/content';

const icons = [BrainCircuit, ChartPie, CodeXml, Wrench];

export default function Skills() {
    return (
        <section id="skills" className="skills container" aria-label="Skills">
            {skills.map(({ title, skills: list }, i) => {
                const Icon = icons[i];
                return (
                    <article key={title}>
                        <div className="ring"><Icon aria-hidden="true" strokeWidth={1.5} /></div>
                        <strong>{list.length} skills</strong>
                        <h3>{title}</h3>
                        <ul className="tags">{list.map((s) => <li key={s}>{s}</li>)}</ul>
                    </article>
                );
            })}
        </section>
    );
}
