/** Line-art thumbnail for each project, drawn in the site palette. */
const art: Record<string, React.ReactNode> = {
    // heartbeat
    p1: <path className="hot" d="M0 120h110l18-34 26 84 28-130 26 112 16-32h176" />,
    // transactions with one flagged outlier
    p2: <>{[...Array(40)].map((_, i) => <circle key={i} className="dot" r="5" cx={56 + (i % 10) * 32} cy={72 + Math.floor(i / 10) * 32} />)}<circle className="hot-fill" r="8" cx="248" cy="104" /><circle className="hot" r="20" cx="248" cy="104" /></>,
    // score gauge
    p3: <><path d="M100 170a100 100 0 0 1 200 0" /><path className="hot" d="M100 170a100 100 0 0 1 150-86.6" /><path d="M200 170l38-66" /><circle className="hot-fill" r="8" cx="200" cy="170" /></>,
    // bar chart
    p4: <>{[50, 84, 66, 118, 96, 142].map((h, i) => <rect key={i} className={i === 5 ? 'hot-fill' : 'dot'} x={72 + i * 44} y={192 - h} width="28" height={h} rx="3" />)}<path d="M56 192h288" /></>,
    // warning sign with detection corners
    p5: <><path className="hot" d="M200 62l62 108H138z" /><path d="M200 102v34m0 16v4" /><path d="M96 68V40h28M304 68V40h-28M96 164v28h28M304 164v28h-28" /></>,
    // search lens over a list
    p6: <><path d="M80 64h130M80 100h90M80 136h110M80 172h70" /><circle className="hot" cx="260" cy="110" r="46" /><path className="hot" d="M293 143l38 38" /></>,
    // half grey, half colored landscape
    p7: <><rect x="92" y="44" width="216" height="148" rx="4" /><path className="dot" d="M92 192v-40l58-56 50 48v48z" /><path className="hot-fill" d="M200 192v-48l44-36 64 60v24z" /><circle className="hot-fill" cx="258" cy="80" r="14" /><path d="M200 44v148" /></>,
    // candlesticks
    p8: <>{[[100, 90], [60, 110], [120, 60], [70, 70], [50, 90], [40, 60]].map(([y, h], i) => <g key={i}><path d={`M${90 + i * 44} ${y - 14}v${h + 28}`} /><rect className={i % 2 ? 'hot-fill' : 'dot'} x={80 + i * 44} y={y} width="20" height={h} rx="2" /></g>)}</>,
};

export default function ProjectArt({ id }: { id: string }) {
    return <svg className="art" viewBox="0 0 400 236" preserveAspectRatio="xMidYMid meet" aria-hidden="true">{art[id]}</svg>;
}
