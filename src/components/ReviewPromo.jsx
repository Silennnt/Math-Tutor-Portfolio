import { NAJNOWSZE_OMOWIENIE as O } from "../data/omowienia";
import "./ReviewPromo.css";

const Arrow = () => (
	<svg className="rp-arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d="M5 12h14" />
		<path d="m13 6 6 6-6 6" />
	</svg>
);

// Wersja „hero”: wyróżniony pasek na samej górze strony głównej
// (na telefonie stoi nad tablicą, żeby był widoczny od razu po wejściu)
export const ReviewPill = ({ where = "side" }) => (
	<a className={`rp-pill rp-pill-${where}`} href={O.href}>
		<span className="rp-new">
			<span className="rp-pulse" aria-hidden="true" />
			Nowe
		</span>
		<span className="rp-pill-text">
			<strong>{O.tytul}</strong>
			<span className="rp-pill-sub">rozwiązana krok po kroku · sprawdź <span className="rp-hide-sm">swój </span>wynik</span>
		</span>
		<Arrow />
	</a>
);

// Wersja „baner”: duża karta na stronie z arkuszami
export const ReviewBanner = () => (
	<a className="rp-banner" href={O.href}>
		<div className="rp-banner-main">
			<span className="rp-new">
				<span className="rp-pulse" aria-hidden="true" />
				Nowe omówienie
			</span>
			<h2>
				{O.tytul} <span>krok po kroku</span>
			</h2>
			<p>
				Wszystkie {O.zadan} zadania ({O.poziom}, {O.punktow} pkt) z rozpiską rozwiązania, rysunkami i typowymi
				pułapkami. Zaznacz swoje odpowiedzi i od razu zobacz wynik.
			</p>
			<span className="rp-cta">
				Zobacz omówienie <Arrow />
			</span>
		</div>
		<div className="rp-preview" aria-hidden="true">
			<div className="rp-card">
				<div className="rp-card-h">
					<b>Zadanie 31</b>
					<i>4 pkt</i>
				</div>
				<div className="rp-step">
					<em>1</em>
					<span>Wierzchołki C i D z osi</span>
				</div>
				<div className="rp-step">
					<em>2</em>
					<span>Trójkąty są podobne, k = 4</span>
				</div>
				<div className="rp-step rp-step-ghost">
					<em>3</em>
					<span>Pokaż następny krok…</span>
				</div>
			</div>
			<div className="rp-score">
				<span>Twój wynik</span>
				<b>21 / 25</b>
			</div>
		</div>
	</a>
);
