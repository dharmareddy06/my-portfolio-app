import { BrainCircuit, ChartNoAxesCombined, Eye, MessagesSquare, Network, Sparkles } from 'lucide-react';
import { services } from '@/data/content';
import Section from './Section';

const icons: Record<string, typeof Eye> = {
    ml: BrainCircuit, dl: Network, cv: Eye, nlp: MessagesSquare, ai: Sparkles, data: ChartNoAxesCombined,
};

export default function Services() {
    return (
        <Section id="services" title="Services" sub="What I work on, from data processing to deploying intelligent models">
            <div className="grid-3">
                {services.map(({ icon, title, text }) => {
                    const Icon = icons[icon];
                    return (
                        <article key={title} className="card service">
                            <Icon aria-hidden="true" strokeWidth={1.6} />
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </article>
                    );
                })}
            </div>
        </Section>
    );
}
