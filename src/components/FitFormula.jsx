import { useLayoutEffect, useRef } from "react";

const MIN = 0.62;

// Wzór szerszy niż karta (telefon) jest zmniejszany, żeby zmieścił się w całości.
// Poniżej MIN byłby nieczytelny, wtedy zostaje przewijanie w bok.
const FitFormula = ({ children }) => {
	const ref = useRef(null);

	useLayoutEffect(() => {
		const el = ref.current;
		const fit = () => {
			el.style.removeProperty("--fit");
			const { clientWidth, scrollWidth } = el;
			if (clientWidth && scrollWidth > clientWidth) {
				el.style.setProperty("--fit", Math.max(MIN, (clientWidth / scrollWidth) * 0.99).toFixed(3));
			}
		};
		fit();
		let active = true;
		document.fonts?.ready.then(() => active && fit());
		window.addEventListener("resize", fit);
		return () => {
			active = false;
			window.removeEventListener("resize", fit);
		};
	}, []);

	return (
		<div className="formula-tex" ref={ref}>
			{children}
		</div>
	);
};

export default FitFormula;
