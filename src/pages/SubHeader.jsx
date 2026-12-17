import { routeHref } from "../utils/routes";

const TABS = [
	{ route: "/arkusze", label: "Arkusze CKE" },
	{ route: "/wzory", label: "Wzory" },
];

const SubHeader = ({ route, tag, title, accent, children }) => (
	<header className="sub-hero">
		<div className="student-panel-wrapper">
			<a href={routeHref("/")} data-nav="" className="btn btn-sheets">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<path d="M3 10.5 12 3l9 7.5" />
					<path d="M5 9.5V21h14V9.5" />
				</svg>
				Strona główna
			</a>
			<a href="https://tablica.dcmath.edu.pl/login" className="btn btn-student">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
					<circle cx="12" cy="7" r="4" />
				</svg>
				Panel ucznia
			</a>
		</div>
		<div className="sub-container">
			<span className="tag">{tag}</span>
			<h1>
				{title} <span className="gradient-text">{accent}</span>
			</h1>
			<p className="sub-lead">{children}</p>
			<nav className="sub-tabs" aria-label="Materiały maturalne">
				{TABS.map((t) => (
					<a
						key={t.route}
						href={routeHref(t.route)}
						data-nav=""
						className={route === t.route ? "active" : undefined}
						aria-current={route === t.route ? "page" : undefined}
					>
						{t.label}
					</a>
				))}
			</nav>
		</div>
	</header>
);

export default SubHeader;
