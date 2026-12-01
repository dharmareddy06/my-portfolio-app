'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { github, projects } from '@/data/content';
import ProjectArt from './ProjectArt';
import Section from './Section';

const filters = ['All', ...new Set(projects.map((p) => p.category))];

export default function Projects() {
    const [filter, setFilter] = useState('All');
    const [selected, setSelected] = useState(projects[0]);
    const dialog = useRef<HTMLDialogElement>(null);
    const shown = projects.filter((p) => filter === 'All' || p.category === filter);

    return (
        <Section id="portfolio" title="Portfolio" sub="Select a project for its tech stack, challenge and impact">
            <div className="filters" role="group" aria-label="Filter projects">
                {filters.map((f) => (
                    <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>
                ))}
            </div>
            <div className="projects">
                {shown.map((p) => (
                    <button key={p.id} className="project" onClick={() => { setSelected(p); dialog.current?.showModal(); }}>
                        <ProjectArt id={p.id} />
                        <span className="project-bar"><strong>{p.subtitle}</strong><small>{p.category}</small></span>
                    </button>
                ))}
                {filter === 'All' && (
                    <a className="project project-more" href={github} target="_blank" rel="noopener noreferrer">
                        More on GitHub <ArrowUpRight aria-hidden="true" />
                    </a>
                )}
            </div>
            <dialog ref={dialog} className="dialog" aria-labelledby="project-title"
                onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
                <div className="dialog-body">
                    <button className="dialog-close" aria-label="Close" onClick={() => dialog.current?.close()}><X /></button>
                    <h3 id="project-title">{selected.subtitle}</h3>
                    <p>{selected.description}</p>
                    <ul className="tags">{selected.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                    <h4>Challenge</h4>
                    <p>{selected.details.challenge}</p>
                    <h4>Impact</h4>
                    <p>{selected.details.impact}</p>
                    <a href={selected.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary">View Source</a>
                </div>
            </dialog>
        </Section>
    );
}
