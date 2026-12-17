import Tex from "./Tex";

// Wartości funkcji trygonometrycznych dla tych samych kątów co na karcie CKE.
// null = wartość nie istnieje
const KATY = ["0^\\circ", "30^\\circ", "45^\\circ", "60^\\circ", "90^\\circ"];
const WIERSZE = [
	["\\sin\\alpha", ["0", "\\dfrac{1}{2}", "\\dfrac{\\sqrt2}{2}", "\\dfrac{\\sqrt3}{2}", "1"]],
	["\\cos\\alpha", ["1", "\\dfrac{\\sqrt3}{2}", "\\dfrac{\\sqrt2}{2}", "\\dfrac{1}{2}", "0"]],
	["\\operatorname{tg}\\alpha", ["0", "\\dfrac{\\sqrt3}{3}", "1", "\\sqrt3", null]],
];

const TrigTable = () => (
	<table className="trig-table">
		<thead>
			<tr>
				<th scope="col">
					<Tex tex="\alpha" />
				</th>
				{KATY.map((k) => (
					<th scope="col" key={k}>
						<Tex tex={k} />
					</th>
				))}
			</tr>
		</thead>
		<tbody>
			{WIERSZE.map(([f, wartosci]) => (
				<tr key={f}>
					<th scope="row">
						<Tex tex={f} />
					</th>
					{wartosci.map((w, i) => (
						<td key={i}>
							{w === null ? <span className="trig-none">nie istnieje</span> : <Tex tex={w} />}
						</td>
					))}
				</tr>
			))}
		</tbody>
	</table>
);

export default TrigTable;
