import { useEffect } from "react";

const SELECTOR = ".year-card, .formula-card, .probne-head, .archive, .info-card";

// Płynne pojawianie się kart przy przewijaniu, jak na stronie głównej.
// Odpala się po każdym renderze i obserwuje wszystko, co jeszcze nie weszło,
// więc łapie też karty pokazane po zmianie filtrów.
export const useSubReveal = () => {
	useEffect(() => {
		const els = [...document.querySelectorAll(SELECTOR)].filter((el) => !["in", "od-razu"].includes(el.dataset.reveal));
		if (!els.length) return;

		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (reduce || !("IntersectionObserver" in window)) {
			els.forEach((el) => (el.dataset.reveal = "in"));
			return;
		}

		// karty z gotowego HTML-a, które już widać na ekranie, zostają bez animacji (inaczej by mignęły)
		if ("gotowy" in (document.getElementById("root")?.dataset ?? {})) {
			els.forEach((el) => {
				if (!el.dataset.reveal && el.getBoundingClientRect().top < window.innerHeight) el.dataset.reveal = "od-razu";
			});
		}

		const firstPaint = !document.querySelector('[data-reveal="in"]');
		const io = new IntersectionObserver(
			(entries) => {
				let n = 0;
				entries.forEach((e) => {
					if (!e.isIntersecting) return;
					const base = firstPaint && performance.now() - start < 800 ? 220 : 0;
					e.target.style.animationDelay = `${base + Math.min(n, 8) * 80}ms`;
					e.target.dataset.reveal = "in";
					n++;
					io.unobserve(e.target);
				});
			},
			{ threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
		);
		const start = performance.now();
		els.forEach((el) => {
			if (el.dataset.reveal === "od-razu") return;
			el.dataset.reveal = "wait";
			io.observe(el);
		});
		return () => io.disconnect();
	});
};
