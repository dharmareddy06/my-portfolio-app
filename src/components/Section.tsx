export default function Section({ id, title, sub, children }: {
    id: string; title: string; sub?: string; children: React.ReactNode;
}) {
    return (
        <section id={id} className="section container">
            <header className="section-head">
                <h2>{title}</h2>
                {sub && <p>{sub}</p>}
            </header>
            {children}
        </section>
    );
}
