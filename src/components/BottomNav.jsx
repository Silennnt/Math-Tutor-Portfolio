import { useLayoutEffect, useRef } from "react";
import { routeHref, sectionHref } from "../utils/routes";
import "./BottomNav.css";

const Icon = ({ children }) => (
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
	>
		{children}
	</svg>
);

const icons = {
	home: (
		<Icon>
			<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
			<polyline points="9 22 9 12 15 12 15 22" />
		</Icon>
	),
	about: (
		<Icon>
			<circle cx="12" cy="8" r="5" />
			<path d="M3 21v-2a7 7 0 0 1 14 0v2" />
		</Icon>
	),
	offer: (
		<Icon>
			<rect x="2" y="3" width="20" height="14" rx="2" />
			<line x1="8" y1="21" x2="16" y2="21" />
			<line x1="12" y1="17" x2="12" y2="21" />
		</Icon>
	),
	pricing: (
		<Icon>
			<line x1="12" y1="1" x2="12" y2="23" />
			<path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
		</Icon>
	),
	contact: (
		<Icon>
			<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.63 3.36 2 2 0 0 1 3.62 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.81-.81a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
		</Icon>
	),
	sheets: (
		<Icon>
			<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
			<polyline points="14 2 14 8 20 8" />
			<line x1="8" y1="13" x2="16" y2="13" />
			<line x1="8" y1="17" x2="13" y2="17" />
		</Icon>
	),
	formulas: (
		<Icon>
			<path d="M18 4H6l6 8-6 8h12" />
		</Icon>
	),
};

const BottomNav = ({ route = "/" }) => {
	const isHome = route === "/";
	const navRef = useRef(null);
	const lastWidth = useRef(0);

	// na podstronach wskaźnik ustawiamy od razu pod aktywną zakładką
	useLayoutEffect(() => {
		if (isHome) return;
		const nav = document.getElementById("bottom-nav");
		const indicator = document.getElementById("nav-indicator");
		const place = () => {
			const active = nav?.querySelector("a.active");
			if (!active || !indicator) return;
			const navRect = nav.getBoundingClientRect();
			const r = active.getBoundingClientRect();
			indicator.style.width = `${r.width}px`;
			indicator.style.transform = `translateX(${r.left - navRect.left}px)`;
		};
		place();
		window.addEventListener("resize", place);
		return () => window.removeEventListener("resize", place);
	}, [isHome, route]);

	// przy przejściu strona główna <-> podstrona pasek płynnie zmienia szerokość
	useLayoutEffect(() => {
		const nav = navRef.current;
		if (!nav) return;
		const to = nav.getBoundingClientRect().width;
		const from = lastWidth.current;
		lastWidth.current = to;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (!from || Math.abs(from - to) < 1 || reduce) return;

		nav.classList.add("bottom-nav--morph");
		nav.style.width = `${from}px`;
		nav.getBoundingClientRect(); // wymuś układ ze starą szerokością
		nav.style.transition = "width 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
		nav.style.width = `${to}px`;
		const done = (e) => {
			if (e && (e.target !== nav || e.propertyName !== "width")) return;
			nav.removeEventListener("transitionend", done);
			nav.style.width = "";
			nav.style.transition = "";
			nav.classList.remove("bottom-nav--morph");
		};
		nav.addEventListener("transitionend", done);
		const t = setTimeout(done, 800);
		return () => {
			clearTimeout(t);
			// przerwane w połowie: następna animacja rusza z bieżącej szerokości
			if (nav.style.width) lastWidth.current = nav.getBoundingClientRect().width;
			done();
		};
	}, [isHome]);

	// pilnuj aktualnej szerokości (zmiana okna)
	useLayoutEffect(() => {
		const onResize = () => {
			if (navRef.current && !navRef.current.style.width) lastWidth.current = navRef.current.getBoundingClientRect().width;
		};
		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, []);

	const links = isHome
		? [
				{ href: "#hero", section: "hero", icon: "home", label: "Start", active: true },
				{ href: "#about", section: "about", icon: "about", label: "O mnie" },
				{ href: "#offer", section: "offer", icon: "offer", label: "Oferta" },
				{ href: "#pricing", section: "pricing", icon: "pricing", label: "Cennik" },
				{ href: "#contact", section: "contact", icon: "contact", label: "Kontakt" },
				{ href: routeHref("/arkusze"), nav: true, icon: "sheets", label: "Matura" },
			]
		: [
				{ href: routeHref("/"), nav: true, icon: "home", label: "Start" },
				{ href: routeHref("/arkusze"), nav: true, icon: "sheets", label: "Arkusze", active: route === "/arkusze" },
				{ href: routeHref("/wzory"), nav: true, icon: "formulas", label: "Wzory", active: route === "/wzory" },
				{ href: sectionHref("contact"), nav: true, icon: "contact", label: "Kontakt" },
			];

	return (
		<nav ref={navRef} className={`bottom-nav${isHome ? "" : " bottom-nav--sub"}`} id="bottom-nav" aria-label="Nawigacja">
			<div className="nav-indicator" id="nav-indicator"></div>
			{links.map((l) => (
				<a
					key={l.label}
					href={l.href}
					className={l.active ? "active" : undefined}
					data-section={l.section}
					data-nav={l.nav ? "" : undefined}
					aria-current={l.active && !isHome ? "page" : undefined}
				>
					{icons[l.icon]}
					{l.label}
				</a>
			))}
		</nav>
	);
};

export default BottomNav;
