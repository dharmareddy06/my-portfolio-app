import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import resume from '@/assets/resume.webp';

export const metadata: Metadata = { title: 'Resume | Dharma Reddy Ponguru' };

// Shown as an image because many browsers download PDFs instead of displaying them.
export default function ResumePage() {
    return (
        <main className="resume container">
            <Link href="/" className="btn btn-outline"><ArrowLeft size={18} aria-hidden="true" /> Back to portfolio</Link>
            <h1>Resume</h1>
            <Image src={resume} alt="Resume of P Dharma Reddy: profile, education, experience, projects, technical skills and certifications" priority />
        </main>
    );
}
