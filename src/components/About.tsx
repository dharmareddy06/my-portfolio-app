import Link from 'next/link';
import { FileText } from 'lucide-react';
import Section from './Section';

export default function About() {
    return (
        <Section id="about" title="About Me" sub="Crafting intelligence, one model at a time">
            <div className="about">
                <div className="about-text">
                    <p>
                        I&apos;m a B.Tech student specializing in Artificial Intelligence, passionate about pushing the
                        boundaries of what machines can learn and create. With intermediate expertise across the full AI
                        stack — from data analytics and web scraping to deep learning and generative models — I build
                        projects that solve real-world problems.
                    </p>
                    <p>
                        My journey spans machine learning, natural language processing, computer vision, transformer
                        architectures, and RAG models. I believe in learning by building, and every project in my
                        portfolio represents a step toward mastering the craft of intelligent systems.
                    </p>
                    <Link href="/resume" target="_blank" className="btn btn-primary"><FileText size={18} aria-hidden="true" /> View Resume</Link>
                </div>
            </div>
        </Section>
    );
}
