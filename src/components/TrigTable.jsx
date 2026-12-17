import Tex from "./Tex";

// Wartości funkcji trygonometrycznych dla 30°, 45° i 60° w czytelnej tabeli.
const KATY = ["30^\\circ", "45^\\circ", "60^\\circ"];
const WIERSZE = [
	["\\sin\\alpha", ["\\dfrac{1}{2}", "\\dfrac{\\sqrt2}{2}", "\\dfrac{\\sqrt3}{2}"]],
	["\\cos\\alpha", ["\\dfrac{\\sqrt3}{2}", "\\dfrac{\\sqrt2}{2}", "\\dfrac{1}{2}"]],
	["\\operatorname{tg}\\alpha", ["\\dfrac{\\sqrt3}{3}", "1", "\\sqrt3"]],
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
							<Tex tex={w} />
						</td>
					))}
				</tr>
			))}
		</tbody>
	</table>
);

export default TrigTable;
