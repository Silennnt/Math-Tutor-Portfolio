// Dwa charakterystyczne trójkąty prostokątne z zależnościami między bokami.

const RightMark = ({ x, y }) => <path d={`M${x + 12} ${y}V${y - 12}H${x}`} className="tri-mark" />;

const Tri = ({ title, children, label }) => (
	<figure className="tri-fig">
		<svg viewBox="0 0 220 150" role="img" aria-label={label}>
			{children}
		</svg>
		<figcaption>{title}</figcaption>
	</figure>
);

const SpecialTriangles = () => (
	<div className="tri-row">
		<Tri title="30° · 60° · 90°" label="Trójkąt o kątach 30, 60 i 90 stopni: przyprostokątne a i a√3, przeciwprostokątna 2a">
			<path d="M36 124V34L192 124Z" className="tri-line" />
			<RightMark x={36} y={124} />
			<path d="M164 124A28 28 0 0 1 167.8 110" className="tri-arc" />
			<path d="M36 56A22 22 0 0 0 55 45" className="tri-arc" />
			<text x="146" y="118" className="tri-ang" textAnchor="end">30°</text>
			<text x="46" y="70" className="tri-ang">60°</text>
			<text x="26" y="84" className="tri-side" textAnchor="end">a</text>
			<text x="114" y="144" className="tri-side" textAnchor="middle">a√3</text>
			<text x="122" y="68" className="tri-side">2a</text>
		</Tri>
		<Tri title="45° · 45° · 90°" label="Trójkąt o kątach 45, 45 i 90 stopni: przyprostokątne a i a, przeciwprostokątna a√2">
			<path d="M56 124V34L146 124Z" className="tri-line" />
			<RightMark x={56} y={124} />
			<path d="M118 124A28 28 0 0 1 126.2 104.2" className="tri-arc" />
			<path d="M56 56A22 22 0 0 0 71.6 49.6" className="tri-arc" />
			<text x="104" y="118" className="tri-ang" textAnchor="end">45°</text>
			<text x="64" y="72" className="tri-ang">45°</text>
			<text x="46" y="84" className="tri-side" textAnchor="end">a</text>
			<text x="101" y="144" className="tri-side" textAnchor="middle">a</text>
			<text x="108" y="70" className="tri-side">a√2</text>
		</Tri>
	</div>
);

export default SpecialTriangles;
