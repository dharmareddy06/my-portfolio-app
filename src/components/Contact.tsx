'use client';

import { useState } from 'react';
import { email, services } from '@/data/content';
import Section from './Section';

export default function Contact() {
    const [sent, setSent] = useState(false);

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const get = (k: string) => String(data.get(k) || 'Not provided');
        const body = `Name: ${get('name')}\nEmail: ${get('email')}\nPhone: ${get('phone')}\nService of interest: ${get('service')}\nTimeline: ${get('timeline')}\n\n${get('details')}`;
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Portfolio Contact from ${get('name')}`)}&body=${encodeURIComponent(body)}`;
        setSent(true);
    };

    return (
        <Section id="contact" title="Contact me" sub="Have a project in mind, want to collaborate, or just want to chat about AI?">
            <form className="form" onSubmit={onSubmit}>
                <input name="name" aria-label="Name" placeholder="Name" autoComplete="name" required />
                <input name="email" type="email" aria-label="Email" placeholder="Email" autoComplete="email" required />
                <input name="phone" type="tel" aria-label="Phone number (optional)" placeholder="Phone Number (optional)" autoComplete="tel" />
                <select name="service" aria-label="Service of interest" defaultValue="">
                    <option value="">Service Of Interest</option>
                    {services.map((s) => <option key={s.title}>{s.title}</option>)}
                </select>
                <input name="timeline" aria-label="Timeline (optional)" placeholder="Timeline (optional)" />
                <textarea name="details" aria-label="Project details" placeholder="Project Details..." required />
                <div className="form-end">
                    <p role="status">{sent && 'Your email app should open with a draft. Please send it from there.'}</p>
                    <button className="btn btn-outline">Send</button>
                </div>
            </form>
        </Section>
    );
}
